import React from "react";
import clsx from "clsx";
import { useColorMode, useThemeConfig } from "@docusaurus/theme-common";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { translate } from "@docusaurus/Translate";
import IconLightMode from "@theme/Icon/LightMode";
import IconDarkMode from "@theme/Icon/DarkMode";
import GitHubLink from "@site/src/components/GitHubLink";
import styles from "./styles.module.css";

// Swizzled (ejected) navbar color mode toggle, used in the navbar and in the
// header of the mobile drawer. Docusaurus cycles through light, dark, and
// system modes, so switching sometimes takes two clicks. This toggle has two
// states: one click always flips between light and dark. Until the reader
// picks one, the page follows the system setting (respectPrefersColorScheme
// in docusaurus.config.ts). The GitHub icon button follows the toggle.

function modeLabel(mode: "light" | "dark"): string {
  return mode === "dark"
    ? translate({
        message: "dark mode",
        id: "theme.colorToggle.ariaLabel.mode.dark",
        description: "The name for the dark color mode",
      })
    : translate({
        message: "light mode",
        id: "theme.colorToggle.ariaLabel.mode.light",
        description: "The name for the light color mode",
      });
}

export default function NavbarColorModeToggle({
  className,
}: {
  className?: string;
}): React.JSX.Element {
  const { disableSwitch } = useThemeConfig().colorMode;
  const { colorMode, setColorMode } = useColorMode();
  const isBrowser = useIsBrowser();
  const next = colorMode === "dark" ? "light" : "dark";
  // className goes on an outer element: in the navbar it is Docusaurus's
  // class that hides the toggle on phones (it shows in the drawer instead),
  // which the group's display: flex would otherwise override.
  return (
    <div className={className}>
      <div className={styles.group}>
        {!disableSwitch && (
          <button
            type="button"
            className={clsx("clean-btn", styles.button)}
            onClick={() => setColorMode(next)}
            disabled={!isBrowser}
            title={modeLabel(colorMode)}
            aria-label={translate(
              {
                message:
                  "Switch between dark and light mode (currently {mode})",
                id: "theme.colorToggle.ariaLabel",
                description: "The ARIA label for the color mode toggle",
              },
              { mode: modeLabel(colorMode) },
            )}
          >
            {/* Both icons render; CSS shows the one for the current mode, which
              works before React hydrates. */}
            <IconLightMode
              aria-hidden
              className={clsx(styles.icon, styles.lightIcon)}
            />
            <IconDarkMode
              aria-hidden
              className={clsx(styles.icon, styles.darkIcon)}
            />
          </button>
        )}
        <GitHubLink className={styles.button} />
      </div>
    </div>
  );
}
