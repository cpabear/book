import { band, headingTitle, headings, readingLine, type View } from "../page";

// Where on the page the parts Ask AI reads with the next message are, for
// the context signal prototypes (ContextSignal.tsx). It follows what the
// Worker sends (buildTurn in worker/chat.ts) closely enough to show: the
// focus, the section around a focused question, up to two more questions on
// screen, sections that fill a quarter of the screen, and the question
// attached to the chat.

export type Box = { top: number; bottom: number; left: number; right: number };

export type Region = {
  key: string;
  kind: "section" | "question";
  id: string | null;
  label: string;
  /** The focus is what Ask AI reads first; the rest is read with it. */
  role: "focus" | "included";
  /** In window coordinates, not clipped to the screen. */
  box: Box;
  /** The section's heading or the question's label, if any. */
  anchor: HTMLElement | null;
  /** Where the anchor's text ends, for a thread drawn from it. */
  anchorText: Box | null;
  /** The chapter's top-level blocks the region covers. */
  blocks: HTMLElement[];
};

export type Snapshot = {
  regions: Region[];
  /** The part of the window the chapter shows in. */
  from: number;
  to: number;
  readingLine: number;
  chapter: Box;
  /** The whole chapter's height and where the window is in it, for a map. */
  scrollTop: number;
  chapterTop: number;
  chapterHeight: number;
  /** Every section's start, from the chapter's top, for a map. */
  outline: { id: string | null; start: number; end: number }[];
  panel: Box | null;
  focusLabel: string | null;
};

const QUESTION_SET = /^(review-questions|practice-questions)$/;

function boxOf(rect: DOMRect): Box {
  return { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right };
}

/** The box around an element's text, rather than the element. */
function textBox(el: HTMLElement | null): Box | null {
  if (!el) return null;
  const range = document.createRange();
  range.selectNodeContents(el);
  const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);
  if (rects.length === 0) return null;
  return {
    top: Math.min(...rects.map((r) => r.top)),
    bottom: Math.max(...rects.map((r) => r.bottom)),
    left: Math.min(...rects.map((r) => r.left)),
    right: Math.max(...rects.map((r) => r.right)),
  };
}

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

/** The element that shows a question's label, such as "Practice Question 3". */
function labelOf(root: HTMLElement): HTMLElement | null {
  const label = root.dataset.questionLabel;
  if (!label) return null;
  for (const el of Array.from(root.querySelectorAll<HTMLElement>("span, div"))) {
    if (el.textContent?.trim() === label) return el;
  }
  return null;
}

export function snapshot(view: View | null, attached: string | null): Snapshot | null {
  const chapter = document.querySelector<HTMLElement>("article .markdown");
  if (!chapter || !view) return null;
  const { from, to } = band();
  const chapterBox = boxOf(chapter.getBoundingClientRect());
  const shown = headings().filter((h) => h.getClientRects().length > 0);
  const starts = [chapterBox.top, ...shown.map((h) => h.getBoundingClientRect().top)];
  const ids: (string | null)[] = [null, ...shown.map((h) => h.id)];
  const blocks = sectionBlocks(chapter);

  const sectionRegion = (id: string | null, role: Region["role"]): Region | null => {
    const index = ids.indexOf(id);
    if (index < 0) return null;
    const anchor = id ? document.getElementById(id) : null;
    return {
      key: `section:${id ?? ""}`,
      kind: "section",
      id,
      label: (id && headingTitle(id)) || "The chapter's opening",
      role,
      box: {
        top: starts[index],
        bottom: index + 1 < starts.length ? starts[index + 1] : chapterBox.bottom,
        left: chapterBox.left,
        right: chapterBox.right,
      },
      anchor,
      anchorText: textBox(anchor),
      blocks: blocks.get(id) ?? [],
    };
  };
  const questionRegion = (id: string, role: Region["role"]): Region | null => {
    const root = document.getElementById(id);
    if (!root?.dataset.question || root.getClientRects().length === 0) return null;
    const anchor = labelOf(root);
    return {
      key: `question:${id}`,
      kind: "question",
      id,
      label: root.dataset.questionLabel ?? id,
      role,
      box: boxOf(root.getBoundingClientRect()),
      anchor,
      anchorText: textBox(anchor),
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

  const scrollTop = window.scrollY;
  const chapterTop = chapterBox.top + scrollTop;
  const outline = ids.map((id, index) => ({
    id,
    start: starts[index] - chapterBox.top,
    end: (index + 1 < starts.length ? starts[index + 1] : chapterBox.bottom) - chapterBox.top,
  }));
  const aside = document.getElementById("ask-ai-panel");
  const panel = aside && !aside.hidden ? boxOf(aside.getBoundingClientRect()) : null;

  return {
    regions,
    from,
    to,
    readingLine: readingLine(),
    chapter: chapterBox,
    scrollTop,
    chapterTop,
    chapterHeight: chapterBox.bottom - chapterBox.top,
    outline,
    panel,
    focusLabel: view.focusLabel,
  };
}
