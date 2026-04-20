import type { Locale } from "@/lib/locale";

type Bilingual = Record<Locale, string>;

export type SkillGroup = {
  title: Bilingual;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: { en: "Languages", ar: "لغات البرمجة" },
    items: ["TypeScript", "JavaScript"],
  },
  {
    title: { en: "Frameworks & Libraries", ar: "أطر العمل والمكتبات" },
    items: ["React.js", "Next.js", "React Native"],
  },
  {
    title: { en: "Technologies", ar: "التقنيات" },
    items: ["RESTful APIs", "JSON", "Node.js", "Express", "MongoDB"],
  },
  {
    title: { en: "Tools & Platforms", ar: "الأدوات والمنصّات" },
    items: ["Git", "Version Control", "Agile"],
  },
  {
    title: { en: "Practices", ar: "الممارسات" },
    items: [
      "Responsive Design",
      "Performance",
      "UI / UX Best Practices",
      "Mobile-First",
    ],
  },
];
