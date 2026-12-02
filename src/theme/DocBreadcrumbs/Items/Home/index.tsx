import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import {
  useDocsSidebar,
  useSidebarBreadcrumbs,
} from "@docusaurus/plugin-content-docs/client";
import { Book } from "lucide-react";
import styles from "./styles.module.css";

// Swizzled (ejected) home breadcrumb. It shows a book icon instead of the
// default house, and adds the exam section (FAR, AUD, REG, BAR, ISC, TCP) as a
// second crumb, so a chapter reads "FAR > Special Topics and Transactions >
// Revenue Recognition (ASC 606)". The section comes from the first item of the
// page's sidebar, which is the section's index page in sidebars.ts. Docusaurus
// renders the rest of the breadcrumbs as usual.

function useSectionCrumb(): { label: string; href: string } | null {
  const sidebar = useDocsSidebar();
  const breadcrumbs = useSidebarBreadcrumbs();
  const first = sidebar?.items[0];
  if (!first || first.type !== "link") return null;
  // On the section's own index page, the section is already the current crumb.
  if (breadcrumbs?.[0]?.href === first.href) return null;
  return { label: first.label, href: first.href };
}

export default function HomeBreadcrumbItem(): React.JSX.Element {
  const homeHref = useBaseUrl("/");
  const section = useSectionCrumb();
  return (
    <>
      <li className="breadcrumbs__item">
        <Link
          aria-label={translate({
            id: "theme.docs.breadcrumbs.home",
            message: "Home page",
            description: "The ARIA label for the home page in the breadcrumbs",
          })}
          className="breadcrumbs__link"
          href={homeHref}
        >
          <Book
            size="0.95rem"
            strokeWidth={1.8}
            aria-hidden="true"
            className={styles.icon}
          />
        </Link>
      </li>
      {section && (
        <li className="breadcrumbs__item">
          <Link className="breadcrumbs__link" href={section.href}>
            {section.label}
          </Link>
        </li>
      )}
    </>
  );
}
