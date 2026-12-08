import { useSyncExternalStore } from "react";
import {
  API,
  LIMITS,
  type ApiError,
  type ChatContext,
  type ChatRequest,
  type FeedbackRating,
  type Status,
  type StreamEvent,
  type Usage,
} from "./protocol";
import { presetById } from "./presets";
import { currentSection, headingTitle, isCalculation } from "./page";

// Ask AI's state, shared by the navbar button, the buttons on practice
// questions, the highlight button, and the panel. It lives in this module
// rather than in React, so it survives page changes and the panel can load
// lazily. Nothing is saved between visits: a reload starts a new chat (the
// API keeps every message in D1 for ratings).

/** The feature's name on buttons and in the panel. Change it here. */
export const ASK_AI_NAME = "Ask AI";

/* State */

export type QuestionAttachment = {
  id: string;
  /** As the page labels it, such as "Practice Question 3" or "Question 2". */
  label: string;
  kind: "multiple-choice" | "problem";
  /** Whether a multiple-choice question is worked with numbers (page.ts),
   *  which decides whether a step-by-step solution is offered. Set when the
   *  panel opens. */
  calculation?: boolean;
};

export type QuoteAttachment = {
  key: string;
  text: string;
  section: string | null;
  sectionTitle: string | null;
};

export type UserMessage = {
  role: "user";
  key: string;
  text: string;
  question: QuestionAttachment | null;
  quotes: QuoteAttachment[];
  /** The preset this message asked, if it was one. */
  presetId: string | null;
};

export type AnswerState =
  | "thinking"
  | "streaming"
  | "done"
  | "stopped"
  | "refusal"
  | "error";

export type AssistantMessage = {
  role: "assistant";
  key: string;
  /** The API's ID for the answer, used to rate it. */
  id: string | null;
  text: string;
  state: AnswerState;
  error: string | null;
  rating: FeedbackRating;
  /** After a thumbs down, whether the reader is picking a reason. */
  feedback: "none" | "asking" | "sent";
  /** Three questions the model suggests asking next. */
  followups: string[];
};

export type Message = UserMessage | AssistantMessage;

export type Notice = {
  kind: "limit" | "error" | "too-long" | "ended";
  message: string;
};

export type AskState = {
  open: boolean;
  status: Status | null;
  statusState: "idle" | "loading" | "ready" | "error";
  conversationId: string | null;
  messages: Message[];
  /** The question the chat is about, attached to each message. */
  question: QuestionAttachment | null;
  /** Whether the question has been sent in this chat yet. */
  questionSent: boolean;
  /** Highlighted passages for the next message only. */
  quotes: QuoteAttachment[];
  draft: string;
  busy: boolean;
  notice: Notice | null;
  /** Bumped to ask the panel to focus the message box. */
  focusRequest: number;
  /** Presets (by ID) and suggested follow-ups (by text) already asked in
   *  this chat, which the panel shows as done. */
  used: string[];
};

const initial: AskState = {
  open: false,
  status: null,
  statusState: "idle",
  conversationId: null,
  messages: [],
  question: null,
  questionSent: false,
  quotes: [],
  draft: "",
  busy: false,
  notice: null,
  focusRequest: 0,
  used: [],
};

let state: AskState = initial;
const listeners = new Set<() => void>();

function set(patch: Partial<AskState>): void {
  state = { ...state, ...patch };
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getAskState(): AskState {
  return state;
}

export function useAskAI(): AskState {
  return useSyncExternalStore(subscribe, getAskState, () => initial);
}

function updateMessage(key: string, patch: Partial<AssistantMessage>): void {
  set({
    messages: state.messages.map((message) =>
      message.key === key && message.role === "assistant"
        ? { ...message, ...patch }
        : message,
    ),
  });
}

let keyCounter = 0;
const nextKey = () => `m${++keyCounter}`;

/* Answers to multiple-choice questions on the page */

// Each multiple-choice question reports the choice the reader picked, so a
// message about it says whether the reader has answered, even when they
// answered after opening Ask AI.
const answers = new Map<
  string,
  { picked: number | null; correct: boolean | null }
>();

export function reportAnswer(
  id: string,
  picked: number | null,
  correct: boolean | null,
): void {
  answers.set(id, { picked, correct });
  // Re-render the panel, whose suggestions depend on the answer.
  if (state.question?.id === id) set({});
}

export function answerTo(
  id: string,
): { picked: number | null; correct: boolean | null } {
  return answers.get(id) ?? { picked: null, correct: null };
}

/* Opening and closing */

const RESUME_KEY = "cpabear-ask-ai-resume";

export function openAskAI(options: { focus?: boolean } = {}): void {
  set({
    open: true,
    focusRequest: options.focus === false ? state.focusRequest : state.focusRequest + 1,
  });
  if (state.statusState === "idle" || state.statusState === "error") {
    void loadStatus();
  }
}

export function closeAskAI(): void {
  set({ open: false });
}

export function toggleAskAI(): void {
  if (state.open) closeAskAI();
  else openAskAI();
}

/** Opens Ask AI about a practice question. A chat about another question
 *  starts over, so each chat stays on one question. */
export function askAboutQuestion(question: QuestionAttachment): void {
  if (state.question?.id !== question.id) {
    if (state.messages.length > 0 || state.busy) newChat();
    set({
      question: {
        ...question,
        calculation:
          question.calculation ??
          (question.kind === "multiple-choice" && isCalculation(question.id)),
      },
      questionSent: false,
    });
  }
  openAskAI();
}

/** Opens Ask AI with a passage the reader highlighted. */
export function askAboutQuote(text: string, section: string | null): void {
  const trimmed = text.replace(/\s+/g, " ").trim().slice(0, LIMITS.quote);
  if (!trimmed) return;
  const quote: QuoteAttachment = {
    key: nextKey(),
    text: trimmed,
    section,
    sectionTitle: section ? headingTitle(section) : null,
  };
  const quotes = [
    ...state.quotes.filter((existing) => existing.text !== trimmed),
    quote,
  ].slice(-LIMITS.quotes);
  set({ quotes });
  openAskAI();
}

export function removeQuote(key: string): void {
  set({ quotes: state.quotes.filter((quote) => quote.key !== key) });
}

export function removeQuestion(): void {
  set({ question: null, questionSent: false });
}

export function setDraft(draft: string): void {
  set({ draft });
}

let controller: AbortController | null = null;

export function newChat(): void {
  controller?.abort();
  controller = null;
  set({
    conversationId: null,
    messages: [],
    question: null,
    questionSent: false,
    quotes: [],
    draft: "",
    busy: false,
    notice: null,
    focusRequest: state.focusRequest + 1,
    used: [],
  });
}

export function dismissNotice(): void {
  set({ notice: null });
}

/* Status and sign-in */

export async function loadStatus(): Promise<void> {
  set({ statusState: "loading" });
  try {
    const response = await fetch(API.status, {
      credentials: "same-origin",
      headers: { accept: "application/json" },
    });
    if (!response.ok) throw new Error(String(response.status));
    const status = (await response.json()) as Status;
    set({ status, statusState: "ready" });
  } catch {
    // The API is not running (a local `npm run start` without the Worker) or
    // not reachable: the panel says Ask AI is unavailable.
    set({ status: null, statusState: "error" });
  }
}

function setUsage(usage: Usage | null | undefined): void {
  if (!usage || !state.status) return;
  set({ status: { ...state.status, usage } });
}

/** Sends the reader to the sign-in or sign-up page, then back to this page
 *  with the panel open and what they had attached. */
export function goToSignIn(page: "sign-in" | "sign-up"): void {
  const resume = {
    question: state.question,
    quotes: state.quotes,
    draft: state.draft,
  };
  try {
    sessionStorage.setItem(RESUME_KEY, JSON.stringify(resume));
  } catch {
    // Without storage the panel still opens, just without the attachments.
  }
  const url = new URL(window.location.href);
  url.searchParams.set("ask-ai", "1");
  const next = `${url.pathname}${url.search}`;
  window.location.assign(`/${page}?next=${encodeURIComponent(next)}`);
}

export async function signOut(): Promise<void> {
  await fetch("/api/auth/sign-out", {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: "{}",
  }).catch(() => null);
  newChat();
  await loadStatus();
}

/** After sign-in returns to the page (with ?ask-ai=1), reopens the panel
 *  with what the reader had attached, and takes the flag out of the URL. */
export function resumeAfterSignIn(): void {
  const url = new URL(window.location.href);
  if (url.searchParams.get("ask-ai") !== "1") return;
  url.searchParams.delete("ask-ai");
  window.history.replaceState(
    window.history.state,
    "",
    `${url.pathname}${url.search}${url.hash}`,
  );
  try {
    const saved = sessionStorage.getItem(RESUME_KEY);
    sessionStorage.removeItem(RESUME_KEY);
    if (saved) {
      const resume = JSON.parse(saved) as Partial<AskState>;
      set({
        question: resume.question ?? null,
        questionSent: false,
        quotes: Array.isArray(resume.quotes) ? resume.quotes : [],
        draft: typeof resume.draft === "string" ? resume.draft : "",
      });
    }
  } catch {
    // Open the panel without the attachments.
  }
  openAskAI();
}

/* Asking */

function contextForRequest(): ChatContext {
  const question = state.question
    ? {
        id: state.question.id,
        picked:
          state.question.kind === "multiple-choice"
            ? answerTo(state.question.id).picked
            : null,
      }
    : null;
  return {
    path: window.location.pathname,
    section: currentSection(),
    question,
    quotes: state.quotes.map((quote) => ({
      text: quote.text,
      section: quote.section,
    })),
  };
}

async function readError(response: Response): Promise<ApiError> {
  const body = (await response.json().catch(() => null)) as ApiError | null;
  return body?.code
    ? body
    : { code: "server", message: "Something went wrong. Try again." };
}

/** Asks a preset question (by ID) or the reader's own. */
/**
 * Sends a question: a preset by ID, the reader's own text, or a follow-up
 * the model suggested (`suggested`), which leaves the message box alone.
 */
export async function ask(input: {
  presetId?: string;
  text?: string;
  suggested?: boolean;
}): Promise<void> {
  if (state.busy) return;
  const preset = input.presetId ? presetById(input.presetId) : undefined;
  const text = preset ? preset.label : (input.text ?? "").trim();
  if (!text) return;
  const keepDraft = Boolean(preset || input.suggested);

  const request: ChatRequest = {
    conversationId: state.conversationId,
    promptId: preset?.id ?? null,
    message: preset ? null : text.slice(0, LIMITS.message),
    context: contextForRequest(),
  };

  const userMessage: UserMessage = {
    role: "user",
    key: nextKey(),
    text,
    question: state.questionSent ? null : state.question,
    quotes: state.quotes,
    presetId: preset?.id ?? null,
  };
  const answerKey = nextKey();
  const answer: AssistantMessage = {
    role: "assistant",
    key: answerKey,
    id: null,
    text: "",
    state: "thinking",
    error: null,
    rating: 0,
    feedback: "none",
    followups: [],
  };
  const before = {
    draft: state.draft,
    quotes: state.quotes,
    questionSent: state.questionSent,
    used: state.used,
  };
  const usedKey = preset ? preset.id : input.suggested ? text : null;
  set({
    messages: [...state.messages, userMessage, answer],
    used: usedKey && !state.used.includes(usedKey) ? [...state.used, usedKey] : state.used,
    draft: keepDraft ? state.draft : "",
    quotes: [],
    questionSent: true,
    busy: true,
    notice: null,
  });

  // Takes the question back out of the chat when the API refused it, so
  // the reader can fix the problem and ask again.
  const withdraw = (notice: Notice | null) => {
    set({
      messages: state.messages.filter(
        (message) => message.key !== userMessage.key && message.key !== answerKey,
      ),
      draft: keepDraft ? state.draft : before.draft,
      quotes: before.quotes,
      questionSent: before.questionSent,
      used: before.used,
      busy: false,
      notice,
    });
  };

  const abort = new AbortController();
  controller = abort;
  let response: Response;
  try {
    response = await fetch(API.chat, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(request),
      signal: abort.signal,
    });
  } catch {
    if (abort.signal.aborted) return;
    withdraw({
      kind: "error",
      message: "Ask AI could not be reached. Check your connection and try again.",
    });
    return;
  }

  if (!response.ok || !response.body) {
    const error = await readError(response);
    if (controller !== abort) return;
    if (error.code === "signin") {
      withdraw(null);
      if (state.status) set({ status: { ...state.status, user: null, usage: null } });
      return;
    }
    setUsage(error.usage);
    withdraw({
      kind:
        error.code === "limit"
          ? "limit"
          : error.code === "too-long"
            ? "too-long"
            : error.code === "not-found"
              ? "ended"
              : "error",
      message: error.message,
    });
    return;
  }

  // The answer streams in as server-sent events.
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let finished = false;
  const handle = (event: StreamEvent) => {
    switch (event.type) {
      case "start":
        set({ conversationId: event.conversationId });
        updateMessage(answerKey, { id: event.messageId });
        setUsage(event.usage);
        break;
      case "delta": {
        const current = state.messages.find((m) => m.key === answerKey);
        updateMessage(answerKey, {
          text: (current?.role === "assistant" ? current.text : "") + event.text,
          state: "streaming",
        });
        break;
      }
      case "done":
        finished = true;
        updateMessage(answerKey, {
          state: event.stopReason === "refusal" ? "refusal" : "done",
          followups: event.followups ?? [],
        });
        setUsage(event.usage);
        break;
      case "error":
        finished = true;
        updateMessage(answerKey, { state: "error", error: event.message });
        setUsage(event.usage);
        break;
    }
  };

  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let index: number;
      while ((index = buffer.indexOf("\n\n")) !== -1) {
        const chunk = buffer.slice(0, index);
        buffer = buffer.slice(index + 2);
        const data = chunk
          .split("\n")
          .filter((line) => line.startsWith("data: "))
          .map((line) => line.slice(6))
          .join("\n");
        if (data) handle(JSON.parse(data) as StreamEvent);
      }
    }
  } catch {
    // Stopped by the reader (stop()), or the connection dropped.
  }
  if (controller === abort) controller = null;
  if (abort.signal.aborted) return;
  if (!finished) {
    const current = state.messages.find((m) => m.key === answerKey);
    const hasText = current?.role === "assistant" && current.text.length > 0;
    updateMessage(answerKey, {
      state: "error",
      error: hasText
        ? "The answer stopped partway. Try asking again."
        : "Ask AI could not answer. Try again.",
    });
  }
  set({ busy: false });
}

/** Stops the answer being written. What was written so far stays. */
export function stop(): void {
  if (!controller) return;
  controller.abort();
  controller = null;
  set({
    busy: false,
    messages: state.messages.map((message) =>
      message.role === "assistant" &&
      (message.state === "thinking" || message.state === "streaming")
        ? { ...message, state: "stopped" }
        : message,
    ),
  });
}

/* Ratings */

export async function rate(
  key: string,
  rating: FeedbackRating,
  details: { reason?: string; comment?: string } = {},
): Promise<void> {
  const message = state.messages.find((m) => m.key === key);
  if (message?.role !== "assistant" || !message.id) return;
  const previous = { rating: message.rating, feedback: message.feedback };
  const feedback =
    rating === -1
      ? details.reason || details.comment
        ? "sent"
        : "asking"
      : "none";
  updateMessage(key, { rating, feedback });
  try {
    const response = await fetch(API.feedback, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messageId: message.id, rating, ...details }),
    });
    if (!response.ok) throw new Error(String(response.status));
  } catch {
    updateMessage(key, previous);
  }
}

export function closeFeedback(key: string): void {
  updateMessage(key, { feedback: "none" });
}
