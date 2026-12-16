import { notFound } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { MapBlock } from "@/components/sections/MapBlock";
import { BookingForm } from "@/components/forms/BookingForm";
import { Reveal } from "@/components/ui/Reveal";
import { getDict, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { site, whatsappLink } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getDict(lang).pages.contact;
  return pageMeta(lang, "/contact", c.title, c.sub);
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <>
      <PageHero eyebrow={t.nav.contact} title={t.pages.contact.title} sub={t.pages.contact.sub} crumbs={[{ label: t.nav.home, href: href(lang) }, { label: t.nav.contact }]} />
      <section className="container-x py-16"><MapBlock t={t} heading={false} /></section>
      <section className="container-x grid gap-6 pb-24 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="flex flex-col gap-4">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 rounded-3xl bg-[#25D366] p-7 text-white shadow-lift transition-transform hover:-translate-y-1">
            <MessageCircle className="size-10" aria-hidden />
            <span><span className="block text-xl font-bold">{t.common.whatsapp}</span><span className="opacity-90">{site.phone}</span></span>
          </a>
          <a href={site.phoneHref} className="group flex items-center gap-5 rounded-3xl bg-navy-800 p-7 text-white shadow-lift transition-transform hover:-translate-y-1">
            <Phone className="size-10" aria-hidden />
            <span><span className="block text-xl font-bold">{t.common.call}</span><span className="opacity-90">{site.phone}</span></span>
          </a>
        </Reveal>
        <Reveal delay={0.1} className="card p-6 sm:p-10">
          <h2 className="mb-6 text-2xl font-bold text-navy-900">{t.form.title}</h2>
          <BookingForm locale={lang} f={t.form} treatments={t.treatments.map((x) => x.title)} />
        </Reveal>
      </section>
    </>
  );
}
