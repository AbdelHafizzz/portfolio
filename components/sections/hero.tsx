import Image from "next/image";
import type { Locale } from "@/lib/locale";
import type { Messages } from "@/lib/i18n";
import { profile } from "@/content/profile";
import { Container } from "../ui/container";
import { LinkButton } from "../ui/link-button";
import { Icon } from "../ui/icon";

export function Hero({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60 pt-20 pb-20 sm:pt-28 sm:pb-28"
    >
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="order-2 max-w-3xl lg:order-1">
            <p className="animate-fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1 text-xs font-medium text-muted">
              <Icon name="sparkle" className="h-3.5 w-3.5 text-accent" />
              <span>{messages.hero.eyebrow}</span>
            </p>
            <h1
              className="animate-fade-up text-balance text-4xl font-semibold tracking-tight text-fg sm:text-6xl md:text-7xl"
              style={{ animationDelay: "80ms" }}
            >
              {profile.name[locale]}
            </h1>
            <p
              className="animate-fade-up mt-5 text-balance text-xl text-fg/80 sm:text-2xl"
              style={{ animationDelay: "160ms" }}
            >
              {messages.hero.tagline}
            </p>
            <p
              className="animate-fade-up mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: "240ms" }}
            >
              {messages.hero.intro}
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "320ms" }}
            >
              <LinkButton href={profile.cv} variant="primary" download>
                <Icon
                  name="download"
                  className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-y-0.5"
                />
                {messages.hero.downloadCv}
              </LinkButton>
              <LinkButton to="contact" variant="secondary">
                {messages.hero.contactMe}
              </LinkButton>
              <span className="inline-flex items-center gap-2 text-sm text-muted sm:ms-2">
                <Icon name="map-pin" className="h-4 w-4" />
                {messages.hero.basedIn}
              </span>
            </div>
          </div>

          <div
            className="animate-fade-up relative order-1 mx-auto lg:order-2"
            style={{ animationDelay: "120ms" }}
          >
            <div
              aria-hidden
              className="absolute -inset-6 rounded-full bg-accent/20 blur-3xl"
            />
            <div className="relative animate-float">
              <div
                aria-hidden
                className="absolute inset-0 rounded-full animate-pulse-ring"
              />
              <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-accent/40 bg-bg-elevated shadow-2xl shadow-black/30 ring-4 ring-bg sm:h-56 sm:w-56 lg:h-64 lg:w-64">
                <Image
                  src="/profile.png"
                  alt={profile.name[locale]}
                  fill
                  priority
                  sizes="(min-width: 1024px) 256px, (min-width: 640px) 224px, 176px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
