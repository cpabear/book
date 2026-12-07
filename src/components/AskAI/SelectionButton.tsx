import React, { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { ASK_AI_NAME, askAboutQuote } from "./store";
import { sectionOf } from "./page";
import styles from "./buttons.module.css";

// A small "Ask AI" button that appears by text the reader selects in a
// chapter. It attaches the passage, and the section it sits in, to the next
// message. With a mouse it sits above the selection once the button is
// released; on touch screens it sits below, out of the way of the phone's
// own copy menu.

const CHAPTER = "article .markdown";
const GAP = 8;

type Spot = { left: number; top: number };

export default function SelectionButton(): React.JSX.Element | null {
  const [spot, setSpot] = useState<Spot | null>(null);
  const pointerDown = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    let timer = 0;

    const place = () => {
      const selection = document.getSelection();
      if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
        setSpot(null);
        return;
      }
      const range = selection.getRangeAt(0);
      const chapter = document.querySelector(CHAPTER);
      if (
        !chapter ||
        !chapter.contains(range.startContainer) ||
        !chapter.contains(range.endContainer) ||
        selection.toString().trim().length < 2
      ) {
        setSpot(null);
        return;
      }
      const rects = Array.from(range.getClientRects()).filter(
        (rect) => rect.width > 0,
      );
      if (rects.length === 0) {
        setSpot(null);
        return;
      }
      const touch = window.matchMedia("(pointer: coarse)").matches;
      const width = buttonRef.current?.offsetWidth ?? 80;
      const height = buttonRef.current?.offsetHeight ?? 30;
      const anchor = touch ? rects[rects.length - 1] : rects[0];
      let top = touch ? anchor.bottom + GAP + 16 : anchor.top - height - GAP;
      // Keep it on screen, below the navbar.
      const navbar = document.querySelector(".navbar");
      const minTop = (navbar?.getBoundingClientRect().bottom ?? 0) + GAP;
      if (top < minTop) top = rects[rects.length - 1].bottom + GAP;
      top = Math.min(top, window.innerHeight - height - GAP);
      const left = Math.min(
        Math.max(anchor.left, GAP),
        window.innerWidth - width - GAP,
      );
      setSpot({ left, top });
    };

    const update = (delay = 0) => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      if (pointerDown.current) {
        setSpot(null);
        return;
      }
      timer = window.setTimeout(() => {
        frame = requestAnimationFrame(place);
      }, delay);
    };

    const onSelectionChange = () =>
      // Touch selections change as the handles move: wait for them to rest.
      update(window.matchMedia("(pointer: coarse)").matches ? 350 : 0);
    const onPointerDown = (event: PointerEvent) => {
      if (buttonRef.current?.contains(event.target as Node)) return;
      if (event.pointerType === "mouse") {
        pointerDown.current = true;
        setSpot(null);
      }
    };
    const onPointerUp = () => {
      if (!pointerDown.current) return;
      pointerDown.current = false;
      update();
    };
    const onScroll = () => update();

    document.addEventListener("selectionchange", onSelectionChange);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointerup", onPointerUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      document.removeEventListener("selectionchange", onSelectionChange);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const onClick = () => {
    const selection = document.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    const range = selection.getRangeAt(0);
    askAboutQuote(selection.toString(), sectionOf(range.startContainer));
    selection.removeAllRanges();
    setSpot(null);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className={styles.selectionButton}
      data-ask-ai-control=""
      style={
        spot
          ? { left: spot.left, top: spot.top }
          : { left: -9999, top: -9999, visibility: "hidden" }
      }
      aria-hidden={spot ? undefined : true}
      tabIndex={spot ? 0 : -1}
      // Keep the selection while the button is pressed.
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
    >
      <Sparkles aria-hidden />
      {ASK_AI_NAME}
    </button>
  );
}
