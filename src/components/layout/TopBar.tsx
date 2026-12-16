import Link from "next/link";
import { Mail, Phone, Sparkles } from "lucide-react";
import { site } from "@/lib/site";
import { href, type Dict, type Locale } from "@/lib/i18n";
import { LangSwitch } from "./LangSwitch";

export function TopBar({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <div className="relative z-50 bg-navy-900 text-[13px] text-sky-100">
      <div className="container-x flex h-10 items-center justify-between gap-4">
        <div className="hidden items-center gap-5 md:flex">
          <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white">
            <Phone className="size-3.5" aria-hidden /> {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
            <Mail className="size-3.5" aria-hidden /> {site.email}
          </a>
        </div>
        <Link href={href(locale, "/book")} className="group inline-flex min-w-0 items-center gap-2 truncate hover:text-white">
          <Sparkles className="size-3.5 shrink-0 text-blush-300" aria-hidden />
          <span className="truncate">{t.topbar.opening}</span>
          <span className="hidden font-semibold text-blush-300 underline-offset-4 group-hover:underline sm:inline">{t.topbar.cta} →</span>
        </Link>
        <LangSwitch locale={locale} label={t.nav.language} aria={t.nav.languageLabel} className="-mr-3 text-sky-100 hover:bg-white/10 hover:text-white" />
      </div>
    </div>
  );
}
