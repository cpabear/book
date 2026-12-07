import React, {
  Children,
  isValidElement,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { Check, RotateCcw, ScrollText, X } from "lucide-react";
import styles from "./styles.module.css";

/**
 * In-chapter multiple-choice question. It sits open in the text column, with
 * no card around it: a rule and a "Practice question" label above it, the
 * stem and choices in the chapter's serif, and a quiet radio dot beside each
 * choice. Picking a choice locks the question, marks the picked and right
 * choices, shows every choice's explanation, a one-line verdict, and the
 * overall explanation, and puts "Try again" on the label line. The behavior
 * started as a copy of Dataslope's `MultipleChoiceQuestion`
 * (github.com/dataslope/dataslope, app/_components/multipleChoice, MIT).
 *
 * The question is written as ordinary MDX children, and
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
 *  color and mark through `data-verdict` in the stylesheet. */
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
   *  AGENTS.md). It becomes the question's anchor and shows on its label
   *  line. */
  id?: string;
  /** The label above the question. Defaults to "Practice question". */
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

/** Elements that can sit inside a sentence. A choice made of anything else
 *  (a table or a journal entry) is not repeated in the verdict line. */
const INLINE = new Set(["strong", "em", "code", "span", "sub", "sup", "del", "br"]);

function isInline(node: ReactNode): boolean {
  if (typeof node === "string" || typeof node === "number") return true;
  if (!isValidElement<{ href?: string; children?: ReactNode }>(node)) {
    return false;
  }
  // Links render through a component; anything else of that kind may be a
  // block (a code block, say).
  if (typeof node.type !== "string") return Boolean(node.props.href);
  return (
    INLINE.has(node.type) &&
    Children.toArray(node.props.children).every(isInline)
  );
}

/** A one-line choice's text, to repeat in the verdict ("The answer is
 *  \$10,000."), or null when the choice is more than a line of text. */
function inlineLabel(label: ReactNode[]): ReactNode | null {
  if (label.length !== 1) return null;
  const [only] = label;
  if (typeof only === "string") return only;
  if (
    isValidElement<{ children?: ReactNode }>(only) &&
    only.type === "p" &&
    Children.toArray(only.props.children).every(isInline)
  ) {
    return only.props.children;
  }
  return null;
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
  badge = "Practice question",
}: MultipleChoiceProps): React.JSX.Element {
  const stem = partsOf(children, "stem")[0]?.props.children;
  const options = readOptions(children);
  const explanation = partsOf(children, "explanation")[0]?.props.children;
  const answer = options.find((option) => option.correct);
  const answerText = answer ? inlineLabel(answer.label) : null;

  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const groupName = useId();
  const questionRef = useRef<HTMLElement>(null);

  const select = (index: number) => {
    // Picking a choice locks the question and reveals feedback; no Submit
    // step.
    if (submitted) return;
    setSelected(index);
    setSubmitted(true);
  };

  const retry = () => {
    // Reset; the explanations hide again so the next attempt is not cued.
    setSelected(null);
    setSubmitted(false);
    // The question shrinks when the explanations close. If its top is now
    // above the window, bring it back into view.
    requestAnimationFrame(() => {
      const question = questionRef.current;
      if (question && question.getBoundingClientRect().top < 0) {
        question.scrollIntoView({ block: "start", behavior: "smooth" });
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
    <div id={id} className={styles.question} data-pagefind-ignore="all">
      <section
        ref={questionRef}
        className={styles.inner}
        aria-label="Practice question"
      >
        {/* Once the reader answers, "Try again" appears at the right of the
            label line, so it can be reached without scrolling past the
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
            <button type="button" className={styles.retryBtn} onClick={retry}>
              <RotateCcw aria-hidden />
              Try again
            </button>
          ) : null}
        </header>

        {stem ? <div className={styles.stem}>{stem}</div> : null}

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
              // <div> rather than <label> for valid block-level HTML; the
              // div handles clicks, and stopPropagation on the input
              // prevents a double toggle.
              <div
                key={index}
                className={styles.choice}
                data-locked={submitted ? "true" : "false"}
                data-verdict={verdict}
                onClick={() => !submitted && select(index)}
              >
                {verdict === "neutral" ? (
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
                ) : (
                  <span
                    className={styles.choiceMark}
                    role="img"
                    aria-label={
                      verdict === "wrong-selected"
                        ? "Your choice, incorrect"
                        : verdict === "correct-selected"
                          ? "Your choice, correct"
                          : "Correct choice"
                    }
                  >
                    {verdict === "wrong-selected" ? (
                      <X strokeWidth={3.5} aria-hidden />
                    ) : (
                      <Check strokeWidth={3.5} aria-hidden />
                    )}
                  </span>
                )}
                <div className={styles.choiceContent}>
                  <div id={labelId} className={styles.choiceLabel}>
                    {option.label}
                  </div>
                  {submitted && option.note ? (
                    <div className={styles.choiceNote}>{option.note}</div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        {/* role="status" announces the verdict to screen readers. */}
        {result ? (
          <div className={styles.verdict} data-state={result} role="status">
            {result === "pass" ? (
              <Check strokeWidth={3} aria-hidden />
            ) : (
              <X strokeWidth={3} aria-hidden />
            )}
            <span>
              {result === "pass" ? (
                "Correct."
              ) : answerText !== null ? (
                <>Not quite. The answer is {answerText}.</>
              ) : (
                "Not quite. The answer is the choice with the check mark."
              )}
            </span>
          </div>
        ) : null}

        {submitted && explanation ? (
          <div className={styles.overall}>{explanation}</div>
        ) : null}
      </section>
    </div>
  );
}
