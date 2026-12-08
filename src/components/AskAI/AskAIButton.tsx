import React from "react";
import clsx from "clsx";
import { Sparkles } from "lucide-react";
import { ASK_AI_NAME, askAboutQuestion, type QuestionAttachment } from "./store";
import styles from "./buttons.module.css";

/**
 * The "Ask AI" text button on a practice question: in a multiple-choice
 * question's label line, before "Try again", and in an open-ended
 * question's label line. It opens the panel about that question, with
 * suggested questions for a multiple-choice one. Sizes are in em, so it
 * follows the reader's text size.
 */
export default function AskAIButton({
  question,
  className,
  compact = false,
}: {
  question: QuestionAttachment;
  className?: string;
  /** Show the icon alone on narrow phones. */
  compact?: boolean;
}): React.JSX.Element {
  return (
    <button
      type="button"
      className={clsx(styles.questionButton, compact && styles.compact, className)}
      onClick={() => askAboutQuestion(question)}
      title={`${ASK_AI_NAME} about ${question.label}`}
      data-pagefind-ignore="all"
      data-ask-ai-control=""
    >
      <Sparkles aria-hidden />
      <span className={styles.questionButtonText}>{ASK_AI_NAME}</span>
    </button>
  );
}
