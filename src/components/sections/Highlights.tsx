import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Dict } from "@/lib/i18n";

const accents = [
  "from-navy-800 to-navy-600 text-white",
  "from-blush-300 to-blush-200 text-navy-900",
  "from-navy-900 to-navy-700 text-white",
  "from-sky-200 to-sky-100 text-navy-900",
];

export function Highlights({ t }: { t: Dict }) {
  return (
    <section className="container-x py-24 sm:py-32">
      <SectionHeading eyebrow={t.highlights.eyebrow} title={t.highlights.title} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.highlights.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.08}>
            <TiltCard className={`overflow-hidden rounded-3xl bg-gradient-to-br p-7 shadow-lift ${accents[i]}`}>
              <div style={{ transform: "translateZ(40px)" }}>
                <span className="grid size-14 place-items-center rounded-2xl bg-white/15 ring-1 ring-current/10 backdrop-blur">
                  <Icon name={it.icon} className="size-7" />
                </span>
                <h3 className="mt-8 text-xl font-bold">{it.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed opacity-85">{it.text}</p>
              </div>
              <span aria-hidden className="absolute -bottom-10 -right-10 size-40 rounded-full bg-white/10" />
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
