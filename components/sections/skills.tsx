import type { Locale } from "@/lib/locale";
import type { Messages } from "@/lib/i18n";
import { skills } from "@/content/skills";
import { Section } from "../ui/section";
import { Badge } from "../ui/badge";
import { Reveal } from "../ui/reveal";

export function Skills({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <Section
      id="skills"
      eyebrow={messages.skills.eyebrow}
      title={messages.skills.title}
      tone="subtle"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal
            key={group.title.en}
            delay={i * 80}
            className="group/card rounded-2xl border border-border bg-bg-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-black/5"
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted transition-colors duration-300 group-hover/card:text-accent">
              {group.title[locale]}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="transition-transform duration-300 hover:-translate-y-0.5">
                  <Badge>{item}</Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
