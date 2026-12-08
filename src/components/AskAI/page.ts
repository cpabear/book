// Where the reader is in the chapter, read from the page itself: the
// headings in the chapter's text carry the same IDs as the book's sections
// (see "Stable References" in AGENTS.md), so the API can find a section's
// text from its ID.

const HEADINGS = "article .markdown :is(h2, h3, h4)[id]";

function headings(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(HEADINGS));
}

/** The heading's text, without its # link. */
export function headingTitle(id: string): string | null {
  const heading = document.getElementById(id);
  if (!heading || !heading.matches(HEADINGS)) return null;
  const copy = heading.cloneNode(true) as HTMLElement;
  copy.querySelectorAll(".hash-link").forEach((link) => link.remove());
  return copy.textContent?.replace(/\s+/g, " ").trim() || null;
}

/** The section the reader is reading: the last heading above a line a
 *  little below the navbar, or null in a chapter's opening. */
export function currentSection(): string | null {
  const navbar = document.querySelector(".navbar");
  const top = navbar ? navbar.getBoundingClientRect().bottom : 0;
  const line = Math.max(top + 80, window.innerHeight * 0.3);
  let current: string | null = null;
  for (const heading of headings()) {
    if (heading.getBoundingClientRect().top > line) break;
    current = heading.id;
  }
  return current;
}

/** The section a node of the chapter sits in. */
export function sectionOf(node: Node): string | null {
  let current: string | null = null;
  for (const heading of headings()) {
    if (heading === node || heading.contains(node)) return heading.id;
    if (heading.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) {
      current = heading.id;
    } else {
      break;
    }
  }
  return current;
}

/** A choice or answer that starts with an amount: "$12,000", "($1,200)",
 *  "12.5%", "1,200 shares". */
const AMOUNT = /^\s*\(?\s*-?\s*\$?\s*-?\d[\d,]*(?:\.\d+)?/;

/**
 * Whether a question on the page is worked with numbers, so a step-by-step
 * solution helps: most of a multiple-choice question's choices are amounts,
 * or an open-ended question's answer shows dollar amounts or arithmetic.
 * Questions that test remembering a rule have text choices.
 */
export function isCalculation(id: string, kind: "multiple-choice" | "problem"): boolean {
  const root = document.getElementById(id);
  if (!root) return false;
  if (kind === "multiple-choice") {
    const labels = Array.from(
      root.querySelectorAll<HTMLInputElement>('[aria-label="Answer choices"] input'),
    ).map((input) => {
      const labelId = input.getAttribute("aria-labelledby");
      return (labelId ? document.getElementById(labelId)?.textContent : "") ?? "";
    });
    const amounts = labels.filter((label) => AMOUNT.test(label)).length;
    return labels.length > 0 && amounts * 2 > labels.length;
  }
  const answer = root.querySelector("details")?.textContent ?? "";
  return /\$\s?\d/.test(answer) || /\d\s*[×÷=]\s*\$?\d/.test(answer);
}
