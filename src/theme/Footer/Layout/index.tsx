import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import ThemedImage from "@theme/ThemedImage";
import { ThemeClassNames, useThemeConfig } from "@docusaurus/theme-common";
import type { Props } from "@theme/Footer/Layout";
import MixtapeBand from "./MixtapeBand";
import styles from "./styles.module.css";

// The footer: a band of the Mixtape pattern, then three columns on the page
// background. The first holds the logo and the book's name, with the book's
// version under them; the other two are the link columns from
// docusaurus.config.ts. All three share one grid, so their rows line up.

export default function FooterLayout({ links, copyright }: Props): React.JSX.Element {
  const { siteConfig } = useDocusaurusContext();
  const logo = useThemeConfig().footer?.logo;
  const light = useBaseUrl(logo?.src ?? "");
  const dark = useBaseUrl(logo?.srcDark ?? logo?.src ?? "");
  return (
    <footer
      className={clsx(ThemeClassNames.layout.footer.container, "footer", styles.footer)}
    >
      <MixtapeBand />
      <div className={clsx("container", styles.grid)}>
        <div className={styles.brand}>
          <Link to="/" className={styles.home}>
            {logo && (
              <ThemedImage className={styles.logo} alt="" sources={{ light, dark }} />
            )}
            {siteConfig.title}
          </Link>
          {copyright}
        </div>
        {links}
      </div>
    </footer>
  );
}
