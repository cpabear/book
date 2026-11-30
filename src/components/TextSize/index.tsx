import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";
import { ALargeSmall } from "lucide-react";
import styles from "./styles.module.css";

// Reader text size control. The choice is stored in localStorage and applied as
// a data-text-size attribute on <html>; src/css/custom.css turns that into a
// scale factor for chapter text. A script in docusaurus.config.ts applies the
// saved size before the page paints, so keep STORAGE_KEY and the size values
// in sync with it.

export const STORAGE_KEY = "cpabear-text-size";
const CHANGE_EVENT = "cpabear-text-size-change";

type TextSize = "small" | "default" | "large" | "xlarge";

const SIZES: { value: TextSize; label: string; glyph: string }[] = [
  { value: "small", label: "Small", glyph: "0.75rem" },
  { value: "default", label: "Default", glyph: "0.92rem" },
  { value: "large", label: "Large", glyph: "1.1rem" },
  { value: "xlarge", label: "Extra large", glyph: "1.3rem" },
];

function isTextSize(value: unknown): value is TextSize {
  return SIZES.some((size) => size.value === value);
}

function readTextSize(): TextSize {
  const value = document.documentElement.dataset.textSize;
  return isTextSize(value) ? value : "default";
}

function applyTextSize(size: TextSize): void {
  const root = document.documentElement;
  if (size === "default") {
    delete root.dataset.textSize;
  } else {
    root.dataset.textSize = size;
  }
  try {
    if (size === "default") {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, size);
    }
  } catch {
    // Storage can be unavailable (private browsing); the size still applies
    // for this page view.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

function useTextSize(): [TextSize, (size: TextSize) => void] {
  // Render "default" on the server and first client render, then read the
  // real value, so hydration matches.
  const [size, setSize] = useState<TextSize>("default");

  useEffect(() => {
    const sync = () => setSize(readTextSize());
    const syncFromStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const value = event.newValue;
      applyTextSize(isTextSize(value) ? value : "default");
    };
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, []);

  return [size, applyTextSize];
}

function SizeOptions({
  size,
  onChange,
  legendClassName,
}: {
  size: TextSize;
  onChange: (size: TextSize) => void;
  legendClassName?: string;
}): React.JSX.Element {
  const name = useId();
  return (
    <fieldset className={styles.fieldset}>
      <legend className={legendClassName}>Text size</legend>
      <div className={styles.options}>
        {SIZES.map((option) => (
          <label
            key={option.value}
            className={clsx(
              styles.option,
              size === option.value && styles.optionSelected,
            )}
            title={option.label}
          >
            <input
              type="radio"
              className={styles.radio}
              name={name}
              value={option.value}
              checked={size === option.value}
              onChange={() => onChange(option.value)}
            />
            <span aria-hidden="true" style={{ fontSize: option.glyph }}>
              A
            </span>
            <span className={styles.visuallyHidden}>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function TextSizeButton(): React.JSX.Element {
  const [size, setSize] = useTextSize();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) close(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button
        ref={buttonRef}
        type="button"
        className={clsx("clean-btn", styles.toggle)}
        aria-label="Text size"
        title="Text size"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <ALargeSmall size={22} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <div id={panelId} className={styles.panel} hidden={!open}>
        <SizeOptions
          size={size}
          onChange={setSize}
          legendClassName={styles.panelLegend}
        />
      </div>
    </div>
  );
}

/**
 * Navbar item registered as `custom-textSize` in
 * src/theme/NavbarItem/ComponentTypes.tsx. The same button shows in the navbar
 * on every screen size, next to search on phones, so it is one tap away while
 * reading. It is left out of the mobile drawer, where it would sit behind
 * "Back to main menu" on chapter pages.
 */
export default function TextSizeNavbarItem({
  mobile = false,
}: {
  mobile?: boolean;
}): React.JSX.Element | null {
  return mobile ? null : <TextSizeButton />;
}
