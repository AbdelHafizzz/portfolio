import type { Locale } from "@/lib/locale";

type Bilingual = Record<Locale, string>;

export type LanguageEntry = {
  name: Bilingual;
  level: Bilingual;
  value: number;
};

export const languages: LanguageEntry[] = [
  {
    name: { en: "Arabic", ar: "العربية" },
    level: { en: "Native", ar: "اللغة الأم" },
    value: 100,
  },
  {
    name: { en: "English", ar: "الإنجليزية" },
    level: { en: "Fluent", ar: "طلاقة" },
    value: 90,
  },
  {
    name: { en: "French", ar: "الفرنسية" },
    level: { en: "Intermediate", ar: "متوسّط" },
    value: 55,
  },
];
