import { en } from "@/content/en";
import { bn } from "@/content/bn";

export const locales = ["en", "bn"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type Dict = typeof en;

const dictionaries: Record<Locale, Dict> = { en, bn };

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const getDict = (locale: Locale): Dict => dictionaries[locale];

/** Prefix an internal path with the locale. */
export const href = (locale: Locale, path = "") =>
  `/${locale}${path === "/" ? "" : path}`;
