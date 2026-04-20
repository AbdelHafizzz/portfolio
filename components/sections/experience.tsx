import type { Locale } from "@/lib/locale";
import type { Messages } from "@/lib/i18n";
import { experience } from "@/content/experience";
import { Section } from "../ui/section";
import { Reveal } from "../ui/reveal";

export function Experience({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <Section
      id="experience"
      eyebrow={messages.experience.eyebrow}
      title={messages.experience.title}
    >
      <ol className="relative space-y-12 border-s border-border ps-6 sm:ps-10">
        {experience.map((item, i) => (
          <Reveal as="li" key={i} delay={i * 140} className="relative">
            <span
              aria-hidden
              className="absolute -start-[33px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-bg bg-accent transition-transform duration-300 sm:-start-[45px]"
            />
            <div className="group/item rounded-2xl p-4 -m-4 transition-colors duration-300 hover:bg-fg/[0.02]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold text-fg">
                  {item.role[locale]}
                  <span className="text-muted"> · {item.company[locale]}</span>
                </h3>
                <p className="text-sm text-muted">{item.period[locale]}</p>
              </div>
              <p className="mt-1 text-sm text-muted">{item.location[locale]}</p>
              <ul className="mt-4 space-y-2 text-fg/85">
                {item.bullets[locale].map((bullet, j) => (
                  <li key={j} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-transform duration-300 group-hover/item:scale-150"
                    />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
