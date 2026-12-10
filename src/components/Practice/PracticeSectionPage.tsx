import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import { examSection } from "@site/src/components/sections";
import type { PracticePageProps } from "@site/plugins/practice-pages";
import { ArrowLink, SectionIcon, SectionTabs, plural, styles, totalsLine } from ".";

/**
 * /practice/<section>, from the navbar's Practice menu: every chapter of the
 * section, by part of the book, with how many practice questions it has and
 * a link to its review set. The questions themselves stay in the chapters,
 * at the end of the sections they test.
 */
export default function PracticeSectionPage({ section }: PracticePageProps): React.JSX.Element {
  const { code, name, textbook } = examSection(section.id);
  const { totals } = section;
  return (
    <Layout
      title={`${code} practice questions`}
      description={`Practice questions for ${name} (${code}) on the CPA exam, chapter by chapter.`}
    >
      <main className={styles.page}>
        <SectionTabs current={section.id} />
        <header className={styles.header}>
          <p className={styles.kicker}>
            <SectionIcon id={section.id} size={18} />
            Practice
          </p>
          <h1 className={styles.title}>{name}</h1>
          <p className={styles.lead}>
            {plural(totals.chapters, "chapter")} with {totalsLine(totals, true)}. Each
            question sits at the end of the section it tests, so it is answered right
            after the reading, and each chapter ends with a review set that covers the
            whole chapter.
          </p>
          <ArrowLink to={textbook}>Read the {code} textbook</ArrowLink>
        </header>

        {section.parts.map((part) => (
          <section key={part.label} className={styles.part}>
            <h2 className={styles.partTitle}>{part.label}</h2>
            <ul className={styles.chapters}>
              {part.chapters.map((chapter) => {
                const count = chapter.multipleChoice + chapter.review + chapter.problems + chapter.exercises;
                return (
                  <li key={chapter.url} className={styles.chapter}>
                    <div className={styles.chapterText}>
                      <Link to={chapter.url} className={styles.chapterTitle}>
                        {chapter.title}
                      </Link>
                      <span className={styles.chapterMeta}>
                        {count > 0 ? totalsLine(chapter) : "No practice questions yet"}
                      </span>
                    </div>
                    {chapter.review > 0 ? (
                      <ArrowLink to={`${chapter.url}#review-questions`}>Review set</ArrowLink>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </main>
    </Layout>
  );
}
