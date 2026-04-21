"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  isLocale,
  locales,
  oppositeLocale,
  type Locale,
} from "@/lib/locale";
import { Icon } from "./ui/icon";

export function LocaleToggle({
  locale,
  label,
  shortLabel,
}: {
  locale: Locale;
  label: string;
  shortLabel: string;
}) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();

  function onToggle() {
    const target = oppositeLocale(locale);
    const segments = pathname.split("/").filter(Boolean);
    if (segments[0] && isLocale(segments[0])) {
      segments[0] = target;
    } else {
      segments.unshift(target);
    }
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.replace("/" + segments.join("/") + hash);
  }

  void locales;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className="group inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-3 text-xs font-medium text-fg transition-all duration-300 hover:-translate-y-0.5 hover:border-fg/40 hover:shadow-md hover:shadow-black/10"
    >
      <Icon
        name="globe"
        className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45"
      />
      <span>{shortLabel}</span>
    </button>
  );
}
