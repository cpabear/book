import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { FoundQuestion } from "./question-ids";
import type {
  AskAiChoice,
  AskAiPage,
  AskAiQuestion,
  AskAiMeta,
} from "../src/components/AskAI/protocol";
import { questionShard } from "../src/components/AskAI/protocol";
import { outlineOf } from "../src/components/AskAI/reading";

// The book's text for Ask AI. The chat API (worker/) never trusts page text
// from the browser: the browser names the page, section, and question the
// reader is looking at, and the Worker reads their text from the files this
// module writes into the build, through its static assets binding:
//
// - ask-ai-context/paths.json: each chapter's URL path, mapped to its uid.
// - ask-ai-context/pages/<uid>.json: the chapter's title, exam section, part,
//   and every section's own text (from its heading to the next heading of any
//   level), with its level, parent, and the hash refs.json gives it.
// - ask-ai-context/outlines/<uid>.json: the chapter's outline, each section's
//   level, parent, and the length of its text, without the text. The
//   spotlight (src/components/AskAI/spotlight.ts) reads it in the browser to
//   show which sections fit in what Ask AI sends (reading.ts).
// - ask-ai-context/meta.json: the book version the files belong to.
// - ask-ai-context/questions/<kind>-<exam>-<hundred>.json: every question by
//   ID, with its text, a hundred IDs to a file. A multiple-choice question is split into its stem,
//   choices (with the answer marked and each choice's explanation), and
//   overall explanation. A practice problem comes with its answer.
//
// The text stays in the book's Markdown, which the model reads well, with the
// heading ID comments and imports taken out, each MDX partial written in
// where the page renders it, and each multiple-choice question in a section
// replaced by a one-line marker (the question's own file has its text).
// plugins/book-refs.ts collects all of this while it checks the book's IDs,
// and writes it after a build. The files are the book's own public text, so
// they are served like any other file, marked noindex in static/_headers.

export const ASK_AI_DIR = "ask-ai-context";

export type AskAiContext = {
  version: unknown;
  pages: AskAiPage[];
  questions: Record<string, AskAiQuestion>;
};

const HEADING_ID = /\s*\{\/\*\s*#\S+\s*\*\/\}\s*$/;
const QUESTION_MARKER = /\s*\{\/\*\s*#[A-Za-z]+-[^\s*]*\s*\*\/\}\s*/;
const MCQ_OPEN = /^\s*<MultipleChoice\b([^>]*)>\s*$/;
const MCQ_CLOSE = /^\s*<\/MultipleChoice>\s*$/;
const ID_ATTRIBUTE = /\bid=["']([^"']*)["']/;
const PARTIAL_TAG = /^\s*<([A-Z]\w*)\b[^>]*\/>\s*$/;

function tidy(text: string): string {
  return text.replace(/\n{3,}/g, "\n\n").trim();
}

/** Drops a partial's front matter and imports, which say nothing to a
 *  reader. */
function partialBody(content: string): string {
  const text = content.replace(/\r\n/g, "\n").replace(/^---\n[\s\S]*?\n---\n/, "");
  return text
    .split("\n")
    .filter((line) => !/^(import|export)\s/.test(line))
    .join("\n");
}

/**
 * A stretch of a chapter's lines as the model reads it: heading ID comments,
 * imports, and exports removed, each partial written in, and each
 * multiple-choice question replaced by a marker such as
 * `[Practice question MCQ-FAR-00123]`.
 */
export function cleanLines(
  lines: string[],
  partials: Map<string, string>,
): string {
  const out: string[] = [];
  let fence: string | null = null;
  let inQuestion = false;
  for (const line of lines) {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fenceMatch && !inQuestion) {
      const marker = fenceMatch[1];
      if (fence === null) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) {
        fence = null;
      }
      out.push(line);
      continue;
    }
    if (fence !== null) {
      out.push(line);
      continue;
    }
    const open = MCQ_OPEN.exec(line);
    if (open) {
      const id = ID_ATTRIBUTE.exec(open[1]);
      out.push(`[Practice question${id ? ` ${id[1]}` : ""}]`);
      inQuestion = true;
      continue;
    }
    if (inQuestion) {
      if (MCQ_CLOSE.test(line)) inQuestion = false;
      continue;
    }
    if (/^(import|export)\s/.test(line)) continue;
    const partial = PARTIAL_TAG.exec(line);
    if (partial && partials.has(partial[1])) {
      out.push(partialBody(partials.get(partial[1])!));
      continue;
    }
    if (/^#{1,6}\s/.test(line)) {
      out.push(line.replace(HEADING_ID, ""));
      continue;
    }
    out.push(line.replace(QUESTION_MARKER, " "));
  }
  return tidy(out.join("\n"));
}

/** Splits a multiple-choice question's lines (its tag to its closing tag)
 *  into the parts plugins/remark-multiple-choice.ts finds at build time:
 *  the stem, the choices with their explanations, and the overall
 *  explanation. */
export function parseMultipleChoice(lines: string[]): {
  stem: string;
  choices: AskAiChoice[];
  explanation: string;
} {
  const body = lines.filter(
    (line) => !MCQ_OPEN.test(line) && !MCQ_CLOSE.test(line),
  );
  const stem: string[] = [];
  const explanation: string[] = [];
  const choices: { text: string[]; note: string[]; correct: boolean }[] = [];
  let part: "stem" | "choices" | "explanation" = "stem";
  let fence: string | null = null;

  for (const line of body) {
    const fenceMatch = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    const inFence = fence !== null;
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (fence === null) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) {
        fence = null;
      }
    }
    if (!inFence && !fenceMatch) {
      const choice = /^- (\[o\]\s*)?(.*)$/.exec(line);
      if (part !== "explanation" && choice) {
        part = "choices";
        choices.push({
          text: [choice[2]],
          note: [],
          correct: Boolean(choice[1]),
        });
        continue;
      }
      if (part === "choices" && line.trim() !== "" && !/^\s/.test(line)) {
        part = "explanation";
      }
    }
    if (part === "stem") stem.push(line);
    else if (part === "explanation") explanation.push(line);
    else {
      const current = choices[choices.length - 1];
      const note = /^\s+>\s?(.*)$/.exec(line);
      if (note && !inFence) current.note.push(note[1]);
      else if (current.note.length) current.note.push(line.trim());
      else current.text.push(line.replace(/^ {2}/, ""));
    }
  }

  return {
    stem: tidy(stem.join("\n")),
    choices: choices.map((choice) => ({
      text: tidy(choice.text.join("\n")),
      note: tidy(choice.note.join("\n")),
      correct: choice.correct,
    })),
    explanation: tidy(explanation.join("\n")),
  };
}

/** The answers in each "Practice Questions" section's :::tip[Answers]
 *  block, paired in order with the section's problems, as
 *  plugins/remark-practice-answers.ts pairs them on the page. A section
 *  whose questions and answers do not pair up gets no answers here (the
 *  build fails on it anyway). */
export function practiceAnswers(
  lines: string[],
  problems: FoundQuestion[],
): Map<string, string> {
  const answers = new Map<string, string>();
  const bySection = new Map<number, FoundQuestion[]>();
  for (const problem of problems) {
    let heading = problem.line;
    while (heading > 0 && !/^##\s/.test(lines[heading])) heading--;
    if (!bySection.has(heading)) bySection.set(heading, []);
    bySection.get(heading)!.push(problem);
  }
  for (const [heading, group] of bySection) {
    let end = heading + 1;
    while (end < lines.length && !/^#{1,2}\s/.test(lines[end])) end++;
    const start = lines
      .slice(heading, end)
      .findIndex((line) => /^:::tip\[Answers\]/.test(line));
    if (start === -1) continue;
    const items: string[][] = [];
    let depth = 0;
    for (const line of lines.slice(heading + start + 1, end)) {
      if (/^:::\s*$/.test(line)) {
        if (depth === 0) break;
        depth--;
      } else if (/^:::\w/.test(line)) depth++;
      if (depth === 0 && /^(?:\d+\.|\*\*\d+\.\*\*)\s/.test(line)) {
        items.push([line]);
      } else if (items.length) {
        items[items.length - 1].push(line);
      }
    }
    if (items.length !== group.length) continue;
    group.forEach((problem, index) => {
      if (problem.id) answers.set(problem.id, tidy(items[index].join("\n")));
    });
  }
  return answers;
}

/** The text of one question, for its file under questions/. */
export function questionText(
  question: FoundQuestion,
  lines: string[],
  partials: Map<string, string>,
  answers: Map<string, string>,
): Pick<AskAiQuestion, "kind"> & Record<string, unknown> {
  const own = lines.slice(question.line, question.end);
  if (question.kind === "multiple-choice") {
    return { kind: question.kind, ...parseMultipleChoice(own) };
  }
  if (question.kind === "problem") {
    return {
      kind: question.kind,
      text: tidy(own.join("\n").replace(QUESTION_MARKER, " ")),
      answer: (question.id && answers.get(question.id)) ?? null,
    };
  }
  return { kind: question.kind, text: cleanLines(own, partials) };
}

export function writeAskAiContext(outDir: string, context: AskAiContext): void {
  const dir = path.join(outDir, ASK_AI_DIR);
  mkdirSync(path.join(dir, "pages"), { recursive: true });
  mkdirSync(path.join(dir, "outlines"), { recursive: true });
  mkdirSync(path.join(dir, "questions"), { recursive: true });

  const paths: Record<string, string> = {};
  for (const page of context.pages) {
    paths[page.url] = page.uid;
    writeFileSync(
      path.join(dir, "pages", `${page.uid}.json`),
      JSON.stringify(page),
    );
    writeFileSync(
      path.join(dir, "outlines", `${page.uid}.json`),
      JSON.stringify(outlineOf(page)),
    );
  }
  writeFileSync(path.join(dir, "paths.json"), JSON.stringify(paths));
  const meta: AskAiMeta = { version: context.version };
  writeFileSync(path.join(dir, "meta.json"), JSON.stringify(meta));

  // One file per kind, exam section, and hundred, so the Worker reads a
  // small file for each question: MCQ-FAR-00123 is in mcq-far-001.json.
  const shards = new Map<string, Record<string, AskAiQuestion>>();
  for (const [id, question] of Object.entries(context.questions)) {
    const key = questionShard(id);
    if (!shards.has(key)) shards.set(key, {});
    shards.get(key)![id] = question;
  }
  for (const [key, shard] of shards) {
    writeFileSync(
      path.join(dir, "questions", `${key}.json`),
      JSON.stringify(shard),
    );
  }
}
