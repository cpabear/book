import React, { useEffect, useRef, useState } from "react";
import styles from "./styles.module.css";

// A full-width band of Tabbied's Mixtape pattern (tabbied.com/patterns/mixtape)
// above the footer: square tiles, each a quarter disc, a disc, a dot, or a
// triangle in one of four faint colors, and one in five a hatched quarter
// disc. The tiles are drawn in the browser, so each visit gets a different
// collage, and are drawn again every so often while the band is in view.
// Its colors and spacing are in styles.module.css, which also sets its
// height: ROWS tiles of CELL pixels.

const CELL = 64;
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

// The color numbers in styles.module.css: gray, listed twice so it comes up
// twice as often, then ice cyan, azure, and green.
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
    <div ref={ref} className={styles.band} aria-hidden="true">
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
