export const locales = ["ja", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ja";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  ja: () => import("@/dictionaries/ja.json").then((m) => m.default),
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
};

export interface Dictionary {
  title: string;
  description: string;
  currentTime: string;
  locale: string;
  revalidateNote: string;
  switchLocale: string;
}

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
