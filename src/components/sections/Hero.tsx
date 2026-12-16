import Link from "next/link";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { HeroVisual } from "@/components/three/HeroVisual";
import { Reveal } from "@/components/ui/Reveal";
import { StatCount } from "@/components/ui/StatCount";
import BlurText from "@/components/reactbits/BlurText";
import ShinyText from "@/components/reactbits/ShinyText";
import Magnet from "@/components/reactbits/Magnet";
import { href, type Dict, type Locale } from "@/lib/i18n";

export function Hero({ locale, t }: { locale: Locale; t: Dict }) {
  const h = t.hero;
  return (
    <section className="grain relative -mt-[72px] overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,#e8eef8_0%,transparent_60%),radial-gradient(ellipse_60%_50%_at_10%_90%,#fcefe9_0%,transparent_60%)] pt-[72px]">
      {/* soft heart-curve motif from the logo */}
      <svg aria-hidden viewBox="0 0 600 600" className="pointer-events-none absolute -left-40 top-24 w-[560px] text-navy-800/[0.05]">
        <path d="M300 520C140 420 60 320 60 220c0-80 60-140 135-140 50 0 85 25 105 60 20-35 55-60 105-60 75 0 135 60 135 140 0 100-80 200-240 300z" fill="none" stroke="currentColor" strokeWidth="40" />
      </svg>

      <div className="container-x relative grid min-h-[calc(100svh-40px)] items-center gap-6 pb-16 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-6">
        <div className="relative z-10 max-w-2xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-navy-800/10 bg-white/70 px-4 py-1.5 text-sm font-medium text-navy-800 shadow-soft backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-blush-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-blush-500" />
              </span>
              <ShinyText text={h.eyebrow} color="#14306a" shineColor="#f4c9b8" speed={3} />
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-navy-900 sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
              <BlurText text={h.title1} animateBy="words" delay={90} trigger="load" />{" "}
              <span className="relative inline-block bg-gradient-to-r from-navy-800 via-navy-600 to-blush-500 bg-clip-text text-transparent">
                {h.title2}
                <svg aria-hidden viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full text-blush-300" preserveAspectRatio="none">
                  <path d="M2 14C60 4 160 2 298 10" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead mt-7 max-w-xl">{h.sub}</p>
          </Reveal>
          <Reveal delay={0.24} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Magnet padding={60} magnetStrength={4} wrapperClassName="w-full sm:w-auto" innerClassName="w-full">
              <Link href={href(locale, "/book")} className="btn btn-primary group h-14 w-full px-7 text-base sm:w-auto">
                {h.cta1}
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </Magnet>
            <Link href={href(locale, "/treatments")} className="btn btn-ghost h-14 px-7 text-base">
              {h.cta2}
            </Link>
          </Reveal>
          <Reveal delay={0.32}>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-navy-800/10 pt-8">
              {h.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold text-navy-800 tabular-nums sm:text-4xl"><StatCount value={s.value} /></dd>
                  <dd className="mt-1 text-[13px] leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative aspect-square w-full max-lg:mx-auto max-lg:max-w-[520px] lg:aspect-[1/1.05]">
          <div aria-hidden className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,#ffffff_0%,#e8eef8_55%,transparent_72%)] blur-2xl" />
          <HeroVisual />
          <div className="absolute bottom-[8%] left-0 z-10 animate-float rounded-2xl border border-white/60 bg-white/75 p-4 shadow-lift backdrop-blur-xl sm:left-[4%]">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-navy-800 text-white">
                <Sparkles className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-bold text-navy-900">{h.badge}</p>
                <p className="flex items-center gap-1 text-xs text-muted"><MapPin className="size-3" aria-hidden />{h.badgeSub}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
