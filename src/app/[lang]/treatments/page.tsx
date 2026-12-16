import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { TreatmentGrid } from "@/components/sections/TreatmentGrid";
import { JourneySteps } from "@/components/sections/JourneySteps";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/treatments">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDict(lang);
  return pageMeta(lang, "/treatments", t.treatmentsSection.title, t.treatmentsSection.sub);
}

export default async function Treatments({ params }: PageProps<"/[lang]/treatments">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <>
      <PageHero
        eyebrow={t.treatmentsSection.eyebrow}
        title={t.treatmentsSection.title}
        sub={t.treatmentsSection.sub}
        crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.treatments }]}
      />
      <section className="container-x py-20"><TreatmentGrid locale={lang} t={t} /></section>
      <section className="bg-sky-50 py-24">
        <div className="container-x">
          <SectionHeading eyebrow={t.journey.eyebrow} title={t.journey.title} sub={t.journey.sub} />
          <div className="mt-16"><JourneySteps steps={t.journey.steps} stepLabel={t.common.step} /></div>
        </div>
      </section>
      <CtaBand locale={lang} t={t} />
    </>
  );
}
