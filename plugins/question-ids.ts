// Question IDs: every practice question in the book has a fixed ID, such as
// q-4k7p2x, so a link, an errata report, or the test bank can point to one
// question and keep working when the question moves to another section,
// chapter, or exam section, or its wording changes. Like page uids, an ID
// never changes once published and is never reused, and nothing reads
// meaning from it.
//
// Three kinds of question carry one, each written where its kind lives:
//
//   <MultipleChoice id="q-4k7p2x">                 a multiple-choice question
//
//   1. {/* #q-9wd3mt */} A component has ...       an open-ended practice
//   **1.** {/* #q-9wd3mt */} A component has ...   question, in a chapter's
//                                                  "Practice Questions" section
//
//   ## Exercise 1: Logan {/* #exercise-1-logan */}
//
//   {/* #q-h62kx8 */}                              a review exercise: on its
//                                                  own line under the heading
//
// `npm run write-question-ids` gives every question without one a new ID
// (scripts/write-question-ids.ts). plugins/book-refs.ts fails the build when a
// question has no ID or repeats one, lists every question in refs.json, and
// adds the /ref/q-... permanent links. plugins/remark-question-ids.ts turns
// the comments into anchors on the page.
//
// This module only reads source text, so the build, the write script, and the
// question lint share one definition of where questions are.

/** Lowercase letters and digits that cannot be misread (no 0, 1, i, l, o). */
export const ID_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";
export const ID_LENGTH = 6;
export const QUESTION_ID = new RegExp(`^q-[${ID_ALPHABET}]{${ID_LENGTH}}$`);

export type QuestionKind = "multiple-choice" | "problem" | "exercise";

export type FoundQuestion = {
  kind: QuestionKind;
  /** The ID as written, which may be malformed, or null if there is none. */
  id: string | null;
  /** 0-based line where the question starts (its tag, item, or heading). */
  line: number;
  /** 0-based line after the question's last line. */
  end: number;
};

/** `{/* #q-... *\/}` with nothing else, as written for problems and
 *  exercises. Matches malformed IDs too, so the checks can name them. */
export const MARKER = /\{\/\*\s*#(q-[^\s*]*)\s*\*\/\}/;
const MARKER_LINE = /^\s*\{\/\*\s*#(q-[^\s*]*)\s*\*\/\}\s*$/;
const MCQ_OPEN = /^\s*<MultipleChoice\b([^>]*)>\s*$/;
const MCQ_CLOSE = /^\s*<\/MultipleChoice>\s*$/;
const ID_ATTRIBUTE = /\bid=["']([^"']*)["']/;
const PRACTICE_HEADING = /^##\s+Practice (Questions|Problems)\b/;
const EXERCISE_HEADING = /^##\s+Exercise\b/;
const PROBLEM_ITEM =
  /^(?:\d+\.|\*\*\d+\.\*\*)\s+(?:\{\/\*\s*#(q-[^\s*]*)\s*\*\/\}\s*)?/;

/**
 * Finds every question in a chapter's lines (front matter included or not).
 * Fenced code blocks are skipped. A problem is a numbered item at the left
 * margin of a "## Practice Questions" section, outside admonitions (so the
 * numbered answers in its :::tip[Answers] block are not problems).
 */
export function findQuestions(lines: string[]): FoundQuestion[] {
  const found: FoundQuestion[] = [];
  let fence: string | null = null;
  let section: "practice" | "exercise" | null = null;
  let admonitionDepth = 0;
  let openMcq: FoundQuestion | null = null;
  let openProblem: FoundQuestion | null = null;
  let openExercise: FoundQuestion | null = null;

  const closeProblem = (line: number) => {
    if (openProblem) openProblem.end = line;
    openProblem = null;
  };

  lines.forEach((text, index) => {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(text);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (fence === null) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) {
        fence = null;
      }
      return;
    }
    if (fence !== null) return;

    if (/^#{1,2}\s/.test(text)) {
      closeProblem(index);
      if (openExercise) openExercise.end = index;
      openExercise = null;
      section = null;
      admonitionDepth = 0;
      if (PRACTICE_HEADING.test(text)) section = "practice";
      if (EXERCISE_HEADING.test(text)) {
        section = "exercise";
        // The marker is the first non-blank line under the heading.
        let next = index + 1;
        while (next < lines.length && lines[next].trim() === "") next++;
        const marker = MARKER_LINE.exec(lines[next] ?? "");
        openExercise = {
          kind: "exercise",
          id: marker ? marker[1] : null,
          line: index,
          end: lines.length,
        };
        found.push(openExercise);
      }
      return;
    }

    const mcqOpen = MCQ_OPEN.exec(text);
    if (mcqOpen) {
      closeProblem(index);
      const id = ID_ATTRIBUTE.exec(mcqOpen[1]);
      openMcq = {
        kind: "multiple-choice",
        id: id ? id[1] : null,
        line: index,
        end: lines.length,
      };
      found.push(openMcq);
      return;
    }
    if (MCQ_CLOSE.test(text)) {
      if (openMcq) openMcq.end = index + 1;
      openMcq = null;
      return;
    }
    if (openMcq) return;

    if (section !== "practice") return;
    if (/^:::\s*$/.test(text)) {
      admonitionDepth = Math.max(0, admonitionDepth - 1);
      return;
    }
    if (/^:::\w/.test(text)) {
      closeProblem(index);
      admonitionDepth++;
      return;
    }
    if (admonitionDepth > 0) return;
    if (/^---\s*$/.test(text)) {
      closeProblem(index);
      return;
    }
    const item = PROBLEM_ITEM.exec(text);
    if (item) {
      closeProblem(index);
      openProblem = {
        kind: "problem",
        id: item[1] ?? null,
        line: index,
        end: lines.length,
      };
      found.push(openProblem);
    }
  });
  closeProblem(lines.length);
  return found;
}

/** A new random ID that is not in `taken`. */
export function newQuestionId(
  taken: Set<string>,
  randomInt: (max: number) => number,
): string {
  for (;;) {
    let id = "q-";
    for (let i = 0; i < ID_LENGTH; i++) {
      id += ID_ALPHABET[randomInt(ID_ALPHABET.length)];
    }
    if (!taken.has(id)) {
      taken.add(id);
      return id;
    }
  }
}

/** The source line with `id` written in, for a question that has none. */
export function withId(kind: QuestionKind, text: string, id: string): string {
  if (kind === "multiple-choice") {
    return text.replace(/<MultipleChoice\b/, `<MultipleChoice id="${id}"`);
  }
  if (kind === "problem") {
    return text.replace(
      /^(\d+\.|\*\*\d+\.\*\*)\s+/,
      (lead) => `${lead.trimEnd()} {/* #${id} */} `,
    );
  }
  return text;
}
