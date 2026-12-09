import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "@docusaurus/router";
import styles from "./styles.module.css";

// A full-width band of Tabbied's Mixtape pattern (tabbied.com/patterns/mixtape)
// above the footer: square tiles, each a quarter disc, a disc, a dot, or a
// triangle in one of four quiet neutrals, and one in five a hatched quarter
// disc. The tiles are drawn in the browser, so each visit gets a different
// collage. They are drawn again on every page change (the footer stays
// mounted as the reader moves between chapters) and every so often while
// the band is in view.
// Its colors and spacing are in styles.module.css. Its height, ROWS tiles of
// CELL pixels, goes to the stylesheet as --mixtape-rows and --mixtape-cell.

const CELL = 96;
const ROWS = 3;
const REDRAW_MS = 18000;

const QUARTERS = [
  "circle(100% at 0 0)",
  "circle(100% at 100% 0)",
  "circle(100% at 100% 100%)",
  "circle(100% at 0 100%)",
];

const SHAPES = [
  ...QUARTERS,
  "circle(50% at 50% 50%)",
  "circle(25% at 50% 50%)",
  "polygon(0 0, 0 100%, 100% 100%)",
  "polygon(100% 0, 0 0, 100% 100%)",
  "polygon(100% 0, 0 0, 0 100%)",
  "polygon(100% 100%, 100% 0, 0 100%)",
];

// The color numbers in styles.module.css: the mid gray, listed twice so it
// comes up twice as often, then the pale gray, slate, and stone.
const COLORS = [1, 1, 2, 3, 4];

type Tile = { color: number; shape: string; hatch: 45 | 135 | null };

function pick<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

function randomTile(): Tile {
  if (Math.random() < 0.2) {
    return { color: 1, shape: pick(QUARTERS), hatch: pick([45, 135] as const) };
  }
  return { color: pick(COLORS), shape: pick(SHAPES), hatch: null };
}

export default function MixtapeBand(): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const [tiles, setTiles] = useState<Tile[]>([]);
  const { pathname } = useLocation();

  // A new page gets a new collage. The first draw happens in the effect
  // below, so skip the first render. Under reduced motion the tiles swap
  // without a transition (styles.module.css).
  const shown = useRef(pathname);
  useEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    setTiles((previous) => previous.map(randomTile));
  }, [pathname]);

  useEffect(() => {
    const band = ref.current;
    if (!band) return;

    // Tiles run down each column, then across, so a wider window only adds
    // columns at the right and the ones already drawn stay put.
    let count = 0;
    const fill = () => {
      const needed = Math.ceil(band.clientWidth / CELL) * ROWS;
      if (needed <= count) return;
      const added = Array.from({ length: needed - count }, randomTile);
      count = needed;
      setTiles((previous) => [...previous, ...added]);
    };
    fill();
    const resize = new ResizeObserver(fill);
    resize.observe(band);

    let visible = false;
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    view.observe(band);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = still
      ? 0
      : window.setInterval(() => {
          if (visible) setTiles((previous) => previous.map(randomTile));
        }, REDRAW_MS);

    return () => {
      resize.disconnect();
      view.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={styles.band}
      style={
        {
          "--mixtape-cell": `${CELL}px`,
          "--mixtape-rows": ROWS,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div className={styles.tiles}>
        {tiles.map((tile, index) => (
          <span
            key={index}
            className={styles.tile}
            data-color={tile.color}
            data-hatch={tile.hatch ?? undefined}
            style={{ clipPath: tile.shape }}
          />
        ))}
      </div>
    </div>
  );
}
