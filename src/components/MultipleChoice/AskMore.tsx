import React, { useEffect, useState } from "react";
import { ArrowRight, Check, MessageCircleQuestion, Sparkles } from "lucide-react";
import { isCalculation } from "@site/src/components/AskAI/page";
import { presetsFor, FIRST_PRESETS } from "@site/src/components/AskAI/presets";
import {
  ASK_AI_NAME,
  askAboutQuestion,
  askPreset,
  getAskState,
  useAskAI,
  usedKey,
  type QuestionAttachment,
} from "@site/src/components/AskAI/store";
import styles from "./styles.module.css";

/**
 * A trial of more ways into Ask AI from a multiple-choice question, besides
 * the button at the right of its label line, which stays. Once the reader
 * answers, the question offers Ask AI where they are reading:
 *
 * - "retry": an Ask AI button beside Try again, under the reader's answer.
 * - "end": an Ask AI button, filled in the link accent, after the overall
 *   explanation.
 * - "presets": the question's suggested questions after the overall
 *   explanation, each a click away from its answer.
 * - "presets-answer": the suggested questions under the reader's answer,
 *   above Try again.
 * - "retry-presets": Ask AI beside Try again, and the suggested questions
 *   after the overall explanation (the default).
 * - "header": neither, as before the trial.
 *
 * `?mcq-ask=<variant>` in the address picks one and keeps it for the tab
 * (sessionStorage), so the trial can be compared on a preview. Remove the
 * others once one is chosen.
 */
export type AskVariant =
  | "header"
  | "retry"
  | "end"
  | "presets"
  | "presets-answer"
  | "retry-presets";

const VARIANTS: AskVariant[] = [
  "header",
  "retry",
  "end",
  "presets",
  "presets-answer",
  "retry-presets",
];
const DEFAULT_VARIANT: AskVariant = "retry-presets";
const STORAGE_KEY = "cpabear-mcq-ask";

function readVariant(): AskVariant {
  try {
    const param = new URLSearchParams(window.location.search).get("mcq-ask");
    if (param && (VARIANTS as string[]).includes(param)) {
      window.sessionStorage.setItem(STORAGE_KEY, param);
      return param as AskVariant;
    }
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored && (VARIANTS as string[]).includes(stored)) return stored as AskVariant;
  } catch {
    // Storage blocked: the default.
  }
  return DEFAULT_VARIANT;
}

/** The trial's variant. The server renders the default; the address can
 *  change it once the page is running. */
export function useAskVariant(): AskVariant {
  const [variant, setVariant] = useState<AskVariant>(DEFAULT_VARIANT);
  useEffect(() => setVariant(readVariant()), []);
  return variant;
}

export const showsRetryButton = (variant: AskVariant) =>
  variant === "retry" || variant === "retry-presets";
export const showsEndButton = (variant: AskVariant) => variant === "end";
export const showsEndPresets = (variant: AskVariant) =>
  variant === "presets" || variant === "retry-presets";
export const showsAnswerPresets = (variant: AskVariant) =>
  variant === "presets-answer";

/** An Ask AI button inside the question: beside Try again, or after the
 *  overall explanation. */
export function AskAIInline({
  question,
  filled = false,
}: {
  question: QuestionAttachment;
  /** In the link accent, as a pill, rather than a text button. */
  filled?: boolean;
}): React.JSX.Element {
  return (
    <button
      type="button"
      className={filled ? styles.askFilled : styles.askInline}
      onClick={(event) => {
        event.stopPropagation();
        askAboutQuestion(question);
      }}
      data-ask-ai-control=""
    >
      <Sparkles aria-hidden />
      {filled ? `${ASK_AI_NAME} about this question` : ASK_AI_NAME}
    </button>
  );
}

/** Opens Ask AI about the question and asks one of its suggested
 *  questions. A reader who is not signed in sees the panel's sign-in. */
function askFromQuestion(question: QuestionAttachment, presetId: string): void {
  askAboutQuestion(question);
  const state = getAskState();
  if (state.status?.available && !state.status.user) return;
  if (state.question) askPreset(presetId, state.question);
}

/** The question's suggested questions, as text buttons in the link color,
 *  with the ones already asked in this chat checked. */
export function InlinePresets({
  question,
  place,
}: {
  question: QuestionAttachment;
  /** After the overall explanation, with a label and a way to ask anything
   *  else; or under the reader's answer, the list alone. */
  place: "end" | "answer";
}): React.JSX.Element {
  const { used, busy } = useAskAI();
  // Whether the choices are amounts decides the third question; the page
  // has the choices once it is running.
  const [calculation, setCalculation] = useState(false);
  useEffect(() => setCalculation(isCalculation(question.id)), [question.id]);
  const presets = presetsFor({ question: question.id, calculation }).slice(0, FIRST_PRESETS);
  const attached = { ...question, calculation };
  return (
    <div
      className={place === "end" ? styles.askPresets : styles.askPresetsAnswer}
      data-ask-ai-control=""
    >
      {place === "end" ? (
        <div className={styles.askPresetsLabel}>
          <Sparkles aria-hidden />
          {ASK_AI_NAME} about {question.label}
        </div>
      ) : null}
      <ul className={styles.askPresetList} aria-label={`${ASK_AI_NAME} about ${question.label}`}>
        {presets.map((preset) => {
          const done = used.includes(usedKey(question.id, preset.id));
          return (
            <li key={preset.id}>
              <button
                type="button"
                className={styles.askPreset}
                data-used={done ? "" : undefined}
                disabled={busy}
                onClick={(event) => {
                  event.stopPropagation();
                  askFromQuestion(attached, preset.id);
                }}
              >
                {done ? (
                  <Check className={styles.askPresetIcon} aria-label="Asked:" />
                ) : (
                  <ArrowRight className={styles.askPresetIcon} aria-hidden />
                )}
                {preset.label}
              </button>
            </li>
          );
        })}
        {place === "end" ? (
          <li>
            <button
              type="button"
              className={styles.askPreset}
              data-own=""
              onClick={(event) => {
                event.stopPropagation();
                askAboutQuestion(attached);
              }}
            >
              <MessageCircleQuestion className={styles.askPresetIcon} aria-hidden />
              Ask your own question
            </button>
          </li>
        ) : null}
      </ul>
    </div>
  );
}
