import type { ReactNode } from "react";

/**
 * Fades content in as it scrolls into view, using CSS scroll-driven animations.
 * Content is always visible by default — no JavaScript is needed to show it.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
