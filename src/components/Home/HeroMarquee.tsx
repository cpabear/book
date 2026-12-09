import React, { useEffect, useRef, type ReactNode } from "react";
import type { SectionId, Bear } from "./shared";
import Bicycle from "@site/brand/bears/bear-220-bicycle.svg";
import Camera from "@site/brand/bears/bear-201-camera.svg";
import Coffee from "@site/brand/bears/bear-234-coffee.svg";
import Biplane from "@site/brand/bears/bear-212-biplane.svg";
import Lantern from "@site/brand/bears/bear-203-lantern.svg";
import HighFive from "@site/brand/bears/bear-071-high-five.svg";
import Balloons from "@site/brand/bears/bear-211-balloons.svg";
import Fishing from "@site/brand/bears/bear-093-fishing.svg";
import Painting from "@site/brand/bears/bear-198-painting.svg";
import WateringCan from "@site/brand/bears/bear-179-watering-can.svg";
import Knitting from "@site/brand/bears/bear-200-knitting.svg";
import Cake from "@site/brand/bears/bear-232-birthday-cake.svg";
import JumpingForJoy from "@site/brand/bears/bear-149-jumping-for-joy.svg";
import Dancing from "@site/brand/bears/bear-156-dancing.svg";
import ShootingStar from "@site/brand/bears/bear-215-shooting-star.svg";
import Reading from "@site/brand/bears/bear-245-sitting-cross-legged.svg";
import styles from "./styles.module.css";

// The hero's two scrolling rows, after Dataslope's: "Learn" and the book's
// topics, each after a bear in its exam section's color, and the other way,
// in a pale gray, what the book is, with a bear between the words.

const TOPICS: { name: string; section: SectionId; bear: Bear }[] = [
  { name: "Leases", section: "far", bear: Bicycle },
  { name: "Audit reports", section: "aud", bear: Camera },
  { name: "Individual tax", section: "reg", bear: Coffee },
  { name: "Variances", section: "bar", bear: Biplane },
  { name: "SOC reports", section: "isc", bear: Lantern },
  { name: "Partnerships", section: "tcp", bear: HighFive },
  { name: "Revenue", section: "far", bear: Balloons },
  { name: "Sampling", section: "aud", bear: Fishing },
  { name: "Contracts", section: "reg", bear: Painting },
  { name: "Government funds", section: "bar", bear: WateringCan },
  { name: "SQL", section: "isc", bear: Knitting },
  { name: "Gift tax", section: "tcp", bear: Cake },
];

const TAGLINE: { words: string; bear: Bear; section: SectionId }[] = [
  { words: "Free", bear: JumpingForJoy, section: "far" },
  { words: "Plain English", bear: Reading, section: "aud" },
  { words: "All six sections", bear: Dancing, section: "bar" },
  { words: "2027 Blueprints", bear: ShootingStar, section: "tcp" },
];

/**
 * A row scrolled by a requestAnimationFrame loop that writes translateX, as
 * Dataslope's is, rather than a CSS animation: it advances by the time that
 * passed, wraps at one copy's width, stops while off screen, and stays still
 * for readers who ask for less motion.
 */
function JsMarquee({
  children,
  secondsPerLoop,
  reverse = false,
  className,
}: {
  children: ReactNode;
  secondsPerLoop: number;
  reverse?: boolean;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const segmentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const segment = segmentRef.current;
    if (!track || !segment) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = 0;
    let offset = 0;
    let running = false;
    // Read again at every wrap, which follows the font loading in.
    let segmentWidth = segment.offsetWidth || 1;

    const step = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      offset += (segmentWidth / (secondsPerLoop * 1000)) * dt;
      if (offset >= segmentWidth) {
        segmentWidth = segment.offsetWidth || 1;
        offset %= segmentWidth;
      }
      track.style.transform = `translateX(${reverse ? offset - segmentWidth : -offset}px)`;
      raf = requestAnimationFrame(step);
    };
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(
      (entries) => (entries.some((e) => e.isIntersecting) ? start() : stop()),
      { rootMargin: "64px" },
    );
    io.observe(track);
    return () => {
      io.disconnect();
      stop();
    };
  }, [secondsPerLoop, reverse]);

  // Two copies make the loop seamless. The reverse row starts one copy to
  // the left, so its trailing edge never shows.
  return (
    <div className={`${styles.marqueeRow} ${className ?? ""}`}>
      <div ref={trackRef} className={styles.marqueeTrack}>
        <span ref={segmentRef} className={styles.marqueeSegment}>
          {children}
        </span>
        <span className={styles.marqueeSegment} aria-hidden="true">
          {children}
        </span>
      </div>
    </div>
  );
}

export default function HeroMarquee() {
  return (
    <div className={styles.marquee}>
      <JsMarquee secondsPerLoop={48}>
        <span className={styles.roster}>
          <span>Learn</span>
          {TOPICS.map(({ name, section, bear: Art }) => (
            <span key={name} className={styles.rosterItem}>
              <Art
                className={styles.rosterBear}
                style={{ color: `var(--sec-${section})` }}
                title=""
                aria-hidden="true"
              />
              <span>{name}</span>
            </span>
          ))}
        </span>
      </JsMarquee>
      <JsMarquee secondsPerLoop={30} reverse className={styles.marqueeQuiet}>
        <span className={styles.tagline}>
          {TAGLINE.map(({ words, bear: Art, section }) => (
            <React.Fragment key={words}>
              {words}
              <Art
                className={styles.taglineBear}
                style={{ color: `var(--sec-${section})` }}
                title=""
                aria-hidden="true"
              />
            </React.Fragment>
          ))}
        </span>
      </JsMarquee>
      <div className={styles.marqueeFadeLeft} aria-hidden="true" />
      <div className={styles.marqueeFadeRight} aria-hidden="true" />
    </div>
  );
}
