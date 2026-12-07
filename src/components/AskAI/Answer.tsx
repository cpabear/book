import React, {
  Component,
  isValidElement,
  type ErrorInfo,
  type ReactElement,
  type ReactNode,
} from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import Link from "@docusaurus/Link";
import JournalEntry from "@site/src/components/JournalEntry";
import FinancialStatement from "@site/src/components/FinancialStatement";
import styles from "./panel.module.css";

// An answer from Ask AI, in Markdown, set like the book: tables, math
// between double dollar signs (a single dollar sign is just a dollar sign),
// and `journal` and `statement` fences drawn with the book's own
// components. Links go only to the book's own pages.

/** A journal or statement the model wrote wrongly is shown as plain text
 *  rather than breaking the answer. */
class Fallback extends Component<
  { text: string; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Shown as plain text; nothing to report.
  }

  render(): ReactNode {
    return this.state.failed ? (
      <pre className={styles.plainBlock}>{this.props.text}</pre>
    ) : (
      this.props.children
    );
  }
}

function codeOf(children: ReactNode): { lang: string | null; text: string } {
  const child = Array.isArray(children) ? children[0] : children;
  if (!isValidElement(child)) return { lang: null, text: "" };
  const props = (child as ReactElement<{ className?: string; children?: ReactNode }>).props;
  const lang = /language-(\w+)/.exec(props.className ?? "")?.[1] ?? null;
  const text = String(props.children ?? "").replace(/\n$/, "");
  return { lang, text };
}

export default function Answer({
  text,
  streaming,
  onNavigate,
}: {
  text: string;
  /** While the answer is still arriving, a journal or statement may be
   *  half written, so it shows as plain text until the answer is done. */
  streaming: boolean;
  onNavigate?: () => void;
}): React.JSX.Element {
  const components: Components = {
    pre({ children }) {
      const { lang, text: code } = codeOf(children);
      if (!streaming && (lang === "journal" || lang === "statement")) {
        return (
          <Fallback key={code} text={code}>
            <div className={styles.bookBlock}>
              {lang === "journal" ? (
                <JournalEntry code={code} />
              ) : (
                <FinancialStatement code={code} />
              )}
            </div>
          </Fallback>
        );
      }
      return <pre className={styles.plainBlock}>{code || children}</pre>;
    },
    a({ href, children }) {
      if (href && href.startsWith("/") && !href.startsWith("//")) {
        return (
          <Link to={href} onClick={onNavigate}>
            {children}
          </Link>
        );
      }
      return <>{children}</>;
    },
    table({ children }) {
      return (
        <div className={styles.tableWrap}>
          <table>{children}</table>
        </div>
      );
    },
    img() {
      return null;
    },
  };

  return (
    <div className={styles.answer}>
      <Markdown
        remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: false }]]}
        rehypePlugins={[rehypeKatex]}
        components={components}
      >
        {text}
      </Markdown>
    </div>
  );
}
