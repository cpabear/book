import type { ComponentType, CSSProperties, SVGProps } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import { useLatestVersion } from "@docusaurus/plugin-content-docs/client";
import { ArrowRight } from "lucide-react";
import PatternBand from "@site/src/components/PatternBand";
import PencilRide from "@site/brand/bears/bear-107-pencil-ride.svg";
import HoneyPot from "@site/brand/bears/bear-229-honey-pot.svg";
import Binoculars from "@site/brand/bears/bear-202-binoculars.svg";
import Conductor from "@site/brand/bears/bear-196-conductor.svg";
import Rocket from "@site/brand/bears/bear-207-rocket.svg";
import Peeking from "@site/brand/bears/bear-240-peeking.svg";
import Acorn from "@site/brand/bears/bear-182-acorn.svg";
import Juggling from "@site/brand/bears/bear-162-juggling.svg";
import PaperAirplane from "@site/brand/bears/bear-039-paper-airplane.svg";
import Lantern from "@site/brand/bears/bear-203-lantern.svg";
import HighFive from "@site/brand/bears/bear-071-high-five.svg";
import styles from "./index.module.css";

// The home page: a short introduction, the six exam sections, and a few
// lines on what else the book has, on the page background, with bands of
// geometric tiles (src/components/PatternBand) between the parts. The bears
// come from brand/bears, drawn in currentColor.

type Bear = ComponentType<SVGProps<SVGSVGElement> & { title?: string }>;

interface Section {
  id: "far" | "aud" | "reg" | "bar" | "isc" | "tcp";
  code: string;
  name: string;
  description: string;
  bear: Bear;
}

const CORE: Section[] = [
  {
    id: "far",
    code: "FAR",
    name: "Financial Accounting and Reporting",
    description:
      "U.S. GAAP for businesses, not-for-profits, and governments, from the conceptual framework to leases and income taxes.",
    bear: HoneyPot,
  },
  {
    id: "aud",
    code: "AUD",
    name: "Auditing and Attestation",
    description:
      "Ethics, risk assessment, evidence, and the reports an auditor signs at the end of an engagement.",
    bear: Binoculars,
  },
  {
    id: "reg",
    code: "REG",
    name: "Taxation and Regulation",
    description:
      "Federal taxation of individuals and entities, business law, and the rules for tax practice.",
    bear: Conductor,
  },
];

const DISCIPLINES: Section[] = [
  {
    id: "bar",
    code: "BAR",
    name: "Business Analysis and Reporting",
    description:
      "Financial analysis, planning and forecasting, technical accounting, and state and local governments.",
    bear: Rocket,
  },
  {
    id: "isc",
    code: "ISC",
    name: "Information Systems and Controls",
    description:
      "Information systems, data management, security and privacy, and SOC engagements.",
    bear: Peeking,
  },
  {
    id: "tcp",
    code: "TCP",
    name: "Tax Compliance and Planning",
    description:
      "Tax compliance and planning for individuals and entities, and property transactions.",
    bear: Acorn,
  },
];

/** Counts the chapters in each section's sidebar, leaving out the section's intro page. */
function useChapterCounts(): Record<string, number> {
  const { docs } = useLatestVersion(undefined);
  const counts: Record<string, number> = {};
  for (const doc of docs) {
    if (!doc.sidebar || doc.id.endsWith("/index")) continue;
    const section = doc.sidebar.replace(/Sidebar$/, "");
    counts[section] = (counts[section] ?? 0) + 1;
  }
  return counts;
}

function SectionRow({ section, chapters }: { section: Section; chapters?: number }) {
  const Art = section.bear;
  return (
    <li>
      <Link
        to={`/${section.id}`}
        className={styles.row}
        style={{ "--sec": `var(--sec-${section.id})` } as CSSProperties}
      >
        <Art className={styles.rowBear} title="" aria-hidden="true" />
        <span className={styles.rowText}>
          <span className={styles.rowCode}>{section.code}</span>
          <span className={styles.rowName}>{section.name}</span>
          <span className={styles.rowDesc}>{section.description}</span>
          {chapters ? <span className={styles.rowCount}>{chapters} chapters</span> : null}
        </span>
      </Link>
    </li>
  );
}

function Group({
  title,
  note,
  sections,
  counts,
}: {
  title: string;
  note: string;
  sections: Section[];
  counts: Record<string, number>;
}) {
  return (
    <div>
      <h3 className={styles.groupTitle}>
        {title} <span className={styles.groupNote}>{note}</span>
      </h3>
      <ul className={styles.rows}>
        {sections.map((s) => (
          <SectionRow key={s.id} section={s} chapters={counts[s.id]} />
        ))}
      </ul>
    </div>
  );
}

function Extra({
  bear: Art,
  title,
  children,
}: {
  bear: Bear;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className={styles.extra}>
      <Art className={styles.extraBear} title="" aria-hidden="true" />
      <h3 className={styles.extraTitle}>{title}</h3>
      <p className={styles.extraText}>{children}</p>
    </li>
  );
}

export default function Home(): React.JSX.Element {
  const counts = useChapterCounts();

  return (
    <Layout
      title="Free CPA Exam Textbook"
      description="A free, open-source textbook for all six sections of the CPA Exam, written in plain English and kept current with the 2027 CPA Exam Blueprints."
    >
      <div className={clsx("landing", styles.page)}>
        <PatternBand pattern="rings" palette="dusk" cell={48} rows={1} />

        <header className={clsx(styles.container, styles.hero)}>
          <div>
            <h1 className={styles.title}>A free textbook for the CPA exam</h1>
            <p className={styles.lede}>
              Chapters for all six exam sections, in plain English, following the
              2027 CPA Exam Blueprints.
            </p>
          </div>
          <PencilRide className={styles.heroBear} title="" aria-hidden="true" />
        </header>

        <PatternBand pattern="arcs" palette="glacier" cell={64} rows={2} />

        <section
          id="sections"
          className={clsx(styles.container, styles.sections)}
          aria-labelledby="sections-title"
        >
          <h2 id="sections-title" className={styles.heading}>
            The six exam sections
          </h2>
          <p className={styles.headingNote}>
            Every candidate takes the three core sections and one discipline.
          </p>
          <div className={styles.groups}>
            <Group title="Core" note="Take all three" sections={CORE} counts={counts} />
            <Group
              title="Disciplines"
              note="Choose one"
              sections={DISCIPLINES}
              counts={counts}
            />
          </div>
        </section>

        <PatternBand pattern="bauhaus" palette="meadow" cell={64} rows={2} />

        <section
          className={clsx(styles.container, styles.more)}
          aria-labelledby="extras-title"
        >
          <h2 id="extras-title" className={styles.heading}>
            Also in the book
          </h2>
          <ul className={styles.extras}>
            <Extra bear={Juggling} title="Practice questions">
              About 6,000 multiple-choice questions in the style of the exam,
              with an explanation for every choice.
            </Extra>
            <Extra bear={PaperAirplane} title="Ask AI">
              Ask about the chapter or the question on your screen. Free with an
              account, for up to 10 questions a day.
            </Extra>
            <Extra bear={Lantern} title="The 2027 blueprints">
              What the 2027 CPA Exam Blueprints test, section by section.{" "}
              <Link to="/blueprint/2027" className={styles.link}>
                Read the guide
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Extra>
            <Extra bear={HighFive} title="Open source">
              Found an error? Open an issue or send a pull request.{" "}
              <a
                href="https://github.com/cpabear/cpabear"
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </Extra>
          </ul>
        </section>
      </div>
    </Layout>
  );
}
