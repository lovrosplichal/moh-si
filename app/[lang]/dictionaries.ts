import "server-only";

const dictionaries = {
  sl: () => import("./dictionaries/sl.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
  de: () => import("./dictionaries/de.json").then((m) => m.default),
  it: () => import("./dictionaries/it.json").then((m) => m.default),
};

const industryDictionaries = {
  sl: () => import("./dictionaries/industries-sl.json").then((m) => m.default),
  en: () => import("./dictionaries/industries-en.json").then((m) => m.default),
  de: () => import("./dictionaries/industries-de.json").then((m) => m.default),
  it: () => import("./dictionaries/industries-it.json").then((m) => m.default),
};

const imageDictionaries = {
  sl: () => import("./dictionaries/images-sl.json").then((m) => m.default),
  en: () => import("./dictionaries/images-en.json").then((m) => m.default),
  de: () => import("./dictionaries/images-de.json").then((m) => m.default),
  it: () => import("./dictionaries/images-it.json").then((m) => m.default),
};

export const LOCALES = ["sl", "en", "de", "it"] as const;
export const DEFAULT_LOCALE = "sl";

export type Locale = keyof typeof dictionaries;

export const hasLocale = (locale: string): locale is Locale =>
  locale in dictionaries;

export const getDictionary = async (locale: Locale) => dictionaries[locale]();

export const getIndustryDictionary = async (locale: Locale) =>
  industryDictionaries[locale]();

export const getImageDictionary = async (locale: Locale) =>
  imageDictionaries[locale]();

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
export type IndustryDictionary = Awaited<ReturnType<typeof getIndustryDictionary>>;
export type ImageDictionary = Record<string, string>;

/** Resolve a localized alt for an image path like "/img/galerija/galerija_4.webp". */
export function imgAlt(src: string, imgDict: ImageDictionary): string {
  const key = src.split("/").pop()?.replace(/\.(webp|jpg|jpeg|png)$/i, "") ?? "";
  return imgDict[key] ?? "";
}

const homeDictionaries = {
  sl: () => import("./dictionaries/home-sl.json").then((m) => m.default),
  en: () => import("./dictionaries/home-en.json").then((m) => m.default),
  de: () => import("./dictionaries/home-de.json").then((m) => m.default),
  it: () => import("./dictionaries/home-it.json").then((m) => m.default),
};

export const getHomeDictionary = async (locale: Locale) => homeDictionaries[locale]();
