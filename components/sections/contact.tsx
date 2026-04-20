import type { Locale } from "@/lib/locale";
import type { Messages } from "@/lib/i18n";
import { profile } from "@/content/profile";
import { Section } from "../ui/section";
import { Icon, type IconName } from "../ui/icon";
import { Reveal } from "../ui/reveal";

type Channel = {
  icon: IconName;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  ltr?: boolean;
};

export function Contact({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  const channels: Channel[] = [
    {
      icon: "mail",
      label: messages.contact.email,
      value: profile.email,
      href: `mailto:${profile.email}`,
      ltr: true,
    },
    {
      icon: "phone",
      label: messages.contact.phone,
      value: profile.phoneDisplay,
      href: `tel:${profile.phone}`,
      ltr: true,
    },
    {
      icon: "linkedin",
      label: messages.contact.linkedin,
      value: profile.linkedinHandle,
      href: profile.linkedin,
      external: true,
      ltr: true,
    },
    {
      icon: "map-pin",
      label: messages.contact.location,
      value: profile.location[locale],
      href: "#",
    },
  ];

  return (
    <Section
      id="contact"
      eyebrow={messages.contact.eyebrow}
      title={messages.contact.title}
      description={messages.contact.description}
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {channels.map((channel, i) => {
          const isPlain = channel.href === "#";
          const extraProps = channel.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {};
          const cardClasses =
            "group/card flex items-center gap-4 rounded-2xl border border-border bg-bg-elevated p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-black/5";

          const inner = (
            <>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent transition-all duration-300 group-hover/card:scale-110 group-hover/card:bg-accent group-hover/card:text-accent-fg">
                <Icon name={channel.icon} className="h-5 w-5" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col text-start">
                <span className="text-xs uppercase tracking-wider text-muted">
                  {channel.label}
                </span>
                <span className="truncate text-base font-medium text-fg">
                  {channel.ltr ? (
                    <bdi dir="ltr">{channel.value}</bdi>
                  ) : (
                    channel.value
                  )}
                </span>
              </span>
              {!isPlain && (
                <>
                  <Icon
                    name="arrow-right"
                    className="h-4 w-4 text-muted transition-all duration-300 group-hover/card:translate-x-1 group-hover/card:text-fg rtl:hidden"
                  />
                  <Icon
                    name="arrow-left"
                    className="hidden h-4 w-4 text-muted transition-all duration-300 group-hover/card:-translate-x-1 group-hover/card:text-fg rtl:block"
                  />
                </>
              )}
            </>
          );

          return (
            <Reveal as="li" key={channel.label} delay={i * 100}>
              {isPlain ? (
                <div className={cardClasses}>{inner}</div>
              ) : (
                <a href={channel.href} {...extraProps} className={cardClasses}>
                  {inner}
                </a>
              )}
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
