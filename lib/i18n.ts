import "server-only";

import enMessages from "@/messages/en.json";
import arMessages from "@/messages/ar.json";
import type { Locale } from "./locale";

export type Messages = typeof enMessages;

const dictionaries: Record<Locale, Messages> = {
  en: enMessages,
  ar: arMessages as Messages,
};

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}
