import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(lang, "/terms", getDict(lang).pages.terms.title);
}

export default async function Terms({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  const pg = t.pages.terms;
  return (
    <>
      <PageHero title={pg.title} crumbs={[{ label: t.nav.home, href: href(lang) }, { label: pg.title }]} />
      <div className="prose-article container-x max-w-3xl py-12">
        {pg.body.map((p) => <p key={p}>{p}</p>)}
      </div>
    </>
  );
}
