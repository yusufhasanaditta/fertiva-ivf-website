import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { articleImage } from "@/lib/articles";

export async function generateMetadata({ params }: PageProps<"/[lang]/fertility-guide">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const l = getDict(lang).pages.learn;
  return pageMeta(lang, "/fertility-guide", l.title, l.sub);
}

export default async function Learn({ params }: PageProps<"/[lang]/fertility-guide">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const [first, ...rest] = t.articles;
  return (
    <>
      <PageHero eyebrow={t.nav.learn} title={t.pages.learn.title} sub={t.pages.learn.sub} crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.learn }]} />
      <section className="container-x py-16">
        <Reveal>
          <Link href={href(lang, `/fertility-guide/${first.slug}`)} className="group grid overflow-hidden rounded-[2rem] bg-white shadow-soft transition-shadow hover:shadow-lift md:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
              <Image src={articleImage(first.slug)} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="flex items-center gap-1.5 text-sm text-muted"><Clock className="size-4" aria-hidden />{first.minutes} {t.common.min}</p>
              <h2 className="mt-3 text-3xl font-bold text-navy-900">{first.title}</h2>
              <p className="mt-3 text-muted">{first.excerpt}</p>
              <span className="mt-6 font-semibold text-navy-700">{t.common.readMore} →</span>
            </div>
          </Link>
        </Reveal>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06}>
              <TiltCard max={5} className="rounded-3xl">
                <Link href={href(lang, `/fertility-guide/${a.slug}`)} className="card flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/10]">
                    <Image src={articleImage(a.slug)} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-1.5 text-xs text-muted"><Clock className="size-3.5" aria-hidden />{a.minutes} {t.common.min}</p>
                    <h2 className="mt-2 text-lg font-bold text-navy-900">{a.title}</h2>
                    <p className="mt-2 flex-1 text-sm text-muted">{a.excerpt}</p>
                    <span className="mt-4 text-sm font-semibold text-navy-700">{t.common.readMore} →</span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand locale={lang} t={t} />
    </>
  );
}
