import React, {
  Children,
  isValidElement,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  Check,
  RotateCcw,
  ScrollText,
  X,
} from "lucide-react";
import styles from "./styles.module.css";

/**
 * In-chapter multiple-choice question, copied from Dataslope's
 * `MultipleChoiceQuestion` (github.com/dataslope/dataslope,
 * app/_components/multipleChoice, MIT): the same card, badge, verdict colors,
 * banner, explanations, and "Try again" behavior. Picking a choice locks the
 * card and reveals every choice's explanation and the overall explanation.
 *
 * Dataslope parses a Markdown string in the browser. Here the question is
 * written as ordinary MDX children in the same syntax, and
 * plugins/remark-multiple-choice.ts splits it at build time into the parts
 * this component reads: one stem, the options (each with its note), and the
 * overall explanation, as `div`s marked with `data-mcq`. The text goes
 * through the book's own pipeline, so dollar amounts, math, tables, links,
 * and `journal` fences work as they do in the rest of the chapter. See
 * "Practice Questions" in AGENTS.md for the syntax.
 */

type PartProps = {
  "data-mcq"?: string;
  "data-correct"?: string;
  children?: ReactNode;
};

type Part = ReactElement<PartProps>;

/** Choice verdict after the reader picks an answer. Drives each choice's
 *  color and glyph through `data-verdict` in the stylesheet. */
type Verdict =
  | "correct-selected"
  | "correct-missed"
  | "wrong-selected"
  | "neutral";

interface Option {
  label: ReactNode[];
  note: ReactNode;
  correct: boolean;
}

export interface MultipleChoiceProps {
  children?: ReactNode;
  /** The question's fixed ID, such as "q-4k7p2x" (see "Question IDs" in
   *  AGENTS.md). It becomes the card's anchor and shows in its header. */
  id?: string;
  /** Label shown in the top-left badge. Defaults to "Question". */
  badge?: string;
}

function isPart(child: ReactNode, kind: string): child is Part {
  return isValidElement<PartProps>(child) && child.props["data-mcq"] === kind;
}

function partsOf(children: ReactNode, kind: string): Part[] {
  return Children.toArray(children).filter((child): child is Part =>
    isPart(child, kind),
  );
}

function readOptions(children: ReactNode): Option[] {
  return partsOf(children, "option").map((option) => {
    const content = Children.toArray(option.props.children);
    const note = content.find((child) => isPart(child, "note")) as
      | Part
      | undefined;
    return {
      label: content.filter((child) => !isPart(child, "note")),
      note: note?.props.children ?? null,
      correct: option.props["data-correct"] === "true",
    };
  });
}

function computeVerdict(
  option: Option,
  selected: boolean,
  submitted: boolean,
): Verdict {
  if (!submitted) return "neutral";
  if (option.correct && selected) return "correct-selected";
  if (option.correct && !selected) return "correct-missed";
  if (!option.correct && selected) return "wrong-selected";
  return "neutral";
}

export default function MultipleChoice({
  children,
  id,
  badge = "Question",
}: MultipleChoiceProps): React.JSX.Element {
  const stem = partsOf(children, "stem")[0]?.props.children;
  const options = readOptions(children);
  const explanation = partsOf(children, "explanation")[0]?.props.children;

  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const groupName = useId();
  const cardRef = useRef<HTMLElement>(null);

  const select = (index: number) => {
    // Picking a choice locks the card and reveals feedback; no Submit step.
    if (submitted) return;
    setSelected(index);
    setSubmitted(true);
  };

  const retry = () => {
    // Reset; the explanations hide again so the next attempt is not cued.
    setSelected(null);
    setSubmitted(false);
    // The card shrinks when the explanations close. If its top is now above
    // the window (the reader clicked the button at the bottom), bring the
    // question back into view.
    requestAnimationFrame(() => {
      const card = cardRef.current;
      if (card && card.getBoundingClientRect().top < 0) {
        card.scrollIntoView({ block: "start", behavior: "smooth" });
      }
    });
  };

  const result: "pass" | "fail" | null = submitted
    ? selected !== null && options[selected]?.correct
      ? "pass"
      : "fail"
    : null;

  return (
    // Practice questions stay out of the search index, so a search lands on
    // the chapter text that teaches the idea.
    <div id={id} className={styles.cardShell} data-pagefind-ignore="all">
      <section
        ref={cardRef}
        className={styles.card}
        aria-label="Multiple choice question"
      >
        {/* Once the reader answers, "Try again" also appears here, at the
            top right, so it can be reached without scrolling past the
            explanations. */}
        <header className={styles.header}>
          <span className={styles.badge}>
            <ScrollText aria-hidden />
            {badge}
          </span>
          {id ? (
            <a
              className={styles.idLink}
              href={`#${id}`}
              title="Link to this question"
            >
              {id}
            </a>
          ) : null}
          {submitted ? (
            <button
              type="button"
              className={styles.headerRetryBtn}
              onClick={retry}
            >
              <RotateCcw aria-hidden />
              Try again
            </button>
          ) : null}
        </header>

        {stem ? (
          <div className={styles.body}>
            <div className={styles.bodyMd}>{stem}</div>
          </div>
        ) : null}

        {/* <div>s rather than <li>s so block-level content (a table or a
            journal entry) in a choice label is valid HTML. */}
        <div
          className={styles.choiceList}
          role="radiogroup"
          aria-label="Answer choices"
        >
          {options.map((option, index) => {
            const isSelected = selected === index;
            const verdict = computeVerdict(option, isSelected, submitted);
            const labelId = `${groupName}-${index}`;
            return (
              <div key={index} className={styles.choiceItem}>
                {/* <div> rather than <label> for valid block-level HTML; the
                    outer div handles clicks, and stopPropagation on the input
                    prevents a double toggle. */}
                <div
                  className={styles.choice}
                  data-locked={submitted ? "true" : "false"}
                  data-verdict={verdict}
                  onClick={() => !submitted && select(index)}
                >
                  <input
                    className={styles.choiceInput}
                    type="radio"
                    name={groupName}
                    value={index}
                    checked={isSelected}
                    disabled={submitted}
                    aria-labelledby={labelId}
                    onChange={() => select(index)}
                    onClick={(event) => event.stopPropagation()}
                  />
                  <div className={styles.choiceContent}>
                    <div id={labelId} className={styles.choiceLabel}>
                      {option.label}
                    </div>
                    {submitted && option.note ? (
                      <div className={styles.choiceExplanation}>
                        {option.note}
                      </div>
                    ) : null}
                  </div>
                  {submitted && verdict !== "neutral" ? (
                    <span
                      className={styles.choiceMark}
                      aria-label={
                        verdict === "wrong-selected"
                          ? "Incorrect choice"
                          : "Correct choice"
                      }
                    >
                      {verdict === "wrong-selected" ? (
                        <X strokeWidth={3} aria-hidden />
                      ) : (
                        <Check strokeWidth={3} aria-hidden />
                      )}
                    </span>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        {/* Feedback before the "Try again" button. role="status" announces
            the verdict to screen readers. */}
        {result ? (
          <div className={styles.banner} data-state={result} role="status">
            <span className={styles.bannerIcon}>
              {result === "pass" ? (
                <Check strokeWidth={3} aria-hidden />
              ) : (
                <X strokeWidth={3} aria-hidden />
              )}
            </span>
            <span>
              {result === "pass" ? "Correct!" : "Not quite, try again"}
            </span>
          </div>
        ) : null}

        {submitted && explanation ? (
          <div className={styles.overall}>
            <div className={styles.overallLabel}>Explanation</div>
            <div className={styles.overallBody}>{explanation}</div>
          </div>
        ) : null}

        {submitted ? (
          <div className={styles.actionBar}>
            <button type="button" className={styles.retryBtn} onClick={retry}>
              <RotateCcw aria-hidden />
              Try again
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
