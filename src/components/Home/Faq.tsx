import React from "react";
import Link from "@docusaurus/Link";
import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import { floorTo, useHomeContent } from "./shared";
import styles from "./styles.module.css";

// Questions readers ask before they start, in Base UI's Accordion, as on
// Dataslope's home page.

type Item = { q: string; a: React.ReactNode };

function useItems(): Item[] {
  const { counts } = useHomeContent();
  const questions = floorTo(counts.multipleChoice, 1000).toLocaleString("en-US");
  return [
    {
      q: "Is it really free?",
      a: "Yes. Every chapter and every practice question is free to read, with no paywall and no trial. An account is free too, and it adds Ask AI.",
    },
    {
      q: "Do I need an account?",
      a: "No. You can read the whole book and answer every question without one. A free account, with Google, GitHub, or an email address, lets you use Ask AI.",
    },
    {
      q: "Which exam does the book follow?",
      a: "The 2027 CPA Exam Blueprints, which take effect on January 1, 2027. The blueprint guide sets out what each section covers and what changed for 2027.",
    },
    {
      q: "Which sections does it cover?",
      a: "All six: the three core sections every candidate takes (FAR, AUD, and REG) and the three disciplines, of which you choose one (BAR, ISC, and TCP).",
    },
    {
      q: "What are the practice questions like?",
      a: `There are over ${questions} multiple-choice questions, written the way the AICPA writes exam questions: a short case, four choices, and one best answer. Every choice has its own explanation, so you see why a wrong answer is wrong. Chapters also have open-ended problems and review exercises.`,
    },
    {
      q: "What does Ask AI do?",
      a: "It reads the section or question on your screen and answers questions about it: why a choice is wrong, a hint, a step-by-step solution, or the idea behind a table. It is free with an account, up to 10 questions a day.",
    },
    {
      q: "Are there task-based simulations?",
      a: "Not yet. Simulations are in the works; the preview above shows how they will work.",
    },
    {
      q: "Can I read it on my phone?",
      a: "Yes. The book works on phones and tablets, and the reader settings let you change the text size, switch to dark mode, and hide the multiple-choice questions.",
    },
    {
      q: "Is the book open source?",
      a: (
        <>
          Yes. Its{" "}
          <Link href="https://github.com/cpabear/cpabear">source is on GitHub</Link>. The
          code is under the MIT License and the chapters and questions under CC
          BY-NC 4.0; the <Link to="/license">license page</Link> explains the
          split.
        </>
      ),
    },
  ];
}

export default function Faq() {
  const items = useItems();
  return (
    <div className={styles.faq}>
      <h2 id="faq" className={styles.faqTitle}>
        Frequently asked questions
      </h2>
      <Accordion.Root className={styles.faqList}>
        {items.map((item) => (
          <Accordion.Item key={item.q} className={styles.faqItem}>
            <Accordion.Header className={styles.faqHeader}>
              <Accordion.Trigger className={styles.faqTrigger}>
                {item.q}
                <ChevronDown size={18} className={styles.faqChevron} aria-hidden="true" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className={styles.faqPanel}>
              <p className={styles.faqAnswer}>{item.a}</p>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}
