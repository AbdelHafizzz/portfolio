import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  defaultLocale,
  isLocale,
  locales,
  type Locale,
} from "@/lib/locale";
import { getMessages } from "@/lib/i18n";
import { allProjects, findProject } from "@/content/projects";
import { Container } from "@/components/ui/container";
import { ProjectGallery } from "@/components/ui/project-gallery";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { LinkButton } from "@/components/ui/link-button";

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    for (const project of allProjects) {
      params.push({ locale, slug: project.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const project = findProject(slug);
  if (!project) {
    const messages = getMessages(safe);
    return { title: messages.projects.notFound };
  }
  return {
    title: project.title[safe],
    description: project.description[safe],
    openGraph: {
      title: project.title[safe],
      description: project.description[safe],
      images: project.screenshots.slice(0, 1),
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const messages = getMessages(typedLocale);
  const project = findProject(slug);
  if (!project) notFound();

  const kindLabel =
    project.kind === "app"
      ? messages.projects.kindApp
      : messages.projects.kindWeb;

  return (
    <>
      <section className="border-b border-border/60 pt-16 pb-10 sm:pt-24 sm:pb-14">
        <Container>
          <Reveal>
            <Link
              href={`/${typedLocale}#projects`}
              className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-300 hover:text-fg"
            >
              <Icon
                name="arrow-left"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5 rtl:hidden"
              />
              <Icon
                name="arrow-right"
                className="hidden h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:inline"
              />
              {messages.projects.backToProjects}
            </Link>
          </Reveal>

          <Reveal delay={80} className="mt-6">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {kindLabel}
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-fg sm:text-5xl md:text-6xl">
              {project.title[typedLocale]}
            </h1>
            <p className="mt-5 max-w-2xl text-balance text-lg leading-relaxed text-muted sm:text-xl">
              {project.description[typedLocale]}
            </p>
          </Reveal>

          <Reveal delay={160} className="mt-8 flex flex-wrap items-center gap-3">
            {project.url && (
              <LinkButton href={project.url} variant="primary">
                {messages.projects.visit}
                <Icon name="external" className="h-4 w-4" />
              </LinkButton>
            )}
            <LinkButton
              href={`/${typedLocale}#contact`}
              variant={project.url ? "secondary" : "primary"}
            >
              {messages.contact.eyebrow}
            </LinkButton>
          </Reveal>
        </Container>
      </section>

      <section className="bg-bg-subtle py-16 sm:py-24">
        <Container>
          <Reveal>
            <h2 className="mb-8 text-sm font-semibold uppercase tracking-wider text-muted">
              {messages.projects.gallery}
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <ProjectGallery
              project={project}
              locale={typedLocale}
              messages={messages}
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-20">
            <div>
              <Reveal>
                <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {messages.projects.overview}
                </h2>
                <h3 className="mb-8 text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                  {project.title[typedLocale]}
                </h3>
              </Reveal>
              <div className="space-y-6 text-lg leading-relaxed text-fg/85">
                {project.about[typedLocale].map((paragraph, i) => (
                  <Reveal as="p" key={i} delay={i * 100}>
                    {paragraph}
                  </Reveal>
                ))}
              </div>
            </div>

            <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
              <Reveal>
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {messages.projects.techUsed}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li key={t}>
                      <Badge>{t}</Badge>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {project.url && (
                <Reveal delay={80}>
                  <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {messages.projects.visit}
                  </h4>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-base font-medium text-accent transition-colors duration-300 hover:brightness-125"
                  >
                    <span dir="ltr">
                      {project.url.replace(/^https?:\/\//, "")}
                    </span>
                    <Icon
                      name="external"
                      className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 rtl:group-hover/link:-translate-x-0.5"
                    />
                  </a>
                </Reveal>
              )}
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
