import Anthropic from "@anthropic-ai/sdk";
import {
  LIMITS,
  type AskAiPage,
  type AskAiQuestion,
  type ChatRequest,
  type StreamEvent,
  type Usage,
} from "../src/components/AskAI/protocol";
import { presetById, type Preset } from "../src/components/AskAI/presets";
import { configuredProviders, currentUser } from "./auth";
import {
  ancestry,
  bookVersion,
  chapterBlock,
  highlightBlock,
  introBlock,
  isQuestionSet,
  loadPage,
  loadQuestion,
  pageAtPath,
  questionBlock,
  readerAnswerBlock,
  sectionBlock,
  sectionText,
} from "./context";
import type { Env } from "./env";
import { apiError, fromOwnSite, onOwnHost, readJson } from "./http";
import { SYSTEM_PROMPT } from "./prompts";
import { emailConfigured } from "./email";
import { questionLimit } from "./plans";
import { refundQuestion, takeQuestion } from "./usage";

// POST /api/ask-ai/chat: one question from a signed-in reader, answered by
// Claude as a stream of server-sent events (see StreamEvent in protocol.ts).
//
// The browser sends where the reader is (the page, the heading, the question
// they opened Ask AI from, and any highlighted text) and either a preset ID
// or their own words. This handler reads the book's text for those from the
// build (context.ts), so the browser cannot put anything but highlights and
// questions in front of the model. Book text already sent earlier in the
// chat is not sent again.
//
// The chat's history lives in D1, not in the browser: each question replays
// the earlier messages exactly as they were sent and returned, which the
// prompt cache and the model's thinking both rely on. The history is only
// ever added to.

/** Room for the model's thinking and a long answer. */
const MAX_TOKENS = 8000;
/** Haiku 5.5 defaults to "medium"; "low" answers sooner and does well on
 *  explanations grounded in the book's text. */
const EFFORT = "low" as const;

/** Whether Ask AI is set up, and the request came to a host where sign-in
 *  works. */
export function isAvailable(request: Request, env: Env): boolean {
  return Boolean(
    onOwnHost(request, env) &&
      env.ANTHROPIC_API_KEY &&
      env.BETTER_AUTH_SECRET &&
      (configuredProviders(env).length > 0 || emailConfigured(env)),
  );
}

/* The request */

type Quote = { text: string; section: string | null };

type ValidRequest = {
  conversationId: string | null;
  preset: Preset | undefined;
  message: string;
  path: string | null;
  section: string | null;
  question: { id: string; picked: number | null } | null;
  quotes: Quote[];
};

const ID = /^[\w-]{1,200}$/;

function validate(body: ChatRequest | null): ValidRequest | string {
  if (!body || typeof body !== "object") return "The request is not valid.";
  const preset = presetById(body.promptId);
  if (body.promptId && !preset) return "That suggested question is not available.";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!preset && !message) return "Type a question first.";
  if (message.length > LIMITS.message) {
    return `Questions can be up to ${LIMITS.message.toLocaleString("en-US")} characters.`;
  }
  const context = body.context ?? {};
  const path =
    typeof context.path === "string" &&
    context.path.startsWith("/") &&
    context.path.length <= 300
      ? context.path
      : null;
  const section =
    typeof context.section === "string" && ID.test(context.section)
      ? context.section
      : null;
  const question =
    context.question &&
    typeof context.question.id === "string" &&
    ID.test(context.question.id)
      ? {
          id: context.question.id,
          picked: Number.isInteger(context.question.picked)
            ? (context.question.picked as number)
            : null,
        }
      : null;
  const quotes: Quote[] = [];
  for (const quote of Array.isArray(context.quotes) ? context.quotes : []) {
    const text = typeof quote?.text === "string" ? quote.text.trim() : "";
    if (!text) continue;
    if (text.length > LIMITS.quote || quotes.length === LIMITS.quotes) {
      return `Highlights can be up to ${LIMITS.quote.toLocaleString("en-US")} characters, ${LIMITS.quotes} at a time.`;
    }
    quotes.push({
      text,
      section:
        typeof quote.section === "string" && ID.test(quote.section)
          ? quote.section
          : null,
    });
  }
  const conversationId =
    typeof body.conversationId === "string" && /^[\w-]{8,64}$/.test(body.conversationId)
      ? body.conversationId
      : null;
  return { conversationId, preset, message, path, section, question, quotes };
}

/* The chat so far */

type MessageRow = {
  seq: number;
  role: "user" | "assistant";
  content: string;
  context: string | null;
  stop_reason: string | null;
};

/** Stored with each question: where the reader was, and which pieces of
 *  book text went with it, by reference, with the hash of each (see
 *  refs.json). */
type TurnContext = {
  path: string | null;
  page: string | null;
  section: string | null;
  question: { id: string; picked: number | null } | null;
  quotes: Quote[];
  /** "chapter:<uid>", "intro:<uid>", "section:<uid>#<id>", "question:<id>" */
  sent: string[];
  hashes: Record<string, string>;
};

/** The earlier questions and answers to send again. A question the model
 *  refused, or that got no answer, is left out with its reply. */
function replay(rows: MessageRow[]): {
  messages: Anthropic.MessageParam[];
  sent: Set<string>;
  questions: number;
} {
  const messages: Anthropic.MessageParam[] = [];
  const sent = new Set<string>();
  let questions = 0;
  rows.forEach((row, index) => {
    if (row.role !== "user") return;
    questions++;
    const reply = rows[index + 1];
    if (!reply || reply.role !== "assistant" || reply.stop_reason === "refusal") {
      return;
    }
    const answer = JSON.parse(reply.content) as Anthropic.ContentBlockParam[];
    if (!Array.isArray(answer) || answer.length === 0) return;
    messages.push(
      { role: "user", content: JSON.parse(row.content) },
      { role: "assistant", content: answer },
    );
    const context = row.context ? (JSON.parse(row.context) as TurnContext) : null;
    for (const ref of context?.sent ?? []) sent.add(ref);
  });
  return { messages, sent, questions };
}

/* This question */

async function buildTurn(
  env: Env,
  request: ValidRequest,
  sentBefore: Set<string>,
): Promise<{ content: Anthropic.TextBlockParam[]; context: TurnContext }> {
  const blocks: string[] = [];
  const sent: string[] = [];
  const hashes: Record<string, string> = {};
  const isSent = (ref: string) => sentBefore.has(ref) || sent.includes(ref);
  const add = (ref: string, hash: string, block: string) => {
    if (isSent(ref)) return;
    blocks.push(block);
    sent.push(ref);
    hashes[ref] = hash;
  };
  const addSection = (page: AskAiPage, id: string) => {
    const section = sectionText(page, id);
    if (!section) return;
    // Already covered if this section, or a heading above it, went earlier.
    const covered = ancestry(page, section.id).some((above) =>
      isSent(`section:${page.uid}#${above}`),
    );
    if (!covered) {
      add(`section:${page.uid}#${section.id}`, section.hash, sectionBlock(page, section));
    }
  };

  const uid = request.path ? await pageAtPath(env, request.path) : null;
  const page = uid ? await loadPage(env, uid) : null;

  // The question the reader opened Ask AI from, with its chapter and the
  // section that teaches it.
  let question: AskAiQuestion | null = null;
  if (request.question) {
    question = await loadQuestion(env, request.question.id);
    if (question) {
      const home =
        question.page === page?.uid ? page : await loadPage(env, question.page);
      if (home) {
        add(`chapter:${home.uid}`, home.hash, chapterBlock(home));
        const section = home.sections.find((s) => s.id === question!.section);
        if (section && !isQuestionSet(section)) addSection(home, section.id);
      }
      add(
        `question:${request.question.id}`,
        question.hash,
        questionBlock(request.question.id, question),
      );
      const answer = readerAnswerBlock(question, request.question.picked);
      if (answer) blocks.push(answer);
    }
  }

  // The chapter and section the reader is reading.
  const reading = page?.sections.find((s) => s.id === request.section);
  if (page) {
    add(`chapter:${page.uid}`, page.hash, chapterBlock(page));
    if (reading && !isQuestionSet(reading)) addSection(page, reading.id);
    else if (!reading && !question && page.intro) {
      add(`intro:${page.uid}`, page.hash, introBlock(page));
    }
  }

  for (const quote of request.quotes) {
    const title = page?.sections.find((s) => s.id === quote.section)?.title;
    blocks.push(highlightBlock(quote.text, title ?? null));
  }

  if (page) {
    blocks.push(
      `<reader_view>The reader is in the chapter "${page.title}" (${page.exam})${reading ? `, in the section "${reading.title}"` : ""}.</reader_view>`,
    );
  }

  const content: Anthropic.TextBlockParam[] = [];
  if (blocks.length) content.push({ type: "text", text: blocks.join("\n\n") });
  content.push({
    type: "text",
    text: request.preset ? request.preset.prompt : request.message,
  });

  return {
    content,
    context: {
      path: request.path,
      page: uid,
      section: reading ? reading.id : null,
      question: request.question,
      quotes: request.quotes,
      sent,
      hashes,
    },
  };
}

/* The handler */

/* Follow-up questions */

const FOLLOWUPS_OPEN = "<followups>";
const FOLLOWUPS_CLOSE = "</followups>";

/**
 * Splits the model's output into the answer, which streams to the reader,
 * and the follow-up questions it writes after the answer between
 * <followups> tags (prompts.ts), which go out with the "done" event. Text
 * that might be the start of the tag is held back until it is clear.
 */
class FollowupSplitter {
  answer = "";
  private held = "";
  private tail: string | null = null;

  /** Takes a piece of the model's output; returns the part to show. */
  push(chunk: string): string {
    if (this.tail !== null) {
      this.tail += chunk;
      return "";
    }
    this.held += chunk;
    const at = this.held.indexOf(FOLLOWUPS_OPEN);
    if (at !== -1) {
      const shown = this.held.slice(0, at);
      this.tail = this.held.slice(at + FOLLOWUPS_OPEN.length);
      this.held = "";
      this.answer += shown;
      return shown;
    }
    let keep = 0;
    for (let k = Math.min(FOLLOWUPS_OPEN.length - 1, this.held.length); k > 0; k--) {
      if (FOLLOWUPS_OPEN.startsWith(this.held.slice(-k))) {
        keep = k;
        break;
      }
    }
    const shown = this.held.slice(0, this.held.length - keep);
    this.held = this.held.slice(this.held.length - keep);
    this.answer += shown;
    return shown;
  }

  /** At the end: whatever was held back that turned out not to be a tag. */
  flush(): string {
    const shown = this.tail === null ? this.held : "";
    this.held = "";
    this.answer += shown;
    return shown;
  }

  followups(): string[] {
    if (this.tail === null) return [];
    const end = this.tail.indexOf(FOLLOWUPS_CLOSE);
    return (end === -1 ? this.tail : this.tail.slice(0, end))
      .split("\n")
      .map((line) => line.replace(/^\s*(?:[-*]|\d+[.)])\s*/, "").trim())
      .filter((line) => line.length > 3)
      .slice(0, 3)
      .map((line) => line.slice(0, 160));
  }
}

export async function handleChat(
  request: Request,
  env: Env,
  ctx: ExecutionContext,
): Promise<Response> {
  if (!isAvailable(request, env)) {
    return apiError(503, "unavailable", "Ask AI is not available right now.");
  }
  if (!fromOwnSite(request, env)) {
    return apiError(403, "origin", "Ask AI only answers the book's own pages.");
  }
  const user = await currentUser(request, env);
  if (!user) return apiError(401, "signin", "Sign in to ask a question.");

  const valid = validate(await readJson<ChatRequest>(request));
  if (typeof valid === "string") return apiError(400, "invalid", valid);

  // The chat so far, if this continues one.
  let rows: MessageRow[] = [];
  if (valid.conversationId) {
    const owned = await env.DB.prepare(
      `select "id" from "ai_conversation" where "id" = ?1 and "user_id" = ?2`,
    )
      .bind(valid.conversationId, user.id)
      .first();
    if (!owned) {
      return apiError(404, "not-found", "This chat has ended. Start a new one.");
    }
    const result = await env.DB.prepare(
      `select "seq", "role", "content", "context", "stop_reason" from "ai_message"
       where "conversation_id" = ?1 order by "seq"`,
    )
      .bind(valid.conversationId)
      .all<MessageRow>();
    rows = result.results;
  }
  const history = replay(rows);
  if (history.questions >= LIMITS.turns) {
    return apiError(
      409,
      "too-long",
      "This chat is getting long. Start a new one to keep answers focused.",
    );
  }

  const taken = await takeQuestion(env, user.id, questionLimit(user, env));
  if (!taken.allowed) {
    return apiError(
      429,
      "limit",
      `You have asked your ${taken.usage.limit} questions for today.`,
      { usage: taken.usage },
    );
  }
  let usage: Usage = taken.usage;

  const turn = await buildTurn(env, valid, history.sent);
  const now = Date.now();
  const isNew = !valid.conversationId;
  const conversationId = valid.conversationId ?? crypto.randomUUID();
  const questionId = crypto.randomUUID();
  const answerId = crypto.randomUUID();
  const seq = rows.length ? rows[rows.length - 1].seq + 1 : 0;

  const writes: D1PreparedStatement[] = [];
  if (isNew) {
    writes.push(
      env.DB.prepare(
        `insert into "ai_conversation" ("id", "user_id", "page_uid", "book_version", "model", "created_at")
         values (?1, ?2, ?3, ?4, ?5, ?6)`,
      ).bind(
        conversationId,
        user.id,
        turn.context.page,
        await bookVersion(env),
        env.AI_MODEL,
        now,
      ),
    );
  }
  writes.push(
    env.DB.prepare(
      `insert into "ai_message" ("id", "conversation_id", "seq", "role", "prompt_id", "text", "content", "context", "created_at")
       values (?1, ?2, ?3, 'user', ?4, ?5, ?6, ?7, ?8)`,
    ).bind(
      questionId,
      conversationId,
      seq,
      valid.preset?.id ?? null,
      valid.preset ? valid.preset.label : valid.message,
      JSON.stringify(turn.content),
      JSON.stringify(turn.context),
      now,
    ),
  );
  await env.DB.batch(writes);

  const messages: Anthropic.MessageParam[] = [
    ...history.messages,
    { role: "user", content: turn.content },
  ];

  // Stream the answer to the browser as it arrives, then record it.
  const encoder = new TextEncoder();
  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
  const writer = writable.getWriter();
  let readerConnected = true;
  const send = async (event: StreamEvent) => {
    if (!readerConnected) return;
    try {
      await writer.write(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
    } catch {
      // The reader stopped the answer or left the page.
      readerConnected = false;
    }
  };

  const run = async () => {
    await send({ type: "start", conversationId, messageId: answerId, usage });

    const client = new Anthropic({
      apiKey: env.ANTHROPIC_API_KEY,
      baseURL: env.ANTHROPIC_BASE_URL || undefined,
    });
    const stream = client.messages.stream({
      model: env.AI_MODEL,
      max_tokens: MAX_TOKENS,
      output_config: { effort: EFFORT },
      // Caches the system prompt, the book text, and the chat so far, so
      // each follow-up question reads them from the cache.
      cache_control: { type: "ephemeral" },
      system: SYSTEM_PROMPT,
      messages,
    });

    const splitter = new FollowupSplitter();
    let final: Anthropic.Message | null = null;
    let failure: unknown = null;
    try {
      for await (const event of stream) {
        if (
          event.type === "content_block_delta" &&
          event.delta.type === "text_delta"
        ) {
          const shown = splitter.push(event.delta.text);
          if (shown) await send({ type: "delta", text: shown });
          if (!readerConnected) {
            stream.abort();
            break;
          }
        }
      }
      const rest = splitter.flush();
      if (rest) await send({ type: "delta", text: rest });
      if (readerConnected) final = await stream.finalMessage();
    } catch (error) {
      if (readerConnected) failure = error;
    }
    // The answer as the reader saw it, without the follow-ups, is what the
    // chat keeps and replays.
    const text = splitter.answer.trimEnd();

    const recordAnswer = (
      content: unknown,
      stopReason: string,
      message: Anthropic.Message | null,
    ) =>
      env.DB.prepare(
        `insert into "ai_message" ("id", "conversation_id", "seq", "role", "text", "content", "model", "stop_reason",
           "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "latency_ms", "created_at")
         values (?1, ?2, ?3, 'assistant', ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)`,
      )
        .bind(
          answerId,
          conversationId,
          seq + 1,
          text,
          JSON.stringify(content),
          message?.model ?? env.AI_MODEL,
          stopReason,
          message?.usage.input_tokens ?? null,
          message?.usage.output_tokens ?? null,
          message?.usage.cache_read_input_tokens ?? null,
          message?.usage.cache_creation_input_tokens ?? null,
          Date.now() - now,
          Date.now(),
        )
        .run();

    try {
      if (final) {
        const stopReason = final.stop_reason ?? "end_turn";
        if (stopReason === "refusal") {
          // A question the model declines does not count.
          await refundQuestion(env, user.id, taken.day);
          usage = { ...usage, used: Math.max(0, usage.used - 1) };
        }
        await recordAnswer([{ type: "text", text }], stopReason, final);
        await send({
          type: "done",
          stopReason,
          usage,
          followups: stopReason === "refusal" ? [] : splitter.followups(),
        });
      } else if (text) {
        // Stopped by the reader, or cut off by an error partway: keep what
        // was written, so a follow-up question sees it.
        await recordAnswer(
          [{ type: "text", text }],
          failure ? "error" : "stopped",
          null,
        );
        if (failure) {
          console.error("Ask AI: the model stopped partway", failure);
          await send({
            type: "error",
            message: "The answer stopped partway. Try asking again.",
            usage,
          });
        }
      } else {
        // No answer at all: forget the question, and give it back unless the
        // reader stopped it.
        await env.DB.prepare(`delete from "ai_message" where "id" = ?1`)
          .bind(questionId)
          .run();
        if (isNew) {
          await env.DB.prepare(`delete from "ai_conversation" where "id" = ?1`)
            .bind(conversationId)
            .run();
        }
        if (failure) {
          console.error("Ask AI: the model call failed", failure);
          await refundQuestion(env, user.id, taken.day);
          usage = { ...usage, used: Math.max(0, usage.used - 1) };
          await send({
            type: "error",
            message:
              failure instanceof Anthropic.RateLimitError ||
              failure instanceof Anthropic.InternalServerError
                ? "Ask AI is busy right now. Try again in a minute."
                : "Ask AI could not answer. Try again.",
            usage,
          });
        }
      }
    } catch (error) {
      console.error("Ask AI: could not record the answer", error);
    } finally {
      try {
        await writer.close();
      } catch {
        // Already closed by the reader.
      }
    }
  };

  ctx.waitUntil(run());
  return new Response(readable, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-store",
      "x-accel-buffering": "no",
    },
  });
}
