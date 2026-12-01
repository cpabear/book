import React, {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import clsx from "clsx";
import { ALargeSmall } from "lucide-react";
import styles from "./styles.module.css";

// Reader text size control: a slider with seven stops from 90% to 150%.
// The choice is stored in localStorage and applied as the --cpab-text-scale
// custom property on <html>, which src/css/custom.css uses to size chapter
// text. A script in docusaurus.config.ts applies the saved size before the
// page paints, so keep STORAGE_KEY, the stops, and the legacy mapping in sync
// with it.

export const STORAGE_KEY = "cpabear-text-size";
const CHANGE_EVENT = "cpabear-text-size-change";
const SCALE_PROPERTY = "--cpab-text-scale";

const STOPS = [0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5];
const DEFAULT_INDEX = 1;

// Values saved by the earlier four-preset control
const LEGACY_VALUES: Record<string, number> = {
  small: 0.9,
  large: 1.1,
  xlarge: 1.3,
};

function stopIndex(value: string | null): number {
  if (!value) return DEFAULT_INDEX;
  const scale = LEGACY_VALUES[value] ?? parseFloat(value);
  const index = STOPS.findIndex((stop) => Math.abs(stop - scale) < 0.001);
  return index === -1 ? DEFAULT_INDEX : index;
}

function readIndex(): number {
  return stopIndex(
    document.documentElement.style.getPropertyValue(SCALE_PROPERTY).trim() ||
      null,
  );
}

function applyIndex(index: number): void {
  const root = document.documentElement;
  const scale = STOPS[index];
  if (index === DEFAULT_INDEX) {
    root.style.removeProperty(SCALE_PROPERTY);
  } else {
    root.style.setProperty(SCALE_PROPERTY, String(scale));
  }
  try {
    if (index === DEFAULT_INDEX) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, String(scale));
    }
  } catch {
    // Storage can be unavailable (private browsing); the size still applies
    // for this page view.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

function useTextSizeIndex(): [number, (index: number) => void] {
  // Render the default on the server and first client render, then read the
  // real value, so hydration matches.
  const [index, setIndex] = useState(DEFAULT_INDEX);

  useEffect(() => {
    const sync = () => setIndex(readIndex());
    const syncFromStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) applyIndex(stopIndex(event.newValue));
    };
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, []);

  return [index, applyIndex];
}

function percent(index: number): string {
  return `${Math.round(STOPS[index] * 100)}%`;
}

function TextSizeButton(): React.JSX.Element {
  const [index, setIndex] = useTextSizeIndex();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);
  const panelId = useId();
  const labelId = useId();

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    // Move focus to the slider so arrow keys work right away
    sliderRef.current?.focus();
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

  const fill = `${(index / (STOPS.length - 1)) * 100}%`;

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
        <div className={styles.panelHeader}>
          <span id={labelId} className={styles.panelLegend}>
            Text size
          </span>
          <span className={styles.value} aria-hidden="true">
            {percent(index)}
          </span>
        </div>

        <div className={styles.sliderRow}>
          <span className={styles.glyphSmall} aria-hidden="true">
            A
          </span>
          <div className={styles.sliderTrack}>
            <input
              ref={sliderRef}
              type="range"
              className={styles.slider}
              min={0}
              max={STOPS.length - 1}
              step={1}
              value={index}
              aria-labelledby={labelId}
              aria-valuetext={percent(index)}
              style={{ "--fill": fill } as CSSProperties}
              onChange={(event) => setIndex(Number(event.target.value))}
            />
            <div className={styles.ticks} aria-hidden="true">
              {STOPS.map((stop, i) => (
                <span
                  key={stop}
                  className={clsx(
                    styles.tick,
                    i === DEFAULT_INDEX && styles.tickDefault,
                  )}
                />
              ))}
            </div>
          </div>
          <span className={styles.glyphLarge} aria-hidden="true">
            A
          </span>
        </div>

        <button
          type="button"
          className={styles.reset}
          disabled={index === DEFAULT_INDEX}
          onClick={() => setIndex(DEFAULT_INDEX)}
        >
          Reset to 100%
        </button>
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
