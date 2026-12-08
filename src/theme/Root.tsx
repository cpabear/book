import React, { type ReactNode } from "react";
import AskAIRoot from "@site/src/components/AskAI/Root";

// Docusaurus renders Root above every page and never unmounts it, so Ask AI's
// panel and the button by selected text live here and stay open as the
// reader moves between chapters.
export default function Root({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <>
      {children}
      <AskAIRoot />
    </>
  );
}
