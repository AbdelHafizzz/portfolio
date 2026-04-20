import type { Metadata } from "next";
import { Geist, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import {
  defaultLocale,
  getDirection,
  isLocale,
  locales,
  type Locale,
} from "@/lib/locale";
import { getMessages } from "@/lib/i18n";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "../globals.css";

const sansLatin = Geist({
  subsets: ["latin"],
  variable: "--font-sans-latin",
  display: "swap",
});

const sansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans-arabic",
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const messages = getMessages(safe);
  return {
    title: messages.meta.title,
    description: messages.meta.description,
    alternates: {
      languages: {
        en: "/en",
        ar: "/ar",
      },
    },
    openGraph: {
      title: messages.meta.title,
      description: messages.meta.description,
      locale: safe,
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const messages = getMessages(typedLocale);
  const direction = getDirection(typedLocale);

  return (
    <html
      lang={typedLocale}
      dir={direction}
      suppressHydrationWarning
      className={`${sansLatin.variable} ${sansArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-fg">
        <Header locale={typedLocale} messages={messages} />
        <main className="flex-1">{children}</main>
        <Footer locale={typedLocale} messages={messages} />
      </body>
    </html>
  );
}
