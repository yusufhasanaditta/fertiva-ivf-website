import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { OpeningTracker } from "@/components/sections/OpeningTracker";
import { WhyUs } from "@/components/sections/WhyUs";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Icon } from "@/components/ui/Icon";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const a = getDict(lang).pages.about;
  return pageMeta(lang, "/about", a.title, a.sub);
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const a = t.pages.about;

  return (
    <>
      <PageHero title={a.title} sub={a.sub} crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.about }]} />

      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow"><span className="h-px w-6 bg-navy-600" />{a.storyTitle}</span>
          {a.story.map((s) => <p key={s} className="mt-5 text-lg leading-relaxed text-ink/85">{s}</p>)}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="card p-6">
              <h2 className="font-bold text-navy-900">{a.missionTitle}</h2>
              <p className="mt-2 text-[15px] text-muted">{a.mission}</p>
            </div>
            <div className="card p-6">
              <h2 className="font-bold text-navy-900">{a.visionTitle}</h2>
              <p className="mt-2 text-[15px] text-muted">{a.vision}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src="/images/facility/reception.webp" alt={t.facility.zones[0].rooms[0].name} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 -left-4 w-48 overflow-hidden rounded-3xl border-4 border-cream shadow-lift sm:-left-10 sm:w-60">
            <div className="relative aspect-square">
              <Image src="/images/facility/embryology.webp" alt={t.facility.zones[2].rooms[0].name} fill sizes="240px" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-sky-50 py-24">
        <div className="container-x">
          <h2 className="h-section text-center">{a.valuesTitle}</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <TiltCard className="card rounded-3xl p-7">
                  <span className="grid size-12 place-items-center rounded-xl bg-navy-800 text-white"><Icon name={v.icon} className="size-6" /></span>
                  <h3 className="mt-6 text-lg font-bold text-navy-900">{v.title}</h3>
                  <p className="mt-2 text-[15px] text-muted">{v.text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-navy-900 py-20">
        <div className="container-x relative">
          <h2 className="h-section mb-14 !text-white">{a.timelineTitle}</h2>
          <OpeningTracker stages={t.opening.stages} current={site.currentStage} labels={t.opening} />
        </div>
      </section>

      <WhyUs t={t} />
      <CtaBand locale={lang} t={t} />
    </>
  );
}
