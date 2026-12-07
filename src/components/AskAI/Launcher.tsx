import React from "react";
import { Sparkles } from "lucide-react";
import { ASK_AI_NAME, openAskAI } from "./store";
import styles from "./buttons.module.css";

/**
 * The way into Ask AI from any page: a pill fixed at the bottom right that
 * opens the panel. AskAIRoot leaves it out while the panel is open, since
 * the panel takes its place, and on the sign-in pages. On phones it shows
 * its icon alone.
 */
export default function Launcher(): React.JSX.Element {
  return (
    <button
      type="button"
      className={styles.launcher}
      onClick={() => openAskAI({ focus: true })}
      aria-label={ASK_AI_NAME}
      aria-controls="ask-ai-panel"
      aria-expanded={false}
      data-ask-ai-control=""
      data-pagefind-ignore="all"
    >
      <Sparkles aria-hidden />
      <span className={styles.launcherText}>{ASK_AI_NAME}</span>
    </button>
  );
}
