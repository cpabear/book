import React, { forwardRef, useRef } from "react";
import Link from "@docusaurus/Link";
import { AnimatedBeam } from "@site/src/components/magicui/animated-beam";
import { type Section, SECTIONS, useHomeContent, usePalette } from "./shared";
import styles from "./styles.module.css";

// The six exam sections, each a node with its bear, joined to the book's logo
// by moving beams: the three core sections on the left, the three
// disciplines on the right. After Dataslope's "Everything runs in your
// browser" diagram, where the nodes are languages.

const Node = forwardRef<
  HTMLSpanElement,
  { section: Section; chapters?: number; side: "left" | "right" }
>(({ section, chapters, side }, ref) => {
  const Art = section.bear;
  const text = (
    <span className={styles.beamLabel} data-side={side}>
      <span className={styles.beamCode} style={{ color: `var(--sec-${section.id})` }}>
        {section.code}
      </span>
      {chapters ? <span className={styles.beamCount}>{chapters} chapters</span> : null}
    </span>
  );
  return (
    <Link
      to={`/${section.id}`}
      className={styles.beamNode}
      aria-label={`${section.name} (${section.code})`}
    >
      {side === "left" ? text : null}
      <span ref={ref} className={styles.beamCircle}>
        <Art
          className={styles.beamBear}
          style={{ color: `var(--sec-${section.id})` }}
          title=""
          aria-hidden="true"
        />
      </span>
      {side === "right" ? text : null}
    </Link>
  );
});
Node.displayName = "Node";

export default function SectionsBeam() {
  const { counts } = useHomeContent();
  const palette = usePalette();
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const refs = [
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
    useRef<HTMLSpanElement>(null),
  ];
  const core = SECTIONS.slice(0, 3);
  const disciplines = SECTIONS.slice(3);

  return (
    <div ref={containerRef} className={styles.beamDiagram}>
      <div className={styles.beamColumn} data-side="left">
        <span className={styles.beamGroup}>Core</span>
        {core.map((section, i) => (
          <Node
            key={section.id}
            ref={refs[i]}
            section={section}
            chapters={counts.chapters[section.id]}
            side="left"
          />
        ))}
      </div>

      <div ref={centerRef} className={styles.beamCenter} aria-label="CPA Bear">
        <img src="/img/cpabear-logo-213.svg" alt="" className={styles.logoLight} />
        <img src="/img/cpabear-logo-213-dark.svg" alt="" className={styles.logoDark} />
      </div>

      <div className={styles.beamColumn} data-side="right">
        <span className={styles.beamGroup}>Disciplines</span>
        {disciplines.map((section, i) => (
          <Node
            key={section.id}
            ref={refs[i + 3]}
            section={section}
            chapters={counts.chapters[section.id]}
            side="right"
          />
        ))}
      </div>

      {/* Every beam flows from a section into the logo. The right side's
          are reversed so their light still travels toward the center. */}
      {refs.map((ref, i) => (
        <AnimatedBeam
          key={i}
          containerRef={containerRef}
          fromRef={ref}
          toRef={centerRef}
          reverse={i >= 3}
          gradientStartColor={palette.link}
          gradientStopColor={palette.right}
          pathColor={palette.line}
          pathOpacity={1}
          delay={(i % 3) * 0.3 + (i >= 3 ? 0.15 : 0)}
          duration={4}
        />
      ))}
    </div>
  );
}
