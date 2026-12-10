// Writes Ask AI's saved answers: an answer to each suggested question
// (src/components/AskAI/presets.ts) about each multiple-choice question, kept
// in ask-ai-answers/<section>/<question ID>.json (src/components/AskAI/saved.ts).
// The panel plays a saved answer back at once, with no call to the API. Each
// answer is written from the same book text a reader's question would send
// (worker/turn.ts) and the same system prompt (worker/prompts.ts), with a
// note that every reader who asks will get it.
//
// Run `npm run build` first: the script reads the book's text from build/.
//
//   npm run write-ask-ai-answers -- [which] [how]
//
// Which answers (by default, every one that is missing, or that was written
// for an earlier version of its question):
//   --section far           one exam section
//   --chapter far-inventory one chapter, by its uid
//   --question MCQ-FAR-00012  one question (repeat for more)
//   --preset mcq-concept    one suggested question (repeat for more)
//   --rewrite               write current answers again too, as new versions
//   --limit 20              at most this many answers
//
// How:
//   --dry-run   count them and estimate the input; send nothing
//   --now       ask the API one answer after another, at the regular price;
//               for a handful of answers
//   (default)   send them as Message Batches, at half the price; batches
//               usually finish within an hour, and their IDs are kept in
//               .ask-ai-batches/ until --collect writes their answers
//   --collect   write the answers of finished batches
//   --model ID  the model to write with (default: AI_MODEL in wrangler.jsonc,
//               the one that answers live questions)
//   --effort E  low, medium, high, xhigh, or max (default: medium)
//
// The API key comes from ANTHROPIC_API_KEY or `ant auth login`.

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import type { AskAiPage, AskAiQuestion } from "../src/components/AskAI/protocol";
import { isCalculationChoices, PRESETS, type Preset } from "../src/components/AskAI/presets";
import {
  SAVED_SOURCE_DIR,
  savedId,
  savedKey,
  type SavedAnswersSource,
} from "../src/components/AskAI/saved";
import { loadPage } from "../worker/context";
import type { Env } from "../worker/env";
import { SYSTEM_PROMPT } from "../worker/prompts";
import { buildTurn, FollowupSplitter } from "../worker/turn";

// npm runs scripts from the repository's root.
const ROOT = process.cwd();
const BUILD = path.join(ROOT, "build");
const SOURCE = path.join(ROOT, SAVED_SOURCE_DIR);
const BATCHES = path.join(ROOT, ".ask-ai-batches");

/** Room for the model's thinking and a long answer. */
const MAX_TOKENS = 16000;
/** A batch holds at most 100,000 requests and 256 MB. */
const BATCH_REQUESTS = 50_000;
const BATCH_BYTES = 200 * 1024 * 1024;
const EFFORTS = ["low", "medium", "high", "xhigh", "max"] as const;
type Effort = (typeof EFFORTS)[number];

/** Told to the model with every request, after the system prompt. */
const SAVED_NOTE = `# This answer is saved

This answer is written once, saved, and shown to every reader who asks this suggested question about this practice question. When the message has a <reader_answer>, every reader who gets the answer picked that choice: answer them. When it has none, readers who get it may not have answered yet, or may have picked any choice: do not mention or guess what they picked or whether they answered, and give the correct answer with its reasoning. Do not refer to what is on the reader's screen beyond the question and its section.`;

/* Options */

type Options = {
  sections: Set<string>;
  chapters: Set<string>;
  questions: Set<string>;
  presets: Set<string>;
  rewrite: boolean;
  limit: number;
  mode: "dry-run" | "now" | "batch" | "collect";
  model: string;
  effort: Effort;
};

function liveModel(): string {
  const config = readFileSync(path.join(ROOT, "wrangler.jsonc"), "utf8");
  const model = /"AI_MODEL"\s*:\s*"([^"]+)"/.exec(config)?.[1];
  if (!model) throw new Error("No AI_MODEL in wrangler.jsonc: pass --model.");
  return model;
}

function parseOptions(args: string[]): Options {
  const options: Options = {
    sections: new Set(),
    chapters: new Set(),
    questions: new Set(),
    presets: new Set(),
    rewrite: false,
    limit: Infinity,
    mode: "batch",
    model: "",
    effort: "medium",
  };
  for (let i = 0; i < args.length; i++) {
    const flag = args[i];
    const value = () => {
      const next = args[++i];
      if (next === undefined) throw new Error(`${flag} needs a value.`);
      return next;
    };
    switch (flag) {
      case "--section":
        options.sections.add(value().toLowerCase());
        break;
      case "--chapter":
        options.chapters.add(value());
        break;
      case "--question":
        options.questions.add(value().toUpperCase());
        break;
      case "--preset": {
        const id = value();
        if (!PRESETS.some((preset) => preset.id === id)) {
          throw new Error(`No preset "${id}". Presets: ${PRESETS.map((p) => p.id).join(", ")}.`);
        }
        options.presets.add(id);
        break;
      }
      case "--rewrite":
        options.rewrite = true;
        break;
      case "--limit":
        options.limit = Number(value());
        if (!Number.isInteger(options.limit) || options.limit < 1) {
          throw new Error("--limit needs a whole number.");
        }
        break;
      case "--dry-run":
        options.mode = "dry-run";
        break;
      case "--now":
        options.mode = "now";
        break;
      case "--collect":
        options.mode = "collect";
        break;
      case "--model":
        options.model = value();
        break;
      case "--effort": {
        const effort = value() as Effort;
        if (!EFFORTS.includes(effort)) throw new Error(`--effort is one of ${EFFORTS.join(", ")}.`);
        options.effort = effort;
        break;
      }
      default:
        throw new Error(`Unknown option ${flag}. See the top of scripts/write-ask-ai-answers.ts.`);
    }
  }
  options.model ||= liveModel();
  return options;
}

/* The book, from the build */

/** The Worker reads the book's text through its static assets binding;
 *  here, from the build folder. */
const env = {
  ASSETS: {
    fetch: async (input: string) => {
      const file = path.join(BUILD, decodeURIComponent(new URL(input).pathname));
      return existsSync(file)
        ? new Response(readFileSync(file), { headers: { "content-type": "application/json" } })
        : new Response(null, { status: 404 });
    },
  },
} as unknown as Env;

type MultipleChoice = AskAiQuestion & { kind: "multiple-choice" };

function readQuestions(): Map<string, MultipleChoice> {
  const dir = path.join(BUILD, "ask-ai-context", "questions");
  if (!existsSync(dir)) {
    throw new Error("No build/ask-ai-context/. Run `npm run build` first.");
  }
  const questions = new Map<string, MultipleChoice>();
  for (const name of readdirSync(dir).sort()) {
    const shard = JSON.parse(readFileSync(path.join(dir, name), "utf8")) as Record<string, AskAiQuestion>;
    for (const [id, question] of Object.entries(shard)) {
      if (question.kind === "multiple-choice") questions.set(id, question);
    }
  }
  return questions;
}

/* Answer files */

function sourcePath(questionId: string): string {
  return path.join(SOURCE, questionId.split("-")[1].toLowerCase(), `${questionId}.json`);
}

function readSource(questionId: string): SavedAnswersSource | null {
  const file = sourcePath(questionId);
  return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as SavedAnswersSource) : null;
}

/* What to write */

type Job = {
  customId: string;
  key: string;
  question: string;
  preset: string;
  picked: number | null;
  hash: string;
};

/** The presets a question gets, each with the choice it is written for:
 *  null, or each wrong choice for a byChoice preset. */
function presetsFor(question: MultipleChoice): { preset: Preset; picked: number | null }[] {
  const calculation = isCalculationChoices(question.choices.map((choice) => choice.text));
  return PRESETS.flatMap((preset): { preset: Preset; picked: number | null }[] => {
    if (preset.when === "calculation" && !calculation) return [];
    if (preset.when === "no-calculation" && calculation) return [];
    if (!preset.byChoice) return [{ preset, picked: null }];
    return question.choices.flatMap((choice, picked) => (choice.correct ? [] : [{ preset, picked }]));
  });
}

function chooseJobs(options: Options, questions: Map<string, MultipleChoice>): Job[] {
  const jobs: Job[] = [];
  for (const [id, question] of questions) {
    if (options.sections.size && !options.sections.has(id.split("-")[1].toLowerCase())) continue;
    if (options.chapters.size && !options.chapters.has(question.page)) continue;
    if (options.questions.size && !options.questions.has(id)) continue;
    const source = readSource(id);
    const current = source?.hash === question.hash ? source : null;
    for (const { preset, picked } of presetsFor(question)) {
      if (options.presets.size && !options.presets.has(preset.id)) continue;
      const key = savedKey(id, preset.id, picked);
      const written = current?.answers.some((answer) => answer.id.startsWith(`${key}.v`));
      if (written && !options.rewrite) continue;
      jobs.push({
        customId: `${id}_${preset.id}${picked === null ? "" : `_c${picked + 1}`}`,
        key,
        question: id,
        preset: preset.id,
        picked,
        hash: question.hash,
      });
      if (jobs.length >= options.limit) return jobs;
    }
  }
  return jobs;
}

/** One answer's request: the book text a reader's question would send. */
async function requestFor(
  job: Job,
  question: MultipleChoice,
  options: Options,
): Promise<Anthropic.Messages.MessageCreateParamsNonStreaming> {
  const preset = PRESETS.find((p) => p.id === job.preset)!;
  const page = await loadPage(env, question.page);
  if (!page) throw new Error(`${job.question}: no chapter ${question.page} in the build.`);
  const turn = await buildTurn(
    env,
    {
      preset,
      message: "",
      path: page.url,
      section: question.section,
      question: { id: job.question, picked: job.picked },
      quotes: [],
      view: null,
      withoutPick: !preset.byChoice,
    },
    new Set(),
    {},
  );
  // The system prompt is the same for every answer, and a question's book
  // text the same for each of its answers, so both end a cached prefix. What
  // the reader picked and where they are come after the book text, in a
  // block of their own, so they do not break it.
  const [first, ...rest] = turn.content;
  const at = first.text.search(/\n\n<reader_(?:answer|view)[ >]/);
  const content: Anthropic.TextBlockParam[] =
    at > 0 && rest.length
      ? [
          { type: "text", text: first.text.slice(0, at), cache_control: { type: "ephemeral", ttl: "1h" } },
          { type: "text", text: first.text.slice(at + 2) },
          ...rest,
        ]
      : turn.content;
  return {
    model: options.model,
    max_tokens: MAX_TOKENS,
    output_config: { effort: options.effort },
    system: [
      { type: "text", text: SYSTEM_PROMPT },
      { type: "text", text: SAVED_NOTE, cache_control: { type: "ephemeral", ttl: "1h" } },
    ],
    messages: [{ role: "user", content }],
  };
}

/* Writing the answers */

/** Characters the book's style rules out (AGENTS.md); the system prompt
 *  asks the model to avoid them. Straight quotes and three periods replace
 *  their curly and single-character forms; the rest are reported. */
const TIDY: [RegExp, string][] = [
  [/[\u2018\u2019]/g, "'"],
  [/[\u201C\u201D]/g, '"'],
  [/\u2026/g, "..."],
  // No-break, thin, and narrow no-break spaces.
  [/[\u00A0\u2009\u202F]/g, " "],
  // Zero-width spaces and joiners, and the byte order mark.
  [/[\u200B\u200C\u200D\uFEFF]/g, ""],
];
// Dashes, arrows, the minus sign, decorative bullets, check and cross marks,
// and emoji.
const FLAGGED =
  /[\u2013\u2014\u2190-\u21FF\u2212\u2022\u25CF\u2605\u25C6\u25B2\u2713\u2705\u2717\u274C]|\p{Extended_Pictographic}/u;

type Written = { job: Job; message: Anthropic.Message };

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Adds finished answers to their questions' files. An answer whose
 *  question changed since it was sent is dropped. */
function writeAnswers(results: Written[], questions: Map<string, MultipleChoice>): void {
  const byQuestion = new Map<string, Written[]>();
  for (const result of results) {
    const list = byQuestion.get(result.job.question) ?? [];
    list.push(result);
    byQuestion.set(result.job.question, list);
  }
  let written = 0;
  const skipped: string[] = [];
  const flagged: string[] = [];
  for (const [id, list] of byQuestion) {
    const question = questions.get(id);
    const source = readSource(id);
    const file: SavedAnswersSource = {
      question: id,
      hash: question?.hash ?? "",
      // Answers written for an earlier version of the question go.
      answers: source && source.hash === question?.hash ? source.answers : [],
      versions: { ...source?.versions },
    };
    for (const { job, message } of list) {
      if (!question || job.hash !== question.hash) {
        skipped.push(`${job.customId}: the question changed since it was sent`);
        continue;
      }
      if (message.stop_reason !== "end_turn") {
        skipped.push(`${job.customId}: stopped with ${message.stop_reason}`);
        continue;
      }
      const splitter = new FollowupSplitter();
      for (const block of message.content) {
        if (block.type === "text") splitter.push(block.text);
      }
      splitter.flush();
      let text = splitter.answer.trim();
      for (const [pattern, replacement] of TIDY) text = text.replace(pattern, replacement);
      if (!text) {
        skipped.push(`${job.customId}: no text`);
        continue;
      }
      const version = (file.versions[job.key] ?? 0) + 1;
      const answerId = savedId(job.key, version);
      if (FLAGGED.test(text)) flagged.push(answerId);
      file.versions[job.key] = version;
      file.answers = file.answers.filter((answer) => !answer.id.startsWith(`${job.key}.v`));
      file.answers.push({
        id: answerId,
        preset: job.preset,
        ...(job.picked === null ? {} : { picked: job.picked }),
        text,
        followups: splitter.followups(),
        model: message.model,
        written: today(),
      });
      written++;
    }
    if (!question || file.answers.length === 0) continue;
    // In the order the panel offers them.
    const order = (preset: string) => PRESETS.findIndex((p) => p.id === preset);
    file.answers.sort((a, b) => order(a.preset) - order(b.preset) || (a.picked ?? 0) - (b.picked ?? 0));
    mkdirSync(path.dirname(sourcePath(id)), { recursive: true });
    writeFileSync(sourcePath(id), `${JSON.stringify(file, null, 2)}\n`);
  }
  console.log(`Wrote ${written} answer(s) for ${byQuestion.size} question(s).`);
  if (skipped.length) console.log(`Skipped ${skipped.length}:\n  ${skipped.join("\n  ")}`);
  if (flagged.length) {
    console.log(
      `These use characters the book avoids (dashes, arrows, symbols); check them:\n  ${flagged.join("\n  ")}`,
    );
  }
}

/* The modes */

async function dryRun(jobs: Job[], questions: Map<string, MultipleChoice>, options: Options): Promise<void> {
  const byPreset = new Map<string, number>();
  let characters = 0;
  const seen = new Set<string>();
  let cached = 0;
  for (const job of jobs) {
    byPreset.set(job.preset, (byPreset.get(job.preset) ?? 0) + 1);
    const request = await requestFor(job, questions.get(job.question)!, options);
    const size = JSON.stringify(request.system).length + JSON.stringify(request.messages).length;
    characters += size;
    // Every answer after the first for a question reads the book text from
    // the cache, when the batch runs them close together.
    if (seen.has(job.question)) cached += size;
    seen.add(job.question);
  }
  const tokens = (chars: number) => Math.round(chars / 4).toLocaleString("en-US");
  console.log(`${jobs.length} answer(s) for ${seen.size} question(s), with ${options.model} at ${options.effort} effort:`);
  for (const [preset, count] of byPreset) console.log(`  ${preset}: ${count}`);
  console.log(
    `About ${tokens(characters)} input tokens in all (about ${tokens(cached)} of them could be cache reads), plus the answers and thinking.`,
  );
}

async function runNow(jobs: Job[], questions: Map<string, MultipleChoice>, options: Options): Promise<void> {
  const client = new Anthropic();
  const results: Written[] = [];
  for (const [index, job] of jobs.entries()) {
    console.log(`${index + 1}/${jobs.length} ${job.customId}`);
    try {
      const params = await requestFor(job, questions.get(job.question)!, options);
      const message = await client.messages.stream(params).finalMessage();
      results.push({ job, message });
    } catch (error) {
      if (error instanceof Anthropic.RateLimitError) {
        console.log("Rate limited: writing what is done. Run the command again later for the rest.");
        break;
      }
      if (error instanceof Anthropic.APIError) {
        console.log(`  ${job.customId}: the API said ${error.status} ${error.message}`);
        continue;
      }
      throw error;
    }
  }
  writeAnswers(results, questions);
}

async function sendBatches(jobs: Job[], questions: Map<string, MultipleChoice>, options: Options): Promise<void> {
  const client = new Anthropic();
  mkdirSync(BATCHES, { recursive: true });
  let requests: Anthropic.Messages.BatchCreateParams.Request[] = [];
  let sentJobs: Job[] = [];
  let bytes = 0;
  const send = async () => {
    if (!requests.length) return;
    const batch = await client.messages.batches.create({ requests });
    writeFileSync(path.join(BATCHES, `${batch.id}.json`), JSON.stringify({ jobs: sentJobs }, null, 2));
    console.log(`Sent batch ${batch.id} with ${requests.length} answer(s).`);
    requests = [];
    sentJobs = [];
    bytes = 0;
  };
  for (const job of jobs) {
    const request = {
      custom_id: job.customId,
      params: await requestFor(job, questions.get(job.question)!, options),
    };
    const size = JSON.stringify(request).length;
    if (requests.length >= BATCH_REQUESTS || bytes + size > BATCH_BYTES) await send();
    requests.push(request);
    sentJobs.push(job);
    bytes += size;
  }
  await send();
  console.log("When they finish (usually within an hour), run: npm run write-ask-ai-answers -- --collect");
}

async function collect(questions: Map<string, MultipleChoice>): Promise<void> {
  if (!existsSync(BATCHES) || !readdirSync(BATCHES).length) {
    console.log("No batches are waiting.");
    return;
  }
  const client = new Anthropic();
  for (const name of readdirSync(BATCHES).filter((file) => file.endsWith(".json"))) {
    const id = name.slice(0, -".json".length);
    const { jobs } = JSON.parse(readFileSync(path.join(BATCHES, name), "utf8")) as { jobs: Job[] };
    const batch = await client.messages.batches.retrieve(id);
    if (batch.processing_status !== "ended") {
      const counts = batch.request_counts;
      console.log(`Batch ${id} is still running: ${counts.succeeded} done, ${counts.processing} to go.`);
      continue;
    }
    const byCustomId = new Map(jobs.map((job) => [job.customId, job]));
    const results: Written[] = [];
    let failed = 0;
    for await (const result of await client.messages.batches.results(id)) {
      const job = byCustomId.get(result.custom_id);
      if (job && result.result.type === "succeeded") {
        results.push({ job, message: result.result.message });
      } else {
        failed++;
      }
    }
    console.log(`Batch ${id}: ${results.length} answer(s), ${failed} failed or expired (run the command again to send those).`);
    writeAnswers(results, questions);
    rmSync(path.join(BATCHES, name));
  }
}

async function main(): Promise<void> {
  const options = parseOptions(process.argv.slice(2));
  const questions = readQuestions();
  if (options.mode === "collect") return collect(questions);
  const jobs = chooseJobs(options, questions);
  if (!jobs.length) {
    console.log("Every answer asked for is written and current.");
    return;
  }
  if (options.mode === "dry-run") return dryRun(jobs, questions, options);
  if (options.mode === "now") return runNow(jobs, questions, options);
  return sendBatches(jobs, questions, options);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
