import { notFound } from "next/navigation";
import { GraduationCap, UserRound } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Icon } from "@/components/ui/Icon";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/team">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const p = getDict(lang).pages.team;
  return pageMeta(lang, "/team", p.title, p.sub);
}

export default async function Team({ params }: PageProps<"/[lang]/team">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const p = t.pages.team;
  const groups = [...new Set(t.team.roles.map((r) => r.group))];
  const fmt = (n: number) => n.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");

  return (
    <>
      <PageHero eyebrow={t.nav.team} title={p.title} sub={p.sub} crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.team }]} />
      <div className="container-x space-y-16 py-20">
        {groups.map((g) => (
          <section key={g}>
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-navy-600">{g}</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.team.roles.filter((r) => r.group === g).map((r, i) => (
                <Reveal key={r.title} delay={i * 0.06}>
                  <TiltCard className="card overflow-hidden rounded-3xl">
                    <div className="relative grid aspect-[4/3] place-items-center bg-gradient-to-br from-sky-100 via-sky-50 to-blush-100">
                      <UserRound className="size-20 text-navy-800/15" aria-hidden />
                      <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-xl bg-white text-navy-800 shadow-soft">
                        <Icon name={r.icon} className="size-5" />
                      </span>
                      <span className="absolute right-4 top-4 rounded-full bg-navy-800 px-3 py-1 text-xs font-bold text-white">× {fmt(r.count)}</span>
                      <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-blush-500">{t.common.joiningSoon}</span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-navy-900">{r.title}</h3>
                      <p className="mt-1 text-sm text-muted">{r.desc}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="container-x grid gap-6 pb-8 lg:grid-cols-2">
        <Reveal className="grain relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white sm:p-10">
          <GraduationCap className="size-10 text-blush-300" aria-hidden />
          <h2 className="mt-5 text-2xl font-bold">{p.trainingTitle}</h2>
          <ul className="mt-5 space-y-3 text-sky-200">
            {p.training.map((x) => <li key={x} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-blush-300" />{x}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="card p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-navy-900">{p.careersTitle}</h2>
          <p className="mt-4 text-lg text-muted">
            {p.careers} <a href={`mailto:${site.email}?subject=Career%20application`} className="font-semibold text-navy-700 underline underline-offset-4">{site.email}</a>.
          </p>
        </Reveal>
      </section>
      <CtaBand locale={lang} t={t} />
    </>
  );
}
