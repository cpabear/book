import React, { useEffect, useState } from "react";
import clsx from "clsx";
import { useLocation } from "@docusaurus/router";
import { Menu } from "@base-ui/react/menu";
import { LogIn, LogOut } from "lucide-react";
import { loadStatus, signOut, useAskAI } from "@site/src/components/AskAI/store";
import styles from "./styles.module.css";

// The account control at the right end of the navbar, after Dataslope's
// AuthMenu: a Sign in button while signed out, and the reader's avatar with
// a small menu (who is signed in, and Sign out) while signed in. Whether the
// reader is signed in comes from Ask AI's status (/api/ask-ai/status), which
// the panel shares, so signing out in either place updates both. Until the
// status arrives, a gray placeholder the button's size holds its place, so
// Sign in never flashes for a signed-in reader. Without the API (a local
// `npm run start`), it shows Sign in.

/** The sign-in page, coming back to this page afterward. */
function useSignInHref(): string {
  const { pathname, search, hash } = useLocation();
  const here = `${pathname}${search}${hash}`;
  return here === "/" ? "/sign-in" : `/sign-in?next=${encodeURIComponent(here)}`;
}

function Avatar({ image, name }: { image: string | null; name: string }) {
  if (image) {
    return <img className={styles.avatar} src={image} alt="" referrerPolicy="no-referrer" />;
  }
  return (
    <span className={clsx(styles.avatar, styles.avatarInitial)} aria-hidden>
      {(name.trim()[0] ?? "?").toUpperCase()}
    </span>
  );
}

function useStatus() {
  const { status, statusState } = useAskAI();
  useEffect(() => {
    if (statusState === "idle") void loadStatus();
  }, [statusState]);
  return { user: status?.user ?? null, pending: statusState === "idle" || statusState === "loading" };
}

export default function AccountNavbarItem({ mobile = false }: { mobile?: boolean }): React.JSX.Element {
  const { user, pending } = useStatus();
  const signInHref = useSignInHref();
  const [signingOut, setSigningOut] = useState(false);

  const out = async () => {
    setSigningOut(true);
    await signOut();
    setSigningOut(false);
  };

  // In the phone drawer: Sign in as a full-width button, or who is signed in
  // and Sign out.
  if (mobile) {
    return (
      <li className={clsx("menu__list-item", styles.drawerAccount)}>
        {pending ? (
          <span className={clsx(styles.skeleton, styles.skeletonWide)} aria-hidden />
        ) : user ? (
          <>
            <span className={styles.drawerUser}>
              <Avatar image={user.image} name={user.name} />
              <span className={styles.menuIdentity}>
                <span className={styles.menuName}>{user.name}</span>
                <span className={styles.menuEmail}>{user.email}</span>
              </span>
            </span>
            <button type="button" className={clsx("menu__link", styles.drawerSignOut)} onClick={out} disabled={signingOut}>
              <LogOut size={16} aria-hidden />
              {signingOut ? "Signing out..." : "Sign out"}
            </button>
          </>
        ) : (
          <a href={signInHref} className={clsx(styles.signIn, styles.signInWide)}>
            <LogIn size={14} aria-hidden />
            Sign in
          </a>
        )}
      </li>
    );
  }

  // Wrapped, since Docusaurus takes the right padding off the navbar's last
  // item, which would squeeze the button's.
  if (pending) {
    return (
      <div className={styles.navAccount}>
        <span className={styles.skeleton} aria-hidden />
      </div>
    );
  }

  if (!user) {
    return (
      <div className={styles.navAccount}>
        <a href={signInHref} className={styles.signIn}>
          <LogIn size={14} aria-hidden />
          Sign in
        </a>
      </div>
    );
  }

  return (
    <div className={styles.navAccount}>
      <Menu.Root>
        <Menu.Trigger className={styles.avatarButton} aria-label="Account menu" title={user.name}>
          <Avatar image={user.image} name={user.name} />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={8} align="end" className={styles.menuPositioner}>
            <Menu.Popup className={styles.menuPopup}>
              <div className={styles.menuHeader}>
                <span className={styles.menuName}>{user.name}</span>
                <span className={styles.menuEmail}>{user.email}</span>
              </div>
              <Menu.Item className={styles.menuItem} onClick={out} disabled={signingOut} closeOnClick={false}>
                <LogOut size={16} aria-hidden />
                {signingOut ? "Signing out..." : "Sign out"}
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  );
}
