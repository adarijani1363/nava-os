import en from "@/messages/en.json";
import fa from "@/messages/fa.json";

export const translations = {
  en,
  fa,
};

export type TranslationKey = keyof typeof translations;

export function getTranslation(
  language: "en" | "fa"
) {
  return translations[language];
}