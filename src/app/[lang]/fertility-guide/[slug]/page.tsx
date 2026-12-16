import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { getDict, hasLocale, href, locales } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { articleImage } from "@/lib/articles";
import { en } from "@/content/en";

export function generateStaticParams() {
  return locales.flatMap((lang) => en.articles.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/fertility-guide/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const a = getDict(lang).articles.find((x) => x.slug === slug);
  return a ? pageMeta(lang, `/fertility-guide/${slug}`, a.title, a.excerpt) : {};
}

export default async function Article({ params }: PageProps<"/[lang]/fertility-guide/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const a = t.articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const others = t.articles.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={t.pages.learn.title}
        title={a.title}
        sub={a.excerpt}
        crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.learn, href: href(lang, "/fertility-guide") }, { label: a.title }]}
      />
      <article className="container-x max-w-3xl py-12">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] shadow-lift">
          <Image src={articleImage(a.slug)} alt="" fill priority sizes="(min-width:768px) 768px, 100vw" className="object-cover" />
        </div>
        <p className="mt-8 flex items-center gap-1.5 text-sm text-muted"><Clock className="size-4" aria-hidden />{a.minutes} {t.common.min}</p>
        <div className="prose-article mt-6">
          {a.body.map((b, i) => (b.startsWith("## ") ? <h2 key={i}>{b.slice(3)}</h2> : <p key={i}>{b}</p>))}
        </div>
        <p className="mt-10 rounded-2xl bg-sky-50 p-5 text-sm text-muted">{t.footer.disclaimer}</p>
      </article>
      <section className="container-x max-w-5xl pb-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={href(lang, `/fertility-guide/${o.slug}`)} className="card p-5 transition-shadow hover:shadow-lift">
              <h2 className="font-bold text-navy-900">{o.title}</h2>
              <span className="mt-3 block text-sm font-semibold text-navy-700">{t.common.readMore} →</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand locale={lang} t={t} />
    </>
  );
}
