import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { BookingForm } from "@/components/forms/BookingForm";
import { Reveal } from "@/components/ui/Reveal";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/book">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const b = getDict(lang).pages.book;
  return pageMeta(lang, "/book", b.title, b.sub);
}

export default async function Book({ params, searchParams }: PageProps<"/[lang]/book">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const b = t.pages.book;
  const treatments = t.treatments.map((x) => x.title);
  const form = <BookingForm locale={lang} f={t.form} treatments={treatments} />;

  return (
    <>
      <PageHero eyebrow={t.cta.eyebrow} title={b.title} sub={b.sub} crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.book }]} />
      <section className="container-x grid gap-10 pb-24 pt-4 lg:grid-cols-[1.5fr_1fr]">
        <Reveal className="card p-6 sm:p-10">
          <Suspense fallback={form}>
            <PreselectedForm searchParams={searchParams} lang={lang} />
          </Suspense>
        </Reveal>
        <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
          <div className="grain relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white">
            <h2 className="text-2xl font-bold">{b.whyTitle}</h2>
            <ol className="mt-8 space-y-7">
              {b.why.map((w, i) => (
                <li key={w.title} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush-300 font-bold text-navy-900">{i + 1}</span>
                  <span>
                    <span className="block font-semibold">{w.title}</span>
                    <span className="text-sm text-sky-200/85">{w.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>
    </>
  );
}

/** Reads ?treatment=<slug> at request time so the rest of the page can be prerendered. */
async function PreselectedForm({ searchParams, lang }: { searchParams: PageProps<"/[lang]/book">["searchParams"]; lang: "en" | "bn" }) {
  const t = getDict(lang);
  const sp = await searchParams;
  const slug = typeof sp.treatment === "string" ? sp.treatment : undefined;
  const preselect = t.treatments.find((x) => x.slug === slug)?.title;
  return <BookingForm locale={lang} f={t.form} treatments={t.treatments.map((x) => x.title)} defaultTreatment={preselect} />;
}
