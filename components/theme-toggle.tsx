"use client";

import { useEffect, useState } from "react";
import { Icon } from "./ui/icon";

type Theme = "light" | "dark";

function systemTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function currentTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  const root = document.documentElement;
  if (root.classList.contains("dark")) return "dark";
  if (root.classList.contains("light")) return "light";
  return systemTheme();
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
  root.style.colorScheme = theme;
}

export function ThemeToggle({ label }: { label: string }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let stored: Theme | null = null;
    try {
      const value = localStorage.getItem("theme");
      if (value === "light" || value === "dark") stored = value;
    } catch {}

    if (stored) applyTheme(stored);
    setTheme(stored ?? currentTheme());
    setMounted(true);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="group inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-bg-elevated text-fg transition-all duration-300 hover:-translate-y-0.5 hover:border-fg/40 hover:shadow-md hover:shadow-black/10"
    >
      <Icon
        name={theme === "dark" ? "sun" : "moon"}
        className={`h-4 w-4 transition-transform duration-500 group-hover:rotate-180 ${mounted ? "" : "opacity-0"}`}
      />
    </button>
  );
}
