import type { Locale } from "./config";
import type enMessages from "./messages/en.json";

export type UiDictionary = typeof enMessages;
export type PromptTemplate = UiDictionary["promptTemplate"];

const dictionaryLoaders: Record<Locale, () => Promise<UiDictionary>> = {
  en: () => import("./messages/en.json").then((mod) => mod.default),
  "zh-CN": () => import("./messages/zh-CN.json").then((mod) => mod.default),
  "zh-TW": () => import("./messages/zh-TW.json").then((mod) => mod.default),
  ja: () => import("./messages/ja.json").then((mod) => mod.default),
  ko: () => import("./messages/ko.json").then((mod) => mod.default),
  es: () => import("./messages/es.json").then((mod) => mod.default),
  fr: () => import("./messages/fr.json").then((mod) => mod.default),
  de: () => import("./messages/de.json").then((mod) => mod.default),
};

export async function getDictionary(locale: Locale): Promise<UiDictionary> {
  return dictionaryLoaders[locale]();
}
