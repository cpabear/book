import React from "react";
import clsx from "clsx";
import { Sparkles } from "lucide-react";
import { ASK_AI_NAME, toggleAskAI, useAskAI } from "./store";
import styles from "./buttons.module.css";

/**
 * Navbar item registered as `custom-askAi` in
 * src/theme/NavbarItem/ComponentTypes.tsx: a round button before the reader
 * settings that opens and closes the Ask AI panel. Like the settings button,
 * it stays in the navbar on phones and is left out of the mobile drawer.
 */
export default function AskAINavbarItem({
  mobile = false,
}: {
  mobile?: boolean;
}): React.JSX.Element | null {
  const { open } = useAskAI();
  if (mobile) return null;
  return (
    <div className={styles.navWrapper} data-ask-ai-control="">
      <button
        type="button"
        className={clsx("clean-btn", styles.navToggle)}
        aria-label={ASK_AI_NAME}
        title={ASK_AI_NAME}
        aria-expanded={open}
        aria-controls="ask-ai-panel"
        onClick={toggleAskAI}
      >
        <Sparkles size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </div>
  );
}
