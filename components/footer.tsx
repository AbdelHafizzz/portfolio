import type { Locale } from "@/lib/locale";
import type { Messages } from "@/lib/i18n";
import { profile } from "@/content/profile";
import { Container } from "./ui/container";
import { Icon } from "./ui/icon";

export function Footer({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border/60 py-10 text-sm text-muted">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p>
          © {year} {profile.name[locale]}. {messages.footer.rights}
        </p>
        <div className="flex items-center gap-4">
          <span>{messages.footer.builtWith}</span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-elevated text-fg transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent hover:text-accent-fg hover:shadow-md hover:shadow-accent/20"
          >
            <Icon name="linkedin" className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
