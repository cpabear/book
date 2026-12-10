import React from "react";

/**
 * The icon on every button that opens or closes the Ask AI panel: a window
 * with a short bar inside its left edge. Lucide has no such icon, so it is
 * drawn here on lucide's 24-unit grid, with round caps and joins, to sit
 * beside the lucide icons in the navbar and the panel.
 */
export default function PanelIcon({
  size = 20,
  strokeWidth = 1.8,
  className,
}: {
  size?: number | string;
  strokeWidth?: number;
  className?: string;
}): React.JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="4" width="19" height="16" rx="3" />
      <path d="M7.25 9.5v5" />
    </svg>
  );
}
