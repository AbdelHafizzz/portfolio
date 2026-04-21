import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/locale";
import type { Messages } from "@/lib/i18n";
import { apps, websites, type Project } from "@/content/projects";
import { Section } from "../ui/section";
import { Carousel } from "../ui/carousel";
import { PhoneFrame } from "../ui/phone-frame";
import { BrowserFrame } from "../ui/browser-frame";
import { Badge } from "../ui/badge";
import { Icon } from "../ui/icon";
import { Reveal } from "../ui/reveal";

function ProjectMeta({
  project,
  locale,
  messages,
}: {
  project: Project;
  locale: Locale;
  messages: Messages;
}) {
  return (
    <div className="mt-5">
      <Link
        href={`/${locale}/projects/${project.slug}`}
        className="group/title inline-flex items-center gap-1.5 text-lg font-semibold text-fg transition-colors duration-300 hover:text-accent"
      >
        {project.title[locale]}
        <Icon
          name="arrow-right"
          className="h-4 w-4 opacity-0 transition-all duration-300 group-hover/title:translate-x-0.5 group-hover/title:opacity-100 rtl:hidden"
        />
        <Icon
          name="arrow-left"
          className="hidden h-4 w-4 opacity-0 transition-all duration-300 group-hover/title:-translate-x-0.5 group-hover/title:opacity-100 rtl:inline"
        />
      </Link>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        {project.description[locale]}
      </p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <li key={t}>
            <Badge>{t}</Badge>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
        <Link
          href={`/${locale}/projects/${project.slug}`}
          className="group/details inline-flex items-center gap-1.5 text-accent transition-colors duration-300 hover:brightness-125"
        >
          {messages.projects.viewDetails}
          <Icon
            name="arrow-right"
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover/details:translate-x-0.5 rtl:hidden"
          />
          <Icon
            name="arrow-left"
            className="hidden h-3.5 w-3.5 transition-transform duration-300 group-hover/details:-translate-x-0.5 rtl:inline"
          />
        </Link>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/visit inline-flex items-center gap-1.5 text-muted transition-colors duration-300 hover:text-fg"
          >
            {messages.projects.visit}
            <Icon
              name="external"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/visit:-translate-y-0.5 group-hover/visit:translate-x-0.5 rtl:group-hover/visit:-translate-x-0.5"
            />
          </a>
        )}
      </div>
    </div>
  );
}

function AppCard({
  project,
  locale,
  messages,
}: {
  project: Project;
  locale: Locale;
  messages: Messages;
}) {
  const cover = project.screenshots[0];
  return (
    <article className="group/project flex w-[260px] flex-col">
      <Link
        href={`/${locale}/projects/${project.slug}`}
        aria-label={project.title[locale]}
        className="block transition-transform duration-500 ease-out group-hover/project:-translate-y-2"
      >
        <PhoneFrame>
          <Image
            src={cover}
            alt={project.title[locale]}
            fill
            sizes="260px"
            className="object-cover transition-transform duration-700 ease-out group-hover/project:scale-105"
          />
        </PhoneFrame>
      </Link>
      <ProjectMeta project={project} locale={locale} messages={messages} />
    </article>
  );
}

function WebsiteCard({
  project,
  locale,
  messages,
}: {
  project: Project;
  locale: Locale;
  messages: Messages;
}) {
  const cover = project.screenshots[0];
  return (
    <article className="group/project flex w-[min(90vw,720px)] flex-col sm:w-[640px]">
      <Link
        href={`/${locale}/projects/${project.slug}`}
        aria-label={project.title[locale]}
        className="block transition-transform duration-500 ease-out group-hover/project:-translate-y-2"
      >
        <BrowserFrame url={project.url ?? "preview.local"}>
          <Image
            src={cover}
            alt={project.title[locale]}
            fill
            sizes="(min-width: 640px) 640px, 90vw"
            className="object-cover transition-transform duration-700 ease-out group-hover/project:scale-105"
          />
        </BrowserFrame>
      </Link>
      <ProjectMeta project={project} locale={locale} messages={messages} />
    </article>
  );
}

export function Projects({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  const carouselLabels = {
    previous: messages.projects.previous,
    next: messages.projects.next,
    slide: messages.projects.slide,
  };

  return (
    <Section
      id="projects"
      eyebrow={messages.projects.eyebrow}
      title={messages.projects.title}
      // description={messages.projects.description}
    >
      <div className="space-y-16">
        <Reveal>
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">
            {messages.projects.apps}
          </h3>
          <Carousel
            ariaLabel={messages.projects.apps}
            labels={carouselLabels}
            showBullets={false}
            items={apps.map((project) => (
              <AppCard
                key={project.slug}
                project={project}
                locale={locale}
                messages={messages}
              />
            ))}
          />
        </Reveal>

        <Reveal delay={80}>
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">
            {messages.projects.websites}
          </h3>
          <Carousel
            ariaLabel={messages.projects.websites}
            labels={carouselLabels}
            items={websites.map((project) => (
              <WebsiteCard
                key={project.slug}
                project={project}
                locale={locale}
                messages={messages}
              />
            ))}
          />
        </Reveal>
      </div>
    </Section>
  );
}
