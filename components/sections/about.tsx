import type { Locale } from "@/lib/locale";
import type { Messages } from "@/lib/i18n";
import { Section } from "../ui/section";
import { Reveal } from "../ui/reveal";

export function About({
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <Section
      id="about"
      eyebrow={messages.about.eyebrow}
      title={messages.about.title}
      tone="subtle"
    >
      <div className="grid gap-6 text-lg leading-relaxed text-fg/85 md:grid-cols-3">
        {messages.about.paragraphs.map((paragraph, i) => (
          <Reveal as="p" key={i} delay={i * 120}>
            {paragraph}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
