import React, { useState, type ReactNode } from "react";
import clsx from "clsx";
import Head from "@docusaurus/Head";
import { Highlighter } from "lucide-react";
import styles from "./styles.module.css";

// Renders a sample auditor's report styled like a signed report on firm
// letterhead. Write the report body in MDX as children, using ReportHeading for
// section headings and Changed to mark wording that differs from the
// unmodified report.

type Standard = "aicpa" | "pcaob";

const TITLES: Record<Standard, string> = {
  aicpa: "Independent Auditor's Report",
  pcaob: "Report of Independent Registered Public Accounting Firm",
};

// A serif face for the report body and a script face for the firm signature.
// Loaded only on pages that render a report.
const FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700&display=swap";

interface AuditReportProps {
  /** "aicpa" for a nonissuer (GAAS) report, "pcaob" for an issuer report. */
  standard: Standard;
  /** The addressee line, such as "To the Board of Directors and Shareholders of Bear Co." */
  addressee: ReactNode;
  /** Date of the auditor's report. */
  date: string;
  /** Year the firm began serving as auditor. Issuer reports only. */
  tenureSince?: string;
  /** Name of the audit firm, used on the letterhead and as the signature. */
  firm?: string;
  /** City and state from which the report is issued. */
  city?: string;
  /** Short note on where the wording comes from, shown above the report. */
  source?: string;
  /** Show the control that turns highlighting of changed wording on and off. */
  highlightable?: boolean;
  children: ReactNode;
}

function HoneycombMark(): React.JSX.Element {
  return (
    <svg
      className={styles.firmMark}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16 2.5 27.7 9.25v13.5L16 29.5 4.3 22.75V9.25Z" />
      <path d="M16 9.5 21.6 12.75v6.5L16 22.5l-5.6-3.25v-6.5Z" />
    </svg>
  );
}

export default function AuditReport({
  standard,
  addressee,
  date,
  tenureSince,
  firm = "Honeycomb & Hollow LLP",
  city = "Chicago, Illinois",
  source,
  highlightable = false,
  children,
}: AuditReportProps): React.JSX.Element {
  const [highlight, setHighlight] = useState(true);
  const title = TITLES[standard];

  return (
    <div className={styles.frame}>
      <Head>
        <link rel="stylesheet" href={FONT_STYLESHEET} />
      </Head>

      <div className={styles.toolbar}>
        <span className={styles.toolbarLabel}>
          <span className={styles.sampleTag}>Sample report</span>
          {source && <span className={styles.source}>{source}</span>}
        </span>
        {highlightable && (
          <button
            type="button"
            className={styles.highlightToggle}
            aria-pressed={highlight}
            onClick={() => setHighlight((on) => !on)}
          >
            <Highlighter size={14} aria-hidden="true" />
            Highlight changes
          </button>
        )}
      </div>

      <article
        className={clsx(styles.paper, highlight && styles.highlightOn)}
        aria-label={`Sample report: ${title}`}
      >
        <header className={styles.letterhead}>
          <div className={styles.firmIdentity}>
            <HoneycombMark />
            <div>
              <div className={styles.firmName}>{firm}</div>
              <div className={styles.firmTagline}>
                Certified Public Accountants
              </div>
            </div>
          </div>
          <div className={styles.firmAddress}>{city}</div>
        </header>

        <p className={styles.title}>{title}</p>
        <p className={styles.addressee}>{addressee}</p>

        <div className={styles.body}>{children}</div>

        <footer className={styles.signatureBlock}>
          <p className={styles.signature}>{firm}</p>
          {standard === "pcaob" && tenureSince && (
            <p>We have served as the Company's auditor since {tenureSince}.</p>
          )}
          <p>{city}</p>
          <p>{date}</p>
        </footer>
      </article>
    </div>
  );
}

/** A section heading inside a report, such as "Basis for Opinion". */
export function ReportHeading({
  children,
  sub = false,
}: {
  children: ReactNode;
  /** A lower-level heading, such as the name of a critical audit matter. */
  sub?: boolean;
}): React.JSX.Element {
  return (
    <p className={clsx(styles.heading, sub && styles.subheading)}>
      {children}
    </p>
  );
}

/**
 * Marks wording that differs from the unmodified report. Use it inline inside
 * a sentence, or with `block` around whole paragraphs.
 */
export function Changed({
  children,
  block = false,
}: {
  children: ReactNode;
  block?: boolean;
}): React.JSX.Element {
  if (block) {
    return <div className={styles.changedBlock}>{children}</div>;
  }
  return <mark className={styles.changed}>{children}</mark>;
}
