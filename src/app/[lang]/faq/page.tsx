import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { whatsappLink } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const f = getDict(lang).pages.faq;
  return pageMeta(lang, "/faq", f.title, f.sub);
}

export default async function Faq({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const all = t.faqs.flatMap((c) => c.items);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: all.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  };
  return (
    <>
      <PageHero eyebrow={t.nav.faq} title={t.pages.faq.title} sub={t.pages.faq.sub} crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.faq }]} />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[240px_1fr]">
        <nav aria-label="FAQ categories" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col">
            {t.faqs.map((c, i) => (
              <li key={c.cat}>
                <a href={`#cat-${i}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-navy-800 shadow-soft hover:bg-sky-100">{c.cat}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-12">
          {t.faqs.map((c, i) => (
            <Reveal key={c.cat}>
              <section id={`cat-${i}`} className="scroll-mt-28">
                <h2 className="mb-5 text-2xl font-bold text-navy-900">{c.cat}</h2>
                <FaqAccordion items={c.items} />
              </section>
            </Reveal>
          ))}
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{t.common.whatsapp}</a>
            <Link href={href(lang, "/contact")} className="btn btn-ghost">{t.pages.faq.ask}</Link>
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
