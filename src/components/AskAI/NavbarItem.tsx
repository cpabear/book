import React from "react";
import clsx from "clsx";
import { useActiveDocContext } from "@docusaurus/plugin-content-docs/client";
import { ASK_AI_NAME, toggleAskAI, useAskAI } from "./store";
import PanelIcon from "./PanelIcon";
import styles from "./buttons.module.css";

/**
 * Navbar item registered as `custom-askAi` in
 * src/theme/NavbarItem/ComponentTypes.tsx: a round button at the right end of
 * the navbar, after search, that opens and closes the Ask AI panel. On
 * desktop it steps out while the panel is open, since the panel's own header
 * then has the same button, and the corner toggle (Toggle.tsx) stands in for
 * it while the navbar is scrolled away. Like the settings button, it is left
 * out of the mobile drawer, and from pages outside the book, such as the
 * home page, where Ask AI has nothing to read.
 */
export default function AskAINavbarItem({
  mobile = false,
}: {
  mobile?: boolean;
}): React.JSX.Element | null {
  const { open } = useAskAI();
  const { activeDoc } = useActiveDocContext(undefined);
  if (mobile || !activeDoc) return null;
  return (
    <div className={styles.navWrapper} data-ask-ai-control="">
      <button
        type="button"
        className={clsx("clean-btn", styles.navToggle)}
        aria-label={ASK_AI_NAME}
        title={ASK_AI_NAME}
        aria-expanded={open}
        aria-controls="ask-ai-panel"
        data-ask-ai-toggle="navbar"
        onClick={toggleAskAI}
      >
        <PanelIcon />
      </button>
    </div>
  );
}
