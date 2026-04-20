"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode, AnchorHTMLAttributes } from "react";

type ScrollLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "onClick"
> & {
  to: string;
  /**
   * Where to navigate when the target element doesn't exist on the current page
   * (e.g. clicking "About" from an inner project page). Should typically point at
   * the home page for the active locale, e.g. "/en#about".
   */
  fallbackHref?: string;
  children: ReactNode;
  onNavigate?: () => void;
};

export function ScrollLink({
  to,
  fallbackHref,
  children,
  onNavigate,
  ...anchorProps
}: ScrollLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    const target = document.getElementById(to);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    // If the target isn't on this page, let the link navigate naturally to
    // `fallbackHref`; the browser will then scroll to the matching section.
    onNavigate?.();
  }

  if (fallbackHref) {
    return (
      <Link href={fallbackHref} onClick={handleClick} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <a href={`#${to}`} onClick={handleClick} {...anchorProps}>
      {children}
    </a>
  );
}
