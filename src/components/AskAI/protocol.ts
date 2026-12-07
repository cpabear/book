// What the Ask AI panel (src/components/AskAI) and the chat API (worker/)
// send each other, and the shape of the book text the build writes for the
// API (plugins/ask-ai-context.ts). Both sides import this file, so keep it
// free of browser and Worker APIs.

export const API = {
  status: "/api/ask-ai/status",
  chat: "/api/ask-ai/chat",
  feedback: "/api/ask-ai/feedback",
} as const;

/** Sign-in providers, in the order the panel offers them. */
export const PROVIDERS = ["google", "github"] as const;
export type Provider = (typeof PROVIDERS)[number];

export const LIMITS = {
  /** Characters in a message the reader types. */
  message: 2000,
  /** Characters in one highlighted passage. */
  quote: 1500,
  /** Highlighted passages attached to one message. */
  quotes: 3,
  /** Questions in one chat before the reader starts a new one. */
  turns: 20,
  /** Characters in a comment on a rating. */
  comment: 1000,
} as const;

/* Requests */

export type QuestionRef = {
  /** A question ID, such as MCQ-FAR-00123. */
  id: string;
  /** For a multiple-choice question, the 0-based index of the choice the
   *  reader picked, or null if they have not answered. */
  picked?: number | null;
};

export type QuoteRef = {
  text: string;
  /** The ID of the heading the passage sits under. */
  section?: string | null;
};

export type ChatContext = {
  /** The page's path, such as /far/assets/inventory. */
  path?: string | null;
  /** The ID of the heading the reader is reading under. */
  section?: string | null;
  question?: QuestionRef | null;
  quotes?: QuoteRef[];
};

export type ChatRequest = {
  /** Omitted to start a new chat. */
  conversationId?: string | null;
  /** A preset question (presets.ts). */
  promptId?: string | null;
  /** The reader's own question. */
  message?: string | null;
  context?: ChatContext;
};

export type FeedbackRating = 1 | -1 | 0;

export const FEEDBACK_REASONS = [
  "Incorrect",
  "Unclear",
  "Too long",
  "Didn't answer my question",
] as const;

export type FeedbackRequest = {
  messageId: string;
  /** 1 for thumbs up, -1 for thumbs down, 0 to take a rating back. */
  rating: FeedbackRating;
  reason?: string | null;
  comment?: string | null;
};

/* Responses */

export type Usage = {
  /** Questions a reader may ask each day (UTC), or null for no limit
   *  (admins). */
  limit: number | null;
  used: number;
  /** When the count starts over: the next midnight UTC, as an ISO time. */
  resetsAt: string;
};

export type Status = {
  /** False until the site's API key and sign-in are set up. */
  available: boolean;
  providers: Provider[];
  /** Whether readers can sign in with an email and password. */
  email: boolean;
  /** Questions a reader on the free plan may ask each day. */
  limit: number;
  user: {
    name: string;
    email: string;
    image: string | null;
    /** The membership plan, such as "free" (worker/plans.ts). */
    plan: string;
    /** Admins have no daily limit. */
    admin: boolean;
  } | null;
  usage: Usage | null;
};

/** The JSON body of an error response. */
export type ApiError = {
  code:
    | "signin"
    | "limit"
    | "unavailable"
    | "invalid"
    | "not-found"
    | "too-long"
    | "origin"
    | "server";
  message: string;
  usage?: Usage;
};

/** The chat API streams these as server-sent events, one JSON object per
 *  `data:` line. */
export type StreamEvent =
  | { type: "start"; conversationId: string; messageId: string; usage: Usage }
  | { type: "delta"; text: string }
  | {
      type: "done";
      /** The model's stop reason: "end_turn", "max_tokens", "refusal", and
       *  so on. A refused question does not count toward the daily limit. */
      stopReason: string | null;
      usage: Usage;
      /** Up to three questions the model suggests asking next. */
      followups?: string[];
    }
  | { type: "error"; message: string; usage: Usage };

/* The book's text, as written by plugins/ask-ai-context.ts */

export type AskAiSection = {
  id: string;
  title: string;
  level: number;
  parent: string | null;
  hash: string;
  text: string;
};

export type AskAiPage = {
  uid: string;
  exam: string;
  part: string | null;
  title: string;
  url: string;
  hash: string;
  /** The text before the first section heading. */
  intro: string;
  sections: AskAiSection[];
};

export type AskAiChoice = { text: string; correct: boolean; note: string };

export type AskAiQuestion = {
  page: string;
  section: string | null;
  hash: string;
} & (
  | {
      kind: "multiple-choice";
      stem: string;
      choices: AskAiChoice[];
      explanation: string;
    }
  | { kind: "problem"; text: string; answer: string | null }
  | { kind: "exercise"; text: string }
);

export type AskAiMeta = { version: unknown };

/** The file under ask-ai-context/questions/, without .json, that holds a
 *  question: MCQ-FAR-00123 is in mcq-far-001. */
export function questionShard(id: string): string {
  return id.slice(0, -2).toLowerCase();
}
