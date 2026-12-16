import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { OpeningTracker } from "@/components/sections/OpeningTracker";
import { TreatmentGrid } from "@/components/sections/TreatmentGrid";
import { JourneySteps } from "@/components/sections/JourneySteps";
import { WhyUs } from "@/components/sections/WhyUs";
import { FacilityPreview } from "@/components/sections/FacilityPreview";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { MapBlock } from "@/components/sections/MapBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { site } from "@/lib/site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const p = (path: string) => href(lang, path);

  const rooms = t.facility.zones.flatMap((z) => z.rooms);
  const pick = ["reception", "embryology", "consultation", "procedure-room", "cryostorage", "family-lounge", "ultrasound"];
  const gallery = pick.map((img) => rooms.find((r) => r.img === img)!).filter(Boolean);

  return (
    <>
      <Hero locale={lang} t={t} />

      <section className="grain relative overflow-hidden bg-navy-900 py-20 sm:py-24">
        <div aria-hidden className="absolute -top-40 right-0 size-[520px] rounded-full bg-navy-600/30 blur-3xl" />
        <div className="container-x relative">
          <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
            <SectionHeading eyebrow={t.opening.eyebrow} title={t.opening.title} align="left" light />
            <Reveal delay={0.1} className="lg:justify-self-end">
              <p className="max-w-md text-sky-200">{t.opening.sub}</p>
              <Link href={p("/book")} className="btn btn-light mt-6">{t.common.preRegister} <ArrowRight className="size-4" aria-hidden /></Link>
            </Reveal>
          </div>
          <OpeningTracker stages={t.opening.stages} current={site.currentStage} labels={t.opening} />
        </div>
      </section>

      <Highlights t={t} />

      <section className="bg-gradient-to-b from-sky-50 to-cream py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow={t.treatmentsSection.eyebrow} title={t.treatmentsSection.title} sub={t.treatmentsSection.sub} align="left" />
            <Reveal><Link href={p("/treatments")} className="btn btn-ghost shrink-0">{t.common.viewAll} <ArrowRight className="size-4" aria-hidden /></Link></Reveal>
          </div>
          <div className="mt-14"><TreatmentGrid locale={lang} t={t} limit={6} /></div>
        </div>
      </section>

      <section className="container-x py-24 sm:py-32">
        <SectionHeading eyebrow={t.journey.eyebrow} title={t.journey.title} sub={t.journey.sub} />
        <div className="mt-16"><JourneySteps steps={t.journey.steps} stepLabel={t.common.step} /></div>
      </section>

      <WhyUs t={t} />

      <section className="overflow-hidden py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow={t.facilityPreview.eyebrow} title={t.facilityPreview.title} sub={t.facilityPreview.sub} align="left" />
            <Reveal><Link href={p("/facility")} className="btn btn-primary shrink-0">{t.facilityPreview.cta} <ArrowRight className="size-4" aria-hidden /></Link></Reveal>
          </div>
          <div className="mt-14"><FacilityPreview items={gallery} note={t.common.renderNote} /></div>
        </div>
      </section>

      <section className="bg-sky-50 py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow={t.faqSection.eyebrow} title={t.faqSection.title} align="left" />
            <Reveal delay={0.1}><Link href={p("/faq")} className="btn btn-ghost mt-8">{t.faqSection.cta} <ArrowRight className="size-4" aria-hidden /></Link></Reveal>
          </div>
          <Reveal delay={0.1}>
            <FaqAccordion items={[...t.faqs[0].items.slice(0, 2), ...t.faqs[1].items, t.faqs[2].items[0]]} />
          </Reveal>
        </div>
      </section>

      <CtaBand locale={lang} t={t} />

      <section className="container-x pb-24 sm:pb-32">
        <MapBlock t={t} />
      </section>
    </>
  );
}
