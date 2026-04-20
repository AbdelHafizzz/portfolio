import type { Locale } from "@/lib/locale";

type Bilingual = Record<Locale, string>;

export const profile = {
  name: {
    en: "Abdel Hafiz Al Iaali",
    ar: "عبدالحفيظ الإيعالي",
  } satisfies Bilingual,
  role: {
    en: "Senior Frontend Developer",
    ar: "مطوّر واجهات أول",
  } satisfies Bilingual,
  location: {
    en: "Tripoli, Lebanon",
    ar: "طرابلس، لبنان",
  } satisfies Bilingual,
  email: "iaali.abdelhafiz@outlook.com",
  phone: "+96179181310",
  phoneDisplay: "+961 79 181 310",
  linkedin: "https://www.linkedin.com/in/abdelhafiziaali",
  linkedinHandle: "abdelhafiziaali",
  cv: "/cv/resume-2026.pdf",
};

export type Profile = typeof profile;
