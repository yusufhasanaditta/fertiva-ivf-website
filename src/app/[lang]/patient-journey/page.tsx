import { notFound } from "next/navigation";
import { ClipboardCheck, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { JourneySteps } from "@/components/sections/JourneySteps";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/patient-journey">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const j = getDict(lang).pages.journey;
  return pageMeta(lang, "/patient-journey", j.title, j.sub);
}

export default async function Journey({ params }: PageProps<"/[lang]/patient-journey">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const j = t.pages.journey;
  return (
    <>
      <PageHero eyebrow={t.journey.eyebrow} title={j.title} sub={j.sub} crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.journey }]} />
      <section className="container-x py-20">
        <JourneySteps steps={t.journey.steps} stepLabel={t.common.step} />
      </section>
      <section className="container-x grid gap-6 pb-8 lg:grid-cols-2">
        <Reveal className="card p-8 sm:p-10">
          <span className="grid size-12 place-items-center rounded-xl bg-sky-100 text-navy-800"><ClipboardCheck className="size-6" aria-hidden /></span>
          <h2 className="mt-6 text-2xl font-bold text-navy-900">{j.checklistTitle}</h2>
          <ul className="mt-6 space-y-3">
            {j.checklist.map((c, i) => (
              <li key={c} className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-navy-800 text-xs font-bold text-white">{i + 1}</span>
                <span className="text-ink/85">{c}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="grain relative overflow-hidden rounded-3xl bg-gradient-to-br from-blush-200 to-blush-100 p-8 sm:p-10">
          <span className="grid size-12 place-items-center rounded-xl bg-white text-navy-800"><HeartHandshake className="size-6" aria-hidden /></span>
          <h2 className="mt-6 text-2xl font-bold text-navy-900">{j.supportTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-900/80">{j.support}</p>
        </Reveal>
      </section>
      <CtaBand locale={lang} t={t} />
    </>
  );
}
