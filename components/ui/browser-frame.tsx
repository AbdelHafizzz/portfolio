import type { ReactNode } from "react";

export function BrowserFrame({
  url,
  children,
}: {
  url?: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-bg-elevated shadow-xl shadow-black/10">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
        <div className="mx-auto max-w-[60%] truncate rounded-md border border-border bg-bg px-3 py-0.5 text-xs text-muted">
          {url ?? "preview"}
        </div>
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg">
        {children}
      </div>
    </div>
  );
}
