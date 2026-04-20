import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/locale";
import { getMessages } from "@/lib/i18n";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Languages } from "@/components/sections/languages";
import { Contact } from "@/components/sections/contact";

export default async function LocalePage({
  params,
}: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const messages = getMessages(typedLocale);

  return (
    <>
      <Hero locale={typedLocale} messages={messages} />
      <About locale={typedLocale} messages={messages} />
      <Experience locale={typedLocale} messages={messages} />
      <Skills locale={typedLocale} messages={messages} />
      <Projects locale={typedLocale} messages={messages} />
      <Languages locale={typedLocale} messages={messages} />
      <Contact locale={typedLocale} messages={messages} />
    </>
  );
}
