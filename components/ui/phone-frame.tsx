import type { ReactNode } from "react";

export function PhoneFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[9/19.5] w-full rounded-[2.25rem] border border-border bg-fg/5 p-2 shadow-2xl shadow-black/20 ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-fg/80" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.7rem] bg-bg">
        {children}
      </div>
    </div>
  );
}
