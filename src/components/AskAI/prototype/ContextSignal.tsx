import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "@docusaurus/router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PanelIcon from "../PanelIcon";
import { currentView, getAskState, useAskAI } from "../store";
import { snapshot, type Box, type Region, type Snapshot } from "./regions";
import styles from "./styles.module.css";

// Prototypes of ways to show which parts of the page Ask AI reads with the
// next message, to choose one from. Dev and preview builds only
// (customFields.prototypes); desktop only, while the panel is open. A
// switcher at the bottom left, or [ and ], moves between them, and
// ?signal=3 picks one by number. The choice is kept in localStorage.

export const SIGNALS: { name: string; about: string }[] = [
  { name: "None", about: "Only the chip above the message box." },
  {
    name: "Margin rule",
    about: "A line in the left margin beside what Ask AI reads: solid for the focus, faint for the rest.",
  },
  { name: "Wash", about: "A faint tint of the link color over what Ask AI reads." },
  { name: "Spotlight", about: "Everything Ask AI does not read fades back." },
  { name: "Viewfinder", about: "Corner marks frame the focus; small, faint ones the rest." },
  {
    name: "Map",
    about: "A strip on the panel's edge maps the whole chapter: the window, the focus, and the rest.",
  },
  { name: "Tag", about: "A small label rides along the top of the focus." },
  {
    name: "Reading line",
    about: "A faint line where Ask AI starts reading, 30% down the window, and a rule beside the focus.",
  },
  {
    name: "Tether",
    about: "A bar on the panel's edge spans what Ask AI reads, with a thread from the focus's heading.",
  },
  {
    name: "Highlighter",
    about: "The focus's heading or question label is highlighted; the rest are underlined.",
  },
  {
    name: "On demand",
    about: "Nothing until the message box has focus or the pointer is on the chip; then an outline and a wash.",
  },
];

const KEY = "cpabear-context-signal";
const DESKTOP = "(min-width: 997px)";

function readChoice(): number {
  const fromUrl = Number(new URLSearchParams(window.location.search).get("signal"));
  if (Number.isInteger(fromUrl) && fromUrl > 0 && fromUrl < SIGNALS.length) return fromUrl;
  const saved = Number(localStorage.getItem(KEY));
  return Number.isInteger(saved) && saved >= 0 && saved < SIGNALS.length ? saved : 1;
}

/** The part of a box on screen, or null when too little of it shows. */
function clip(box: Box, snap: Snapshot): { top: number; bottom: number } | null {
  const top = Math.max(box.top, snap.from);
  const bottom = Math.min(box.bottom, snap.to);
  return bottom - top >= 4 ? { top, bottom } : null;
}

/** Included regions first, so the focus draws on top. */
const ordered = (regions: Region[]) =>
  [...regions].sort((a, b) => (a.role === b.role ? 0 : a.role === "focus" ? 1 : -1));

/* The variants drawn over the page */

function MarginRule({ snap, focusOnly = false }: { snap: Snapshot; focusOnly?: boolean }) {
  return (
    <>
      {ordered(snap.regions).map((region) => {
        if (focusOnly && region.role !== "focus") return null;
        const part = clip(region.box, snap);
        if (!part) return null;
        return (
          <div
            key={region.key}
            className={styles.rule}
            data-role={region.role}
            style={{
              top: part.top,
              height: part.bottom - part.top,
              left: snap.chapter.left - 22,
            }}
          />
        );
      })}
    </>
  );
}

function Wash({ snap, outline = false }: { snap: Snapshot; outline?: boolean }) {
  return (
    <>
      {ordered(snap.regions).map((region) => {
        const part = clip(region.box, snap);
        if (!part) return null;
        return (
          <div
            key={region.key}
            className={outline ? styles.outlined : styles.wash}
            data-role={region.role}
            data-kind={region.kind}
            style={{
              top: part.top - 6,
              height: part.bottom - part.top + 12,
              left: region.box.left - 14,
              width: region.box.right - region.box.left + 28,
            }}
          />
        );
      })}
    </>
  );
}

function Viewfinder({ snap }: { snap: Snapshot }) {
  return (
    <>
      {ordered(snap.regions).map((region) => {
        const part = clip(region.box, snap);
        if (!part) return null;
        const style = {
          top: part.top - 8,
          height: part.bottom - part.top + 16,
          left: region.box.left - 16,
          width: region.box.right - region.box.left + 32,
        };
        return (
          <div key={region.key} className={styles.frame} data-role={region.role} style={style}>
            <span data-corner="tl" />
            <span data-corner="tr" />
            <span data-corner="bl" />
            <span data-corner="br" />
          </div>
        );
      })}
    </>
  );
}

function ContextMap({ snap }: { snap: Snapshot }) {
  if (!snap.panel) return null;
  const top = snap.from + 16;
  const height = snap.to - snap.from - 32;
  const scale = height / Math.max(1, snap.chapterHeight);
  const roleOf = (id: string | null) =>
    snap.regions.find((r) => r.kind === "section" && r.id === id)?.role;
  const chapterTop = snap.chapter.top;
  const windowTop = Math.max(0, (snap.from - chapterTop) * scale);
  const windowBottom = Math.min(height, (snap.to - chapterTop) * scale);
  return (
    <div className={styles.map} style={{ top, height, left: snap.panel.left + 7 }}>
      {snap.outline.map((section) => (
        <span
          key={section.id ?? ""}
          className={styles.mapSection}
          data-role={roleOf(section.id) ?? "none"}
          style={{
            top: section.start * scale,
            height: Math.max(2, (section.end - section.start) * scale - 2),
          }}
        />
      ))}
      {snap.regions
        .filter((r) => r.kind === "question")
        .map((r) => (
          <span
            key={r.key}
            className={styles.mapQuestion}
            data-role={r.role}
            style={{ top: (r.box.top - chapterTop) * scale }}
          />
        ))}
      {windowBottom > windowTop ? (
        <span
          className={styles.mapWindow}
          style={{ top: windowTop - 2, height: windowBottom - windowTop + 4 }}
        />
      ) : null}
    </div>
  );
}

function Tag({ snap }: { snap: Snapshot }) {
  const focus = snap.regions.find((r) => r.role === "focus");
  if (!focus) return null;
  const part = clip(focus.box, snap);
  if (!part) return null;
  // Just above the focus, then pinned under the navbar while the focus
  // runs on, and never past its end.
  const top = Math.min(Math.max(focus.box.top - 30, snap.from + 8), focus.box.bottom - 30);
  const others = snap.regions.length - 1;
  return (
    <div
      className={styles.tag}
      style={{ top, right: window.innerWidth - focus.box.right }}
    >
      <PanelIcon size={13} strokeWidth={2} />
      {focus.kind === "question" ? "Ask AI reads this question" : "Ask AI reads this section"}
      {others > 0 ? <span className={styles.tagMore}>and {others} more</span> : null}
    </div>
  );
}

function ReadingLine({ snap }: { snap: Snapshot }) {
  return (
    <>
      <MarginRule snap={snap} focusOnly />
      <div
        className={styles.line}
        style={{
          top: snap.readingLine,
          left: snap.chapter.left - 22,
          width: snap.chapter.right - snap.chapter.left + 22,
        }}
      />
    </>
  );
}

function Tether({ snap }: { snap: Snapshot }) {
  if (!snap.panel) return null;
  const edge = snap.panel.left;
  const focus = snap.regions.find((r) => r.role === "focus");
  const focusPart = focus ? clip(focus.box, snap) : null;
  return (
    <>
      {ordered(snap.regions).map((region) => {
        const part = clip(region.box, snap);
        if (!part) return null;
        return (
          <div
            key={region.key}
            className={styles.tetherBar}
            data-role={region.role}
            style={{ top: part.top, height: part.bottom - part.top, left: edge - 2 }}
          />
        );
      })}
      {focus && focusPart && focus.anchorText &&
      focus.anchorText.top >= snap.from &&
      focus.anchorText.bottom <= snap.to ? (
        <div
          className={styles.thread}
          style={{
            top: (focus.anchorText.top + focus.anchorText.bottom) / 2,
            left: focus.anchorText.right + 16,
            width: Math.max(0, edge - focus.anchorText.right - 18),
          }}
        />
      ) : null}
    </>
  );
}

/* Marks on the chapter's own elements, for Spotlight, Highlighter, and On demand */

function useMarks(active: boolean, snap: Snapshot | null): void {
  const marked = useRef(new Map<HTMLElement, string>());
  useEffect(() => {
    const next = new Map<HTMLElement, string>();
    if (active && snap) {
      for (const region of ordered(snap.regions)) {
        for (const block of region.blocks) next.set(block, region.role);
        if (region.anchor) next.set(region.anchor, `${region.role}-anchor`);
      }
    }
    for (const [el, value] of marked.current) {
      if (next.get(el) !== value) {
        delete el.dataset.askAiContext;
      }
    }
    for (const [el, value] of next) {
      if (el.dataset.askAiContext !== value) el.dataset.askAiContext = value;
    }
    marked.current = next;
  }, [active, snap]);
  useEffect(
    () => () => {
      for (const el of marked.current.keys()) delete el.dataset.askAiContext;
    },
    [],
  );
}

/* The switcher */

function Switcher({
  choice,
  setChoice,
}: {
  choice: number;
  setChoice: (value: number) => void;
}) {
  const move = (step: number) => setChoice((choice + step + SIGNALS.length) % SIGNALS.length);
  return (
    <div className={styles.switcher} role="group" aria-label="Context signal prototypes">
      <div className={styles.switcherRow}>
        <button type="button" onClick={() => move(-1)} aria-label="Previous signal" title="Previous ([)">
          <ChevronLeft />
        </button>
        <span className={styles.switcherName}>
          {choice}. {SIGNALS[choice].name}
        </span>
        <button type="button" onClick={() => move(1)} aria-label="Next signal" title="Next (])">
          <ChevronRight />
        </button>
      </div>
      <p className={styles.switcherAbout}>{SIGNALS[choice].about}</p>
    </div>
  );
}

export default function ContextSignal(): React.JSX.Element | null {
  const { open, question } = useAskAI();
  const location = useLocation();
  const [choice, setChoiceState] = useState(1);
  const [desktop, setDesktop] = useState(false);
  const [snap, setSnap] = useState<Snapshot | null>(null);
  const [demand, setDemand] = useState(false);

  const setChoice = (value: number) => {
    setChoiceState(value);
    localStorage.setItem(KEY, String(value));
  };

  useEffect(() => {
    setChoiceState(readChoice());
    const query = window.matchMedia(DESKTOP);
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const shown = open && desktop;
  const active = shown && choice > 0;

  // Where everything is, on every scroll and resize, and twice a second
  // for changes in place (an answer opening, a question picked).
  useEffect(() => {
    if (!active) {
      setSnap(null);
      return;
    }
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        setSnap(snapshot(currentView(), getAskState().question?.id ?? null)),
      );
    };
    update();
    const timer = window.setInterval(update, 500);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("ask-ai-view", update);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("ask-ai-view", update);
    };
  }, [active, location.pathname, question?.id]);

  // On demand: while the message box has focus, or the pointer is on the
  // chip that names what Ask AI reads.
  useEffect(() => {
    if (!active || choice !== 10) return;
    let focused = false;
    let hovered = false;
    const sync = () => setDemand(focused || hovered);
    const onFocusIn = (event: FocusEvent) => {
      focused = event.target instanceof HTMLTextAreaElement && Boolean(event.target.closest("#ask-ai-panel"));
      sync();
    };
    const onOver = (event: PointerEvent) => {
      hovered = event.target instanceof Element && Boolean(event.target.closest("[data-ask-ai-reading]"));
      sync();
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("pointerover", onOver);
    const box = document.querySelector("#ask-ai-panel textarea");
    focused = document.activeElement === box;
    sync();
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("pointerover", onOver);
    };
  }, [active, choice]);

  // [ and ] move between signals, outside text fields.
  useEffect(() => {
    if (!shown) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable='true']")) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "]") setChoice((choice + 1) % SIGNALS.length);
      if (event.key === "[") setChoice((choice - 1 + SIGNALS.length) % SIGNALS.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const marks = active && (choice === 3 || choice === 9);
  useMarks(marks, snap);

  useEffect(() => {
    const root = document.documentElement;
    if (active) root.dataset.contextSignal = String(choice);
    else delete root.dataset.contextSignal;
    return () => {
      delete root.dataset.contextSignal;
    };
  }, [active, choice]);

  if (!shown) return null;
  return (
    <>
      {snap ? (
        <div className={styles.layer} aria-hidden="true">
          {choice === 1 ? <MarginRule snap={snap} /> : null}
          {choice === 2 ? <Wash snap={snap} /> : null}
          {choice === 4 ? <Viewfinder snap={snap} /> : null}
          {choice === 6 ? <Tag snap={snap} /> : null}
          {choice === 7 ? <ReadingLine snap={snap} /> : null}
          {choice === 8 ? <Tether snap={snap} /> : null}
          {choice === 10 && demand ? <Wash snap={snap} outline /> : null}
        </div>
      ) : null}
      {snap && choice === 5 ? (
        <div className={styles.layerTop} aria-hidden="true">
          <ContextMap snap={snap} />
        </div>
      ) : null}
      <Switcher choice={choice} setChoice={setChoice} />
    </>
  );
}
