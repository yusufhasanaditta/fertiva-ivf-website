import type { Metadata } from "next";
import type { Locale } from "./i18n";

/** Per-page metadata with canonical + language alternates. */
export function pageMeta(lang: Locale, path: string, title: string, description?: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { en: `/en${path}`, bn: `/bn${path}` },
    },
    openGraph: { title, description },
  };
}
