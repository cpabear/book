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
