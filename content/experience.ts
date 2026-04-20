import type { Locale } from "@/lib/locale";

type Bilingual = Record<Locale, string>;
type BilingualList = Record<Locale, string[]>;

export type ExperienceItem = {
  role: Bilingual;
  company: Bilingual;
  location: Bilingual;
  period: Bilingual;
  bullets: BilingualList;
};

export const experience: ExperienceItem[] = [
  {
    role: {
      en: "Senior Frontend Developer",
      ar: "مطوّر واجهات أول",
    },
    company: { en: "Hotelmap", ar: "Hotelmap" },
    location: { en: "Remote", ar: "عن بُعد" },
    period: { en: "2023 — Present", ar: "2023 — حتى الآن" },
    bullets: {
      en: [
        "Leading frontend development on AI-driven products using React and Next.js with dynamically generated JSON-rendered components.",
        "Designing a sophisticated frontend architecture that supports complex, streaming user experiences at scale.",
        "Integrating advanced AI prompts into UI flows for dynamic content generation.",
        "Ensuring performance and scalability through optimised patterns and rigorous testing.",
        "Collaborating cross-functionally with backend, AI and product teams to ship robust solutions.",
      ],
      ar: [
        "قيادة تطوير الواجهات في منتجات تعتمد على الذكاء الاصطناعي باستخدام React و Next.js مع مكوّنات تُبنى ديناميكيًا من JSON.",
        "تصميم هندسة واجهات متقدّمة تدعم تجارب تفاعلية ومتدفّقة على نطاق واسع.",
        "دمج توجيهات الذكاء الاصطناعي داخل تدفّقات الواجهة لتوليد محتوى ديناميكي.",
        "ضمان الأداء وقابلية التوسّع عبر أنماط محسّنة واختبارات دقيقة.",
        "التعاون مع فرق الخادم والذكاء الاصطناعي والمنتج لتسليم حلول متكاملة.",
      ],
    },
  },
  {
    role: {
      en: "Senior Software Developer",
      ar: "مطوّر برمجيات أول",
    },
    company: { en: "Creoshift", ar: "Creoshift" },
    location: { en: "Lebanon — Remote", ar: "لبنان — عن بُعد" },
    period: { en: "2021 — 2023", ar: "2021 — 2023" },
    bullets: {
      en: [
        "Built responsive web and cross-platform mobile apps with React, React Native and Next.js.",
        "Implemented complex interactive UI components that lifted engagement and responsiveness.",
        "Improved performance through careful refactoring, debugging and code profiling.",
        "Worked closely with designers, PMs, backend engineers and QA as part of Agile teams.",
        "Participated actively in stand-ups, sprint planning, retrospectives and code reviews.",
      ],
      ar: [
        "بناء تطبيقات ويب وهواتف متجاوبة باستخدام React و React Native و Next.js.",
        "تنفيذ مكوّنات واجهة تفاعلية معقّدة حسّنت استجابة التطبيق ومعدّل التفاعل.",
        "تحسين الأداء عبر إعادة هيكلة وتحليل الشيفرة وتصحيح الأخطاء.",
        "العمل عن قرب مع المصمّمين ومديري المنتج ومطوّري الخادم وفريق الاختبار ضمن Agile.",
        "المشاركة الفعّالة في الاجتماعات اليوميّة وتخطيط السبرينت والمراجعات.",
      ],
    },
  },
  {
    role: {
      en: "Full Stack Developer",
      ar: "مطوّر ويب متكامل",
    },
    company: { en: "Freelance", ar: "عمل حرّ" },
    location: { en: "Remote", ar: "عن بُعد" },
    period: { en: "2020 — 2021", ar: "2020 — 2021" },
    bullets: {
      en: [
        "Delivered responsive, client-driven web applications using React and Node.js.",
        "Built robust RESTful APIs, handled data persistence with MongoDB and implemented authentication/authorisation.",
        "Independently managed full project lifecycles end-to-end, from scope to launch.",
      ],
      ar: [
        "تسليم تطبيقات ويب متجاوبة مبنيّة على React و Node.js حسب متطلّبات العملاء.",
        "بناء واجهات REST متينة، وإدارة البيانات عبر MongoDB، وتطبيق حلول المصادقة والصلاحيات.",
        "إدارة دورة حياة المشاريع بالكامل من التخطيط إلى الإطلاق.",
      ],
    },
  },
  {
    role: {
      en: "Software Developer",
      ar: "مطوّر برمجيات",
    },
    company: { en: "Navybits", ar: "Navybits" },
    location: { en: "Lebanon", ar: "لبنان" },
    period: { en: "2018 — 2020", ar: "2018 — 2020" },
    bullets: {
      en: [
        "Contributed to web development projects using React.js.",
        "Developed engaging HTML5 games with the Phaser framework.",
        "Enhanced UX by integrating animations, audio/visual assets and interactive features.",
      ],
      ar: [
        "المساهمة في مشاريع ويب باستخدام React.js.",
        "تطوير ألعاب HTML5 تفاعليّة بإطار عمل Phaser.",
        "تحسين تجربة المستخدم عبر دمج الحركات والعناصر الصوتية والبصرية والتفاعلية.",
      ],
    },
  },
];
