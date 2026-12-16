import { CheckCircle2 } from "lucide-react";
import { BookingForm } from "@/components/forms/BookingForm";
import { Reveal } from "@/components/ui/Reveal";
import type { Dict, Locale } from "@/lib/i18n";

export function CtaBand({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <section id="pre-register" className="container-x py-24 sm:py-32">
      <div className="grain relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-8 shadow-lift sm:p-12 lg:p-16">
        <div aria-hidden className="absolute -right-24 -top-24 size-96 rounded-full bg-blush-300/20 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 left-1/3 size-96 rounded-full bg-navy-500/30 blur-3xl" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,460px)]">
          <Reveal>
            <span className="eyebrow !text-blush-300">
              <span className="h-px w-6 bg-blush-300" />
              {t.cta.eyebrow}
            </span>
            <h2 className="h-section mt-4 !text-white">{t.cta.title}</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-sky-200">{t.cta.sub}</p>
            <ul className="mt-8 space-y-3">
              {t.cta.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-white">
                  <CheckCircle2 className="size-5 shrink-0 text-blush-300" aria-hidden /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-white p-6 shadow-lift sm:p-8">
            <h3 className="mb-5 text-xl font-bold text-navy-900">{t.form.quickTitle}</h3>
            <BookingForm locale={locale} f={t.form} treatments={t.treatments.map((x) => x.title)} variant="quick" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
