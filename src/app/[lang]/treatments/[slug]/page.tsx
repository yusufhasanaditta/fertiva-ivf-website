import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Info } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { TreatmentGrid } from "@/components/sections/TreatmentGrid";
import { BookingForm } from "@/components/forms/BookingForm";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { getDict, hasLocale, href, locales } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { en } from "@/content/en";

export function generateStaticParams() {
  return locales.flatMap((lang) => en.treatments.map((tr) => ({ lang, slug: tr.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/treatments/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const tr = getDict(lang).treatments.find((x) => x.slug === slug);
  return tr ? pageMeta(lang, `/treatments/${slug}`, tr.title, tr.short) : {};
}

export default async function TreatmentPage({ params }: PageProps<"/[lang]/treatments/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const tr = t.treatments.find((x) => x.slug === slug);
  if (!tr) notFound();
  const tp = t.treatmentPage;

  return (
    <>
      <PageHero
        eyebrow={tp.eyebrow}
        title={tr.title}
        sub={tr.short}
        crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.treatments, href: href(lang, "/treatments") }, { label: tr.title }]}
      />

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_400px]">
        <div className="min-w-0">
          <Reveal>
            <div className="flex items-start gap-5">
              <span className="hidden size-16 shrink-0 place-items-center rounded-2xl bg-navy-800 text-white shadow-lift sm:grid">
                <Icon name={tr.icon} className="size-8" />
              </span>
              <div>
                <h2 className="text-2xl font-bold text-navy-900">{tp.whatIs}</h2>
                <p className="mt-3 text-lg leading-relaxed text-ink/85">{tr.intro}</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-14">
            <h2 className="text-2xl font-bold text-navy-900">{tp.whoFor}</h2>
            <ul className="mt-5 grid gap-3">
              {tr.forWho.map((w) => (
                <li key={w} className="flex gap-3 rounded-2xl bg-white p-4 shadow-soft">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-navy-600" aria-hidden />
                  <span className="text-ink/85">{w}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-14">
            <h2 className="text-2xl font-bold text-navy-900">{tp.process}</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {tr.steps.map((s, i) => (
                <li key={s.title} className="card relative overflow-hidden p-6">
                  <span aria-hidden className="absolute right-4 top-2 font-display text-6xl font-bold text-sky-100">{i + 1}</span>
                  <h3 className="relative font-bold text-navy-900">{s.title}</h3>
                  <p className="relative mt-2 text-[15px] text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="mt-14 rounded-3xl bg-gradient-to-br from-blush-100 to-sky-50 p-7">
            <h2 className="text-2xl font-bold text-navy-900">{tp.expect}</h2>
            <p className="mt-3 leading-relaxed text-ink/85">{tr.expect}</p>
            <p className="mt-5 flex gap-2 text-sm text-muted">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
              {tp.note}
            </p>
          </Reveal>

          <Reveal className="mt-14">
            <h2 className="mb-6 text-2xl font-bold text-navy-900">{tp.faq}</h2>
            <FaqAccordion items={tr.faqs} />
          </Reveal>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6 sm:p-7">
            <h2 className="text-xl font-bold text-navy-900">{tp.ctaTitle}</h2>
            <p className="mb-5 mt-2 text-sm text-muted">{tp.ctaSub}</p>
            <BookingForm locale={lang} f={t.form} treatments={t.treatments.map((x) => x.title)} variant="quick" />
          </div>
          <Link href={href(lang, "/patient-journey")} className="mt-4 block rounded-2xl bg-navy-800 p-5 text-white transition-colors hover:bg-navy-700">
            <span className="text-sm opacity-80">{t.journey.eyebrow}</span>
            <span className="block font-semibold">{t.journey.title} →</span>
          </Link>
        </aside>
      </div>

      <section className="bg-sky-50 py-20">
        <div className="container-x">
          <h2 className="h-section mb-10">{tp.related}</h2>
          <TreatmentGrid locale={lang} t={t} exclude={tr.slug} limit={3} />
        </div>
      </section>
    </>
  );
}
