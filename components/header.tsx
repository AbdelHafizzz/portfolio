import Link from "next/link";
import type { Locale } from "@/lib/locale";
import type { Messages } from "@/lib/i18n";
import { profile } from "@/content/profile";
import { LocaleToggle } from "./locale-toggle";
import { ThemeToggle } from "./theme-toggle";
import { Container } from "./ui/container";
import { Icon } from "./ui/icon";
import { ScrollLink } from "./ui/scroll-link";

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

export function Header({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  const navItems: { id: keyof Messages["nav"]; to: string }[] = [
    { id: "about", to: "about" },
    { id: "experience", to: "experience" },
    { id: "skills", to: "skills" },
    { id: "projects", to: "projects" },
    { id: "contact", to: "contact" },
  ];

  const name = profile.name[locale];

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-bg/70 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href={`/${locale}`}
          className="group inline-flex items-center gap-2 font-semibold tracking-tight text-fg"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-fg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            {initials("Abdel Hafiz")}
          </span>
          <span className="hidden sm:inline">{name}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <ScrollLink
              key={item.id}
              to={item.to}
              fallbackHref={`/${locale}#${item.to}`}
              className="relative text-sm text-muted transition-colors duration-300 hover:text-fg after:absolute after:-bottom-1 after:start-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
            >
              {messages.nav[item.id]}
            </ScrollLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleToggle
            locale={locale}
            label={messages.toggles.language}
            shortLabel={messages.toggles.languageShort}
          />
          <ThemeToggle label={messages.toggles.theme} />

          <details className="group relative md:hidden">
            <summary
              aria-label={messages.nav.menu}
              className="inline-flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full border border-border bg-bg-elevated text-fg transition hover:border-fg/30 [&::-webkit-details-marker]:hidden"
            >
              <Icon
                name="menu"
                className="h-4 w-4 group-open:hidden"
              />
              <Icon
                name="close"
                className="hidden h-4 w-4 group-open:block"
              />
            </summary>
            <div className="absolute end-0 mt-2 w-48 overflow-hidden rounded-2xl border border-border bg-bg-elevated p-2 shadow-xl shadow-black/20">
              {navItems.map((item) => (
                <ScrollLink
                  key={item.id}
                  to={item.to}
                  fallbackHref={`/${locale}#${item.to}`}
                  className="block rounded-lg px-3 py-2 text-sm text-fg transition hover:bg-fg/5"
                >
                  {messages.nav[item.id]}
                </ScrollLink>
              ))}
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
