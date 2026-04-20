import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-bg-elevated px-3 py-1 text-xs font-medium text-fg/80 transition-colors duration-300 hover:border-accent/50 hover:text-fg">
      {children}
    </span>
  );
}
