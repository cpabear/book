import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import { examSection } from "@site/src/components/sections";
import styles from "./styles.module.css";

// One exam section in the navbar's Textbook or Practice menu, registered as
// `custom-sectionLink` (src/theme/NavbarItem/ComponentTypes.tsx) and listed
// under each menu's `items` in docusaurus.config.ts. It shows the section's
// lucide icon, its code, and its full name, as the home page's section
// pickers do. The menus themselves are Docusaurus dropdowns, which open on
// hover on desktop and fold open in the phone drawer.

type Props = {
  section: string;
  kind: "textbook" | "practice";
  mobile?: boolean;
  onClick?: () => void;
  /** Docusaurus passes these to dropdown items; the link works out its own
   *  active state. */
  isDropdownItem?: boolean;
  activeClassName?: string;
};

export default function SectionLinkNavbarItem({ section, kind, mobile = false, onClick }: Props): React.JSX.Element {
  const { pathname } = useLocation();
  const { icon: Icon, code, name, textbook, practice } = examSection(section);
  const to = kind === "textbook" ? textbook : practice;
  const path = pathname.replace(/\/+$/, "");
  const active = kind === "textbook" ? path === textbook || path.startsWith(`${textbook}/`) : path === practice;
  return (
    <li className={mobile ? "menu__list-item" : undefined}>
      <Link
        to={to}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        className={clsx(
          mobile ? "menu__link" : "dropdown__link",
          styles.sectionLink,
          active && (mobile ? "menu__link--active" : styles.sectionLinkActive),
        )}
      >
        <Icon size={16} aria-hidden className={styles.sectionIcon} />
        <span className={styles.sectionCode}>{code}</span>
        <span className={styles.sectionName}>{name}</span>
      </Link>
    </li>
  );
}
