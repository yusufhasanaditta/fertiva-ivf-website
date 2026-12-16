import type { MetadataRoute } from "next";
import { en } from "@/content/en";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/treatments", "/patient-journey", "/facility", "/team", "/fertility-guide", "/faq", "/contact", "/book", "/privacy", "/terms",
    ...en.treatments.map((t) => `/treatments/${t.slug}`),
    ...en.articles.map((a) => `/fertility-guide/${a.slug}`),
  ];
  return paths.map((p) => ({
    url: `${site.url}/en${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8,
    alternates: { languages: { en: `${site.url}/en${p}`, bn: `${site.url}/bn${p}` } },
  }));
}
