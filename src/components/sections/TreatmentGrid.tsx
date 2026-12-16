import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { href, type Dict, type Locale } from "@/lib/i18n";

export function TreatmentGrid({ locale, t, exclude, limit }: { locale: Locale; t: Dict; exclude?: string; limit?: number }) {
  const list = t.treatments.filter((tr) => tr.slug !== exclude).slice(0, limit);
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((tr, i) => (
        <Reveal key={tr.slug} delay={(i % 3) * 0.07}>
          <TiltCard max={6} className="rounded-3xl">
            <Link
              href={href(locale, `/treatments/${tr.slug}`)}
              className="card flex h-full flex-col p-7 transition-shadow duration-300 hover:shadow-lift"
            >
              <div className="flex items-start justify-between" style={{ transform: "translateZ(30px)" }}>
                <span className="grid size-14 place-items-center rounded-2xl bg-sky-100 text-navy-800 transition-colors duration-300 group-hover:bg-navy-800 group-hover:text-white">
                  <Icon name={tr.icon} className="size-7" />
                </span>
                <span className="grid size-10 place-items-center rounded-full border border-navy-800/10 text-navy-800 transition-all duration-300 group-hover:rotate-45 group-hover:border-blush-300 group-hover:bg-blush-300">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </div>
              <h3 className="mt-7 text-xl font-bold text-navy-900">{tr.title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{tr.short}</p>
              <span className="mt-6 text-sm font-semibold text-navy-700">{t.common.learnMore} →</span>
            </Link>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}
