import React from "react";
import GitHubLink from "@site/src/components/GitHubLink";
import styles from "./styles.module.css";

// Swizzled (ejected) navbar color mode toggle. Docusaurus renders this
// component in the navbar and in the header of the mobile drawer. The light
// and dark switch now lives in the reader settings panel
// (src/components/ReaderSettings), so in both places this renders only the
// GitHub icon button.

export default function NavbarColorModeToggle({
  className,
}: {
  className?: string;
}): React.JSX.Element {
  // className goes on an outer element: in the navbar it is Docusaurus's
  // class that hides the button on phones (it shows in the drawer instead),
  // which the group's display: flex would otherwise override.
  return (
    <div className={className}>
      <div className={styles.group}>
        <GitHubLink className={styles.button} />
      </div>
    </div>
  );
}
