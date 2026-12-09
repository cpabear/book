import { readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { findQuestions, sectionOf } from "./question-ids";

// What the home page shows of the book, read from the chapters at build time
// so it never drifts from them: a few real practice questions for the hero's
// tabs, how many questions, chapters, and journal entries the book has, and
// the chapters' titles. The home page reads it with usePluginData("home-content").

/** The questions the hero shows, one per exam section and kind. A problem's
 *  section has none in REG, which has review exercises instead. */
const HOME_QUESTIONS = {
  multipleChoice: {
    far: "MCQ-FAR-00876",
    aud: "MCQ-AUD-00223",
    reg: "MCQ-REG-00574",
    bar: "MCQ-BAR-00205",
    isc: "MCQ-ISC-00158",
    tcp: "MCQ-TCP-00526",
  },
  problem: {
    far: "PRB-FAR-00013",
    aud: "PRB-AUD-00001",
    bar: "PRB-BAR-00008",
    isc: "PRB-ISC-00035",
    tcp: "PRB-TCP-00008",
  },
} as const;

export type HomeChoice = { label: string; note: string; correct: boolean };

/** A question's parts as Markdown, with the book's escapes (\$) in place. */
export type HomeMultipleChoice = {
  id: string;
  url: string;
  chapter: string;
  stem: string;
  choices: HomeChoice[];
  explanation: string;
};

export type HomeProblem = {
  id: string;
  url: string;
  chapter: string;
  question: string;
  answer: string;
};

export type HomeContent = {
  counts: {
    chapters: Record<string, number>;
    multipleChoice: number;
    problems: number;
    exercises: number;
    journals: number;
    statements: number;
  };
  multipleChoice: Record<string, HomeMultipleChoice>;
  problems: Record<string, HomeProblem>;
  /** Every chapter's title, exam section, and URL. */
  chapters: { section: string; title: string; url: string }[];
};

type Doc = {
  id: string;
  title: string;
  source: string;
  permalink: string;
  sidebar?: string;
};

type DocsContent = { loadedVersions: { docs: Doc[] }[] };

const MCQ_ITEM = /^- (\[o\] )?(.*)$/;

/** Splits a <MultipleChoice> block's lines into its stem, choices, and
 *  explanation, as plugins/remark-multiple-choice.ts does at build time. */
function readMultipleChoice(lines: string[]): Omit<HomeMultipleChoice, "id" | "url" | "chapter"> {
  const body = lines.slice(1, -1);
  const first = body.findIndex((line) => MCQ_ITEM.test(line));
  const stem = body.slice(0, first).join("\n").trim();
  const choices: HomeChoice[] = [];
  let index = first;
  for (; index < body.length; index++) {
    const line = body[index];
    const item = MCQ_ITEM.exec(line);
    if (item) {
      choices.push({ label: item[2], note: "", correct: Boolean(item[1]) });
      continue;
    }
    if (/^\s+>\s?/.test(line)) {
      const last = choices[choices.length - 1];
      last.note = `${last.note} ${line.replace(/^\s+>\s?/, "")}`.trim();
      continue;
    }
    if (line.trim() === "") {
      // The list goes on past a blank line only if another choice follows.
      const next = body.slice(index + 1).find((l) => l.trim() !== "");
      if (next && (MCQ_ITEM.test(next) || /^\s+>/.test(next))) continue;
    }
    break;
  }
  const explanation = body.slice(index).join("\n").trim();
  return { stem, choices, explanation };
}

const ITEM_NUMBER = /^(?:(\d+)\.|\*\*(\d+)\.\*\*)\s+/;
const MARKER = /\{\/\*\s*#[A-Za-z]+-[^\s*]*\s*\*\/\}\s*/;

/** An open-ended question's text, and its answer from the section's
 *  :::tip[Answers] block, matched by number. */
function readProblem(
  lines: string[],
  start: number,
  end: number,
): { question: string; answer: string } {
  const first = lines[start];
  const number = ITEM_NUMBER.exec(first);
  const n = number ? number[1] ?? number[2] : null;
  const question = [first.replace(ITEM_NUMBER, "").replace(MARKER, ""), ...lines.slice(start + 1, end)]
    .join("\n")
    .trim();
  let answer = "";
  const open = lines.findIndex((line, i) => i >= end && /^:::tip\[Answers\]/.test(line));
  if (open >= 0 && n) {
    const close = lines.findIndex((line, i) => i > open && /^:::\s*$/.test(line));
    const block = lines.slice(open + 1, close < 0 ? lines.length : close);
    const at = block.findIndex((line) => {
      const m = ITEM_NUMBER.exec(line);
      return m && (m[1] ?? m[2]) === n;
    });
    if (at >= 0) {
      const rest = block.slice(at + 1);
      const stop = rest.findIndex((line) => ITEM_NUMBER.test(line));
      answer = [block[at].replace(ITEM_NUMBER, ""), ...(stop < 0 ? rest : rest.slice(0, stop))]
        .join("\n")
        .trim();
    }
  }
  return { question, answer };
}

export default function homeContent(context: LoadContext): Plugin {
  return {
    name: "home-content",

    async allContentLoaded({ allContent, actions }) {
      const docs = (allContent["docusaurus-plugin-content-docs"]?.default as DocsContent | undefined)
        ?.loadedVersions[0]?.docs;
      if (!docs) return;
      const wanted = new Map<string, { kind: "multipleChoice" | "problem"; section: string }>();
      for (const kind of ["multipleChoice", "problem"] as const) {
        for (const [section, id] of Object.entries(HOME_QUESTIONS[kind])) {
          wanted.set(id, { kind, section });
        }
      }
      const result: HomeContent = {
        counts: {
          chapters: {},
          multipleChoice: 0,
          problems: 0,
          exercises: 0,
          journals: 0,
          statements: 0,
        },
        multipleChoice: {},
        problems: {},
        chapters: [],
      };

      for (const doc of docs) {
        const file = path.join(context.siteDir, doc.source.replace(/^@site\//, ""));
        const relative = path.relative(path.join(context.siteDir, "docs"), file);
        const section = sectionOf(relative)?.toLowerCase();
        if (!section) continue;
        const text = readFileSync(file, "utf8");
        const lines = text.split("\n");
        const isIndex = doc.id.endsWith("/index");
        if (!isIndex && doc.sidebar) {
          result.counts.chapters[section] = (result.counts.chapters[section] ?? 0) + 1;
          result.chapters.push({ section, title: doc.title, url: doc.permalink });
        }
        result.counts.journals += (text.match(/^```journal\s*$/gm) ?? []).length;
        result.counts.statements += (text.match(/^```statement\s*$/gm) ?? []).length;
        for (const found of findQuestions(lines)) {
          if (found.kind === "multiple-choice") result.counts.multipleChoice++;
          if (found.kind === "problem") result.counts.problems++;
          if (found.kind === "exercise") result.counts.exercises++;
          const want = found.id ? wanted.get(found.id) : undefined;
          if (!want || !found.id) continue;
          const url = `/question?id=${found.id}`;
          if (want.kind === "multipleChoice") {
            result.multipleChoice[want.section] = {
              id: found.id,
              url,
              chapter: doc.title,
              ...readMultipleChoice(lines.slice(found.line, found.end)),
            };
          } else {
            result.problems[want.section] = {
              id: found.id,
              url,
              chapter: doc.title,
              ...readProblem(lines, found.line, found.end),
            };
          }
        }
      }

      const missing = [...wanted.keys()].filter(
        (id) =>
          !Object.values(result.multipleChoice).some((q) => q.id === id) &&
          !Object.values(result.problems).some((q) => q.id === id),
      );
      if (missing.length > 0) {
        const message = `[home-content] The home page shows questions that are not in the book: ${missing.join(", ")}. Choose others in plugins/home-content.ts.`;
        if (process.env.NODE_ENV === "production") throw new Error(message);
        console.warn(message);
      }
      actions.setGlobalData(result);
    },
  };
}
