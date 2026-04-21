import type { Locale } from "@/lib/locale";

type Bilingual = Record<Locale, string>;

export type SkillGroup = {
  title: Bilingual;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: { en: "Languages", ar: "لغات البرمجة" },
    items: ["TypeScript", "JavaScript", "PHP"],
  },
  {
    title: { en: "Frameworks & Libraries", ar: "أطر العمل والمكتبات" },
    items: ["React.js", "Next.js", "React Native", "Angular"],
  },
  {
    title: { en: "Technologies", ar: "التقنيات" },
    items: [
      "RESTful APIs",
      "JSON",
      "Node.js",
      "Express",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    title: { en: "AI Engineering", ar: "هندسة الذكاء الاصطناعي" },
    items: [
      "LLM Integration",
      "Prompt Engineering",
      "Streaming Responses",
      "JSON-rendered UIs",
      "AI-assisted Development",
    ],
  },
  {
    title: { en: "Tools & Platforms", ar: "الأدوات والمنصّات" },
    items: ["Git", "Cursor", "Version Control", "Agile"],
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
