import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { FacilityZones } from "@/components/sections/FacilityZones";
import { CtaBand } from "@/components/sections/CtaBand";
import { MapBlock } from "@/components/sections/MapBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/facility">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const f = getDict(lang).pages.facility;
  return pageMeta(lang, "/facility", f.title, f.sub);
}

export default async function Facility({ params }: PageProps<"/[lang]/facility">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const f = t.pages.facility;
  return (
    <>
      <PageHero eyebrow={t.facilityPreview.eyebrow} title={f.title} sub={f.sub} crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.facility }]} />
      <section className="container-x py-16">
        <FacilityZones zones={t.facility.zones} note={t.common.renderNote} />
      </section>
      <section className="grain relative overflow-hidden bg-navy-900 py-24">
        <div aria-hidden className="absolute -right-32 top-0 size-96 rounded-full bg-navy-600/40 blur-3xl" />
        <div className="container-x relative">
          <SectionHeading title={f.techTitle} sub={f.techSub} light />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.facility.tech.map((x, i) => (
              <Reveal key={x.title} delay={(i % 4) * 0.06} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors hover:bg-white/[0.08]">
                <span className="grid size-12 place-items-center rounded-xl bg-blush-300 text-navy-900"><Icon name={x.icon} className="size-6" /></span>
                <h3 className="mt-5 font-bold text-white">{x.title}</h3>
                <p className="mt-2 text-sm text-sky-200/80">{x.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand locale={lang} t={t} />
      <section className="container-x pb-24"><MapBlock t={t} /></section>
    </>
  );
}
