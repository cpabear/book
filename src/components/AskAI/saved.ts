// Saved answers: answers to the suggested questions (presets.ts), written
// ahead of time by scripts/write-ask-ai-answers.ts and kept in the
// repository, one file per practice question, under ask-ai-answers/. The
// build serves the ones that still match their question; the panel plays a
// saved answer back as if it were streaming, with no call to the API, and
// the API adds it to the chat only when the reader asks something after it.
// The panel (store.ts), the chat API (worker/), the build
// (plugins/ask-ai-context.ts), and the script all import this file, so keep
// it free of browser and Worker APIs.

/** The repository folder, with a folder per exam section:
 *  ask-ai-answers/far/MCQ-FAR-00012.json. */
export const SAVED_SOURCE_DIR = "ask-ai-answers";

export type SavedAnswer = {
  /** The answer's ID (savedId), which its ratings are recorded under. */
  id: string;
  /** The preset it answers (presets.ts). */
  preset: string;
  /** The answer, in the Markdown the panel renders. */
  text: string;
  /** Three questions to suggest after it, as the model writes after a live
   *  answer. */
  followups: string[];
  /** The model that wrote it. */
  model: string;
};

/** A question's file in the repository. */
export type SavedAnswersSource = {
  question: string;
  /** The question's hash in refs.json when its answers were written. Once
   *  the question changes, the build stops serving them until they are
   *  written again. */
  hash: string;
  answers: (SavedAnswer & {
    /** The date it was written, YYYY-MM-DD. */
    written: string;
  })[];
  /** The last version written of each answer (by savedKey), kept when the
   *  answer itself is dropped, so a new one never reuses an ID. */
  versions: Record<string, number>;
};

/** What the build serves for a question: its current answers. */
export type SavedAnswers = { question: string; answers: SavedAnswer[] };

/** A saved answer the panel showed, which the next request to the chat API
 *  names so the API can add it to the chat. */
export type SavedTurn = {
  id: string;
  /** The reader's pick when they asked, 0-based, or null. */
  picked: number | null;
};

/** Where the build serves a question's saved answers. */
export function savedAnswersPath(questionId: string): string {
  return `/ask-ai-context/answers/${questionId.toLowerCase()}.json`;
}

/** The question and preset an answer is for:
 *  MCQ-FAR-00012.mcq-explain-choices. */
export function savedKey(questionId: string, presetId: string): string {
  return `${questionId}.${presetId}`;
}

/** An answer's ID: its key and a version, such as
 *  MCQ-FAR-00012.mcq-explain-choices.v1. An answer written again gets the
 *  next version, so its ratings stay with the text they rated, and an ID is
 *  never used twice. */
export function savedId(key: string, version: number): string {
  return `${key}.v${version}`;
}

const SAVED_ID =
  /^((?:MCQ|PRB)-(?:FAR|AUD|REG|BAR|ISC|TCP)-\d{5})\.([a-z][a-z0-9-]{0,60})\.v(\d{1,4})$/;

export function parseSavedId(id: string): {
  question: string;
  preset: string;
  version: number;
} | null {
  const match = SAVED_ID.exec(id);
  if (!match) return null;
  return { question: match[1], preset: match[2], version: Number(match[3]) };
}
