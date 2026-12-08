import React, { Suspense, lazy, useEffect, useState } from "react";
import { useLocation } from "@docusaurus/router";
import { ASK_AI_FLAG, isFlagOn } from "@site/src/components/ReaderSettings";
import Launcher from "./Launcher";
import SelectionButton from "./SelectionButton";
import { closeAskAI, resumeAfterSignIn, useAskAI } from "./store";

// Mounted once, from src/theme/Root.tsx. The panel's code (Markdown, math,
// and the chat) loads the first time the reader opens it.

const Panel = lazy(() => import("./Panel"));

/** Pages that stand alone, with no Ask AI: sign-in and its siblings. */
const AUTH_PAGES = ["/sign-in", "/sign-up", "/forgot-password", "/reset-password"];

function isAuthPage(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return AUTH_PAGES.includes(path);
}

export default function AskAIRoot(): React.JSX.Element | null {
  const { open } = useAskAI();
  const { pathname } = useLocation();
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isFlagOn(ASK_AI_FLAG)) resumeAfterSignIn();
    // Turning Ask AI off in the reader settings closes the panel; custom.css
    // hides the buttons.
    const onChange = () => {
      if (!isFlagOn(ASK_AI_FLAG)) closeAskAI();
    };
    window.addEventListener(ASK_AI_FLAG.event, onChange);
    return () => window.removeEventListener(ASK_AI_FLAG.event, onChange);
  }, []);

  useEffect(() => {
    if (open) setLoaded(true);
    // custom.css makes room for the panel on desktop: it hides the sidebar
    // and the table of contents while this is set.
    const root = document.documentElement;
    if (open) root.setAttribute("data-ask-ai-panel", "open");
    else root.removeAttribute("data-ask-ai-panel");
  }, [open]);

  if (!mounted || isAuthPage(pathname)) return null;
  return (
    <>
      {open ? null : <Launcher />}
      <SelectionButton />
      {loaded ? (
        <Suspense fallback={null}>
          <Panel />
        </Suspense>
      ) : null}
    </>
  );
}
