import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import type { Dict } from "@/lib/i18n";

export function WhyUs({ t }: { t: Dict }) {
  return (
    <section className="grain relative overflow-hidden bg-navy-900 py-24 sm:py-32">
      <div aria-hidden className="absolute -left-32 top-10 size-96 rounded-full bg-navy-600/40 blur-3xl" />
      <div aria-hidden className="absolute -right-20 bottom-0 size-80 rounded-full bg-blush-500/20 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} light />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 0.08} className="h-full">
              <SpotlightCard
                theme="dark"
                spotlightColor="#f4c9b8"
                className="group h-full"
                style={{ ["--spotlight-card-surface" as string]: "color-mix(in oklab, var(--color-navy-800) 70%, transparent)" }}
              >
              <span className="grid size-12 place-items-center rounded-xl bg-white/10 text-blush-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
                <Icon name={it.icon} className="size-6" />
              </span>
              <h3 className="mt-6 text-lg font-bold text-white">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-sky-200/80">{it.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
