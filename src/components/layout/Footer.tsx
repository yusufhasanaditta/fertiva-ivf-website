import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { href, type Dict, type Locale } from "@/lib/i18n";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ locale, t }: { locale: Locale; t: Dict }) {
  const p = (path: string) => href(locale, path);
  const quick = [
    { href: "/about", label: t.nav.about },
    { href: "/patient-journey", label: t.nav.journey },
    { href: "/facility", label: t.nav.facility },
    { href: "/team", label: t.nav.team },
    { href: "/fertility-guide", label: t.nav.learn },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
  ];
  const socials = Object.entries(site.social).filter(([, url]) => url);
  const year = await currentYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-sky-200">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-navy-700/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-52 -left-32 size-[420px] rounded-full bg-blush-500/10 blur-3xl" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div>
          <Logo href={p("/")} light />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-sky-200/80">{t.footer.about}</p>
          <p className="mt-4 font-display text-lg font-semibold italic text-blush-300">{t.common.tagline}</p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-2">
              {socials.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-sm capitalize hover:bg-white/10">
                  {name}
                </a>
              ))}
            </div>
          )}
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white">{t.footer.quick}</h2>
          <ul className="mt-5 space-y-2.5">
            {quick.map((l) => (
              <li key={l.href}>
                <Link href={p(l.href)} className="text-[15px] hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white">{t.footer.treatments}</h2>
          <ul className="mt-5 space-y-2.5">
            {t.treatments.map((tr) => (
              <li key={tr.slug}>
                <Link href={p(`/treatments/${tr.slug}`)} className="text-[15px] hover:text-white">{tr.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white">{t.footer.contact}</h2>
          <ul className="mt-5 space-y-4 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-blush-300" aria-hidden />
              <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {site.address.street}, {site.address.locality} {site.address.postalCode}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-blush-300" aria-hidden />
              <a href={site.phoneHref} className="hover:text-white">{site.phone}</a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-blush-300" aria-hidden />
              <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
            </li>
          </ul>
          <Link href={p("/book")} className="btn btn-light mt-7">{t.nav.book}</Link>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-[13px] text-sky-200/70 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl">{t.footer.disclaimer}</p>
          <div className="flex shrink-0 items-center gap-4">
            <span>© {year} {site.legalName}. {t.footer.rights}</span>
            <Link href={p("/privacy")} className="hover:text-white">{t.footer.privacy}</Link>
            <Link href={p("/terms")} className="hover:text-white">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
