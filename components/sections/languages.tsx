import type { Locale } from "@/lib/locale";
import type { Messages } from "@/lib/i18n";
import { languages } from "@/content/languages";
import { Section } from "../ui/section";
import { Reveal } from "../ui/reveal";

export function Languages({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <Section
      id="languages"
      eyebrow={messages.languages.eyebrow}
      title={messages.languages.title}
      tone="subtle"
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {languages.map((lang, i) => (
          <Reveal
            as="li"
            key={lang.name.en}
            delay={i * 120}
            className="group/lang rounded-2xl border border-border bg-bg-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-black/5"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-semibold text-fg">
                {lang.name[locale]}
              </h3>
              <span className="text-xs text-muted">{lang.level[locale]}</span>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-border">
              <div
                className="h-full origin-[inline-start] rounded-full bg-accent transition-[width,transform] duration-700 ease-out group-hover/lang:brightness-125"
                style={{ width: `${lang.value}%` }}
              />
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
