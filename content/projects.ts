import type { Locale } from "@/lib/locale";

type Bilingual = Record<Locale, string>;
type BilingualList = Record<Locale, string[]>;

export type ProjectKind = "app" | "web";

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: Bilingual;
  description: Bilingual;
  about: BilingualList;
  screenshots: string[];
  url?: string;
  tech: string[];
};

export const apps: Project[] = [
  {
    slug: "prayer-buddy",
    kind: "app",
    title: { en: "Prayer Buddy", ar: "صديق الصلاة" },
    description: {
      en: "A cross-platform Islamic companion app — prayer times, Qibla, Quran, Azkar, Tasbih and more, built with Expo and React Native.",
      ar: "تطبيق إسلامي مرافق للعبادة اليومية — مواقيت الصلاة، القبلة، القرآن، الأذكار والمسبحة، مبنيّ بـ Expo وReact Native.",
    },
    about: {
      en: [
        "Prayer Buddy is a cross-platform Expo and React Native Islamic companion app for daily worship. It delivers prayer times with notifications, a Qibla finder, and Quran reading with bookmarks and last-read tracking.",
        "It also includes Azkar (daily remembrances), a Tasbih counter, and a library of books and videos for ongoing learning.",
        "Rounded out with progress and streak tracking, multi-language onboarding, and location-based personalization to keep the experience close to each user's routine.",
      ],
      ar: [
        "Prayer Buddy هو تطبيق إسلامي مرافق للعبادة اليومية يعمل عبر منصات متعددة باستخدام Expo وReact Native. يوفّر مواقيت الصلاة مع تنبيهات، وبوصلة لتحديد اتجاه القبلة، وميزة قراءة القرآن الكريم مع حفظ العلامات وتتبّع آخر موضع للقراءة.",
        "كما يضمّ الأذكار اليومية، ومسبحة رقمية، ومكتبة تحتوي على كتب ومقاطع فيديو لمواصلة التعلّم.",
        "ويكتمل التطبيق بميزات تتبّع التقدم وسلاسل الاستمرارية (streaks)، ودعم عدة لغات عند البدء، إضافةً إلى تخصيص المحتوى بناءً على الموقع لتقريب التجربة من روتين كل مستخدم.",
      ],
    },
    screenshots: [
      "/projects/prayer-buddy/1.jpeg",
      "/projects/prayer-buddy/2.jpeg",
      "/projects/prayer-buddy/3.jpeg",
      "/projects/prayer-buddy/4.jpeg",
      "/projects/prayer-buddy/5.jpeg",
      "/projects/prayer-buddy/6.jpeg",
      "/projects/prayer-buddy/7.jpeg",
      "/projects/prayer-buddy/8.jpeg",
      "/projects/prayer-buddy/9.jpeg",
      "/projects/prayer-buddy/10.jpeg",
      "/projects/prayer-buddy/11.jpeg",
      "/projects/prayer-buddy/12.jpeg",
      "/projects/prayer-buddy/13.jpeg",
    ],
    tech: ["React Native", "Expo", "TypeScript"],
  },
  {
    slug: "geek-express",
    kind: "app",
    title: { en: "Geek Express", ar: "Geek Express" },
    description: {
      en: "MENA's first online school for K-12 tech — an accredited coding curriculum delivered through a parent-friendly app.",
      ar: "أوّل مدرسة إلكترونية في الشرق الأوسط لتعليم التقنية من الروضة حتى الثانوية، عبر تطبيق سهل للأهل ومحفّز للطلاب.",
    },
    about: {
      en: [
        "Geek Express is the first MENA-focused online school offering a K-12 accredited tech curriculum through a frictionless journey that guarantees convenience for parents and engagement for students.",
        "Across Dubai, Riyadh and Beirut, the platform equips youth around the world — and the MENA region in particular — with the skills needed for the future job market.",
        "With the Geek Express app, following a child's coding journey is effortless: parents can enrol kids in the latest in-demand programming courses, and track their classes and projects from one place.",
      ],
      ar: [
        "تُعدّ Geek Express أول مدرسة إلكترونية في منطقة الشرق الأوسط وشمال أفريقيا تقدّم منهجًا تقنيًا معتمدًا من مرحلة الروضة حتى الصف الثاني عشر، من خلال تجربة سهلة وسلسة تضمن راحة الأهالي وتفاعل الطلاب.",
        "ومن خلال تواجدها في دبي والرياض وبيروت، تعمل على تمكين الشباب في المنطقة والعالم بالمهارات اللازمة لمواكبة وظائف المستقبل.",
        "ومع تطبيق Geek Express، أصبح من السهل متابعة رحلة تعلّم البرمجة. يمكنك تسجيل أطفالك في أحدث دورات البرمجة المطلوبة، ومتابعة حصصهم ومشاريعهم بكل سهولة.",
      ],
    },
    screenshots: [
      "/projects/geek-express/1.webp",
      "/projects/geek-express/2.webp",
      "/projects/geek-express/3.webp",
      "/projects/geek-express/4.webp",
      "/projects/geek-express/5.webp",
      "/projects/geek-express/6.webp",
      "/projects/geek-express/7.webp",
    ],
    tech: ["React Native", "TypeScript"],
  },
  {
    slug: "feel22",
    kind: "app",
    title: { en: "Feel22", ar: "Feel22" },
    description: {
      en: "An online beauty marketplace with 20,000+ products from top brands across Lebanon, Iraq and Egypt.",
      ar: "متجر إلكتروني للجمال يضمّ أكثر من 20,000 منتج من أشهر العلامات التجارية في لبنان والعراق ومصر.",
    },
    about: {
      en: [
        "Feel22 is the ultimate beauty destination for online shopping — over 20,000 products from the world's leading brands, all in one app.",
        "Currently available in Lebanon, Iraq and Egypt, with seamless browsing, secure checkout and fast local delivery.",
      ],
      ar: [
        "Feel22 هو وجهتك المثالية للتسوّق الإلكتروني لكل ما يخص الجمال — أكثر من 20,000 منتج تجميلي من أشهر العلامات التجارية في تطبيق واحد.",
        "متوفر الآن في لبنان والعراق ومصر، مع تجربة تصفّح سلسة، ودفع آمن، وتوصيل سريع داخل كل سوق.",
      ],
    },
    screenshots: [
      "/projects/feel-22/1.webp",
      "/projects/feel-22/2.webp",
      "/projects/feel-22/3.webp",
      "/projects/feel-22/4.webp",
      "/projects/feel-22/5.webp",
      "/projects/feel-22/6.webp",
      "/projects/feel-22/7.webp",
    ],
    tech: ["React Native", "TypeScript"],
  },
];

export const websites: Project[] = [
  {
    slug: "faith-buddy",
    kind: "web",
    title: {
      en: "Faith Buddy",
      ar: "رفيق الإيمان",
    },
    description: {
      en: "A mentorship platform for new Muslims — pairing them with qualified guides through structured learning, community spaces and live video sessions.",
      ar: "منصّة إرشاد للمسلمين الجدد — تربطهم بمرشدين مؤهّلين عبر تعلّم منظّم ومساحات مجتمعية وجلسات فيديو مباشرة.",
    },
    about: {
      en: [
        "Faith Buddy is a comprehensive digital mentorship platform designed to support individuals who have recently embraced Islam, bridging the gap between conversion and community integration through structured guidance, educational resources and personal mentorship.",
        "It intelligently matches new Muslims with qualified mentors based on language, timezone and interests, so every relationship starts on common ground.",
        "The experience includes a personal dashboard, interactive learning tools, community spaces and built-in video conferencing — everything needed for a seamless spiritual journey in one place.",
      ],
      ar: [
        "رفيق الإيمان هي منصّة إرشاد رقمية شاملة مُصمَّمة لدعم الأشخاص الذين اعتنقوا الإسلام حديثًا، وتسدّ الفجوة بين اعتناق الإسلام والاندماج المجتمعي من خلال توجيه منظّم، وموارد تعليمية، وإرشاد شخصي.",
        "تُجري المنصّة مطابقة ذكية بين المسلمين الجدد والمرشدين المؤهّلين بناءً على اللغة والمنطقة الزمنية والاهتمامات، لتنطلق كل علاقة من أرضية مشتركة.",
        "تشمل التجربة لوحة تحكّم شخصية، وأدوات تعلّم تفاعلية، ومساحات مجتمعية، ومؤتمرات فيديو مدمجة — كل ما يلزم لرحلة روحية سلسة في مكان واحد.",
      ],
    },
    screenshots: [
      "/projects/faith-buddy/1.png",
      "/projects/faith-buddy/2.png",
      "/projects/faith-buddy/3.png",
      "/projects/faith-buddy/4.png",
      "/projects/faith-buddy/5.png",
      "/projects/faith-buddy/6.png",
      "/projects/faith-buddy/7.png",
      "/projects/faith-buddy/8.png",
      "/projects/faith-buddy/8-1.png",
      "/projects/faith-buddy/9.png",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind", "WebRTC"],
  },
  {
    slug: "auto-vista",
    kind: "web",
    title: {
      en: "Auto Vista",
      ar: "Auto Vista",
    },
    description: {
      en: "A modern car-rental booking platform — browse, compare and reserve vehicles with a searchable catalog, favorites and booking tracking.",
      ar: "منصّة حديثة لحجز تأجير السيارات — تصفّح السيارات ومقارنتها وحجزها عبر كتالوج قابل للبحث، مع المفضّلة وتتبّع الحجوزات.",
    },
    about: {
      en: [
        "Auto Vista is a modern car-rental booking platform that lets users browse, compare and reserve vehicles entirely online — no calls, no paperwork, just a clean booking flow.",
        "The site features a searchable car catalog with detailed specs and pricing, customer favorites management, and live booking tracking from confirmation to return.",
        "From browsing available cars to comparing models and completing a rental, the platform provides a seamless experience for managing every car-rental need in one place.",
      ],
      ar: [
        "Auto Vista هي منصّة حديثة لحجز تأجير السيارات تتيح للمستخدمين تصفّح المركبات ومقارنتها وحجزها بالكامل عبر الإنترنت — بدون مكالمات أو أوراق، فقط مسار حجز سلس.",
        "يضمّ الموقع كتالوج سيارات قابلًا للبحث مع مواصفات تفصيلية وأسعار، وإدارة لقائمة المفضّلة، وتتبّعًا مباشرًا للحجوزات من لحظة التأكيد وحتى الإرجاع.",
        "من تصفّح السيارات المتاحة إلى المقارنة بين الموديلات وإتمام عملية التأجير، توفّر المنصّة تجربة سلسة لإدارة جميع احتياجات تأجير السيارات في مكان واحد.",
      ],
    },
    screenshots: [
      "/projects/auto-vista/1.png",
      "/projects/auto-vista/2.png",
      "/projects/auto-vista/3.png",
      "/projects/auto-vista/4.png",
      "/projects/auto-vista/5.png",
      "/projects/auto-vista/6.png",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    slug: "ai-concierge",
    kind: "web",
    title: { en: "AI Concierge Platform", ar: "منصّة ذكاء اصطناعي للفنادق" },
    description: {
      en: "A streaming AI concierge for hotels — dynamic, JSON-rendered UIs that adapt to guest intent.",
      ar: "مساعد ذكيّ متدفّق للفنادق — واجهات ديناميكية تُبنى من JSON وتتكيّف مع نية الزائر.",
    },
    about: {
      en: [
        "A production AI concierge that streams responses to hotel guests and renders dynamic, JSON-described UIs on the fly — cards, forms, maps and room-service flows assembled at runtime.",
        "The frontend architecture turns model output into React trees with strong type guarantees, so non-technical teams can author new guest experiences without touching code.",
        "Every interaction is measurable end-to-end, feeding back into model quality reviews and UX experiments.",
      ],
      ar: [
        "مساعد ذكيّ قيد الإنتاج يبثّ الردود لضيوف الفنادق ويُولّد واجهات ديناميكية مبنيّة من JSON على الفور — بطاقات ونماذج وخرائط ومسارات خدمة غرف تُركَّب أثناء التشغيل.",
        "تحوّل بنية الواجهة مخرجات النموذج إلى أشجار React مع ضمانات نوعيّة قوية، ما يتيح لفرق غير تقنيّة تصميم تجارب جديدة دون الحاجة إلى الكود.",
        "كل تفاعل قابل للقياس من البداية إلى النهاية، ويُغذّي مراجعات جودة النموذج وتجارب تحسين الواجهة.",
      ],
    },
    screenshots: [
      "/projects/site-placeholder-1.svg",
      "/projects/site-placeholder-2.svg",
      "/projects/site-placeholder-3.svg",
    ],
    url: "https://example.com",
    tech: ["Next.js", "TypeScript", "Tailwind", "AI"],
  },
  {
    slug: "saas-dashboard",
    kind: "web",
    title: { en: "SaaS Dashboard", ar: "لوحة تحكّم SaaS" },
    description: {
      en: "A data-dense admin dashboard with real-time charts and role-based access.",
      ar: "لوحة تحكّم إدارية غنيّة بالبيانات مع رسوم بيانية لحظية وصلاحيات متعدّدة الأدوار.",
    },
    about: {
      en: [
        "A data-dense operations dashboard for a multi-tenant SaaS, built to surface the few signals that matter in a sea of metrics.",
        "Real-time charts stream from an event pipeline, with virtualised tables and command-palette navigation keeping the UI responsive even with millions of rows.",
        "Role-based access controls scope what each team member sees down to the widget level, matching the product's permissions model.",
      ],
      ar: [
        "لوحة عمليات غنيّة بالبيانات لمنتج SaaS متعدّد المستأجرين، مُصمَّمة لإظهار الإشارات القليلة المهمّة وسط بحر من المقاييس.",
        "الرسوم البيانية اللحظيّة تُبثّ عبر خطّ أحداث، مع جداول افتراضية وتنقّل عبر لوحة أوامر للحفاظ على استجابة الواجهة حتى مع ملايين الصفوف.",
        "صلاحيات الوصول المبنيّة على الأدوار تحدّد ما يراه كل عضو في الفريق حتى على مستوى كل مكوّن، بما يتطابق مع نظام الصلاحيات في المنتج.",
      ],
    },
    screenshots: [
      "/projects/site-placeholder-2.svg",
      "/projects/site-placeholder-3.svg",
      "/projects/site-placeholder-1.svg",
    ],
    tech: ["Next.js", "React", "Node.js"],
  },
  {
    slug: "ecommerce-storefront",
    kind: "web",
    title: { en: "E-commerce Storefront", ar: "واجهة متجر إلكتروني" },
    description: {
      en: "A fast, image-heavy storefront with edge caching and great Core Web Vitals.",
      ar: "واجهة متجر سريعة غنيّة بالصور مع تخزين مؤقّت على الحافّة وأداء ممتاز.",
    },
    about: {
      en: [
        "An image-heavy storefront optimised for Core Web Vitals — LCP well under a second on 4G, CLS effectively zero, and a hydration strategy that keeps interaction ready early.",
        "Edge caching and streaming SSR make category pages feel instant globally, while ISR keeps stock and pricing fresh without rebuilding the world.",
        "The checkout flow is minimal by design, with Stripe Payment Element for card, wallet and local payment methods in every market.",
      ],
      ar: [
        "واجهة متجر غنيّة بالصور مُحسَّنة لمؤشّرات Core Web Vitals — LCP أقل بكثير من ثانية على شبكة 4G، وCLS عمليًا صفر، مع استراتيجية هيدريشن تُبقي التفاعل جاهزًا مبكرًا.",
        "التخزين المؤقّت على الحافّة والعرض التدفّقي يجعلان صفحات الأقسام تبدو فوريّة حول العالم، فيما تُبقي ISR المخزون والأسعار محدّثة دون إعادة بناء كامل.",
        "تجربة الدفع مُبسَّطة عن قصد، مع Stripe Payment Element لدعم البطاقات والمحافظ وطرق الدفع المحليّة في كل سوق.",
      ],
    },
    screenshots: [
      "/projects/site-placeholder-3.svg",
      "/projects/site-placeholder-1.svg",
      "/projects/site-placeholder-2.svg",
    ],
    url: "https://example.com",
    tech: ["Next.js", "Tailwind", "Stripe"],
  },
];

export const allProjects: Project[] = [...apps, ...websites];

export function findProject(slug: string): Project | undefined {
  return allProjects.find((project) => project.slug === slug);
}
