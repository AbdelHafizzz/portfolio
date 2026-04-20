import Link from "next/link";
import type { ReactNode } from "react";
import { ScrollLink } from "./scroll-link";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-fg border border-transparent hover:brightness-110 hover:shadow-lg hover:shadow-accent/25",
  secondary:
    "bg-bg-elevated text-fg border border-border hover:border-fg/40 hover:bg-fg/[0.03]",
  ghost: "text-fg border border-transparent hover:bg-fg/5",
};

function isExternal(href: string | undefined): href is string {
  return !!href && /^(https?:|mailto:|tel:)/i.test(href);
}

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
};

type LinkButtonProps =
  | (BaseProps & { to: string; href?: never; download?: never })
  | (BaseProps & { href: string; to?: never; download?: boolean });

export function LinkButton(props: LinkButtonProps) {
  const { children, variant = "primary", className = "", ariaLabel } = props;
  const classes = `group/btn inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-all duration-300 ease-out will-change-transform hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${className}`;

  if ("to" in props && props.to) {
    return (
      <ScrollLink to={props.to} className={classes} aria-label={ariaLabel}>
        {children}
      </ScrollLink>
    );
  }

  const href = props.href ?? "";
  const download = props.download;

  if (isExternal(href) || download) {
    return (
      <a
        href={href}
        className={classes}
        download={download}
        aria-label={ariaLabel}
        {...(isExternal(href) && !download
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
