import { band, headings, type View } from "./page";

// What Ask AI reads with the next message, as parts of the page, for the
// spotlight (Spotlight.tsx). It follows what the Worker sends (buildTurn in
// worker/chat.ts) closely enough to show: the focus, the section around a
// focused question, up to two more questions on screen, sections that fill a
// quarter of the screen, and the question the chat is about.

export type Box = { top: number; bottom: number };

export type Region = {
  key: string;
  /** The focus is what Ask AI reads first; the rest is read with it. */
  role: "focus" | "included";
  /** In window coordinates, not clipped to the screen. */
  box: Box;
  /** The chapter's top-level blocks the region covers. */
  blocks: HTMLElement[];
};

export type Spot = {
  regions: Region[];
  /** The part of the window the chapter shows in, under the navbar. */
  from: number;
  to: number;
};

/** The chapter's review and practice question sets, which the Worker does not
 *  read as the section around a question. */
const QUESTION_SET = /^(review-questions|practice-questions)$/;

/** The chapter's blocks from each heading to the next, the opening first,
 *  leaving out practice questions, which are regions of their own. */
function sectionBlocks(chapter: HTMLElement): Map<string | null, HTMLElement[]> {
  const map = new Map<string | null, HTMLElement[]>([[null, []]]);
  let current: string | null = null;
  for (const child of Array.from(chapter.children) as HTMLElement[]) {
    if (child.matches("h2[id], h3[id], h4[id]")) {
      current = child.id;
      map.set(current, []);
    }
    if (child.dataset.question) continue;
    map.get(current)!.push(child);
  }
  return map;
}

export function spot(view: View | null, attached: string | null): Spot | null {
  const chapter = document.querySelector<HTMLElement>("article .markdown");
  if (!chapter || !view) return null;
  const { from, to } = band();
  const chapterBox = chapter.getBoundingClientRect();
  const shown = headings().filter((h) => h.getClientRects().length > 0);
  const starts = [chapterBox.top, ...shown.map((h) => h.getBoundingClientRect().top)];
  const ids: (string | null)[] = [null, ...shown.map((h) => h.id)];
  const blocks = sectionBlocks(chapter);

  const sectionRegion = (id: string | null, role: Region["role"]): Region | null => {
    const index = ids.indexOf(id);
    if (index < 0) return null;
    return {
      key: `section:${id ?? ""}`,
      role,
      box: {
        top: starts[index],
        bottom: index + 1 < starts.length ? starts[index + 1] : chapterBox.bottom,
      },
      blocks: blocks.get(id) ?? [],
    };
  };
  const questionRegion = (id: string, role: Region["role"]): Region | null => {
    const root = document.getElementById(id);
    if (!root?.dataset.question || root.getClientRects().length === 0) return null;
    const rect = root.getBoundingClientRect();
    return {
      key: `question:${id}`,
      role,
      box: { top: rect.top, bottom: rect.bottom },
      blocks: [root],
    };
  };
  /** The section a question sits in: the last heading above it. */
  const sectionAround = (box: Box): string | null => {
    let found: string | null = null;
    starts.forEach((top, index) => {
      if (index > 0 && top <= box.top) found = ids[index];
    });
    return found;
  };

  const regions: Region[] = [];
  const add = (region: Region | null) => {
    if (region && !regions.some((r) => r.key === region.key)) regions.push(region);
  };
  const focus = view.focus;
  if (focus?.kind === "question" && focus.id) {
    const question = questionRegion(focus.id, "focus");
    add(question);
    // The Worker reads the section that teaches the question too, unless it
    // is the chapter's set of review questions.
    if (question) {
      const around = sectionAround(question.box);
      if (!around || !QUESTION_SET.test(around)) add(sectionRegion(around, "included"));
    }
  } else if (focus?.kind === "section") {
    add(sectionRegion(focus.id, "focus"));
  }
  [...view.questions]
    .filter((q) => q.id !== focus?.id)
    .sort((a, b) => b.share - a.share)
    .slice(0, 2)
    .forEach((q) => add(questionRegion(q.id, "included")));
  for (const section of view.sections) {
    if (section.share >= 0.25 && !(section.id && QUESTION_SET.test(section.id))) {
      add(sectionRegion(section.id, "included"));
    }
  }
  if (attached) add(questionRegion(attached, "included"));

  return { regions, from, to };
}
