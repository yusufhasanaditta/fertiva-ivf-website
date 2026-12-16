import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

type Crumb = { label: string; href?: string };

/** Hero for inner pages, with floating 3D-shaded orbs. */
export function PageHero({ title, sub, crumbs, eyebrow }: { title: string; sub?: string; crumbs: Crumb[]; eyebrow?: string }) {
  return (
    <section className="grain relative -mt-[72px] overflow-hidden bg-[radial-gradient(ellipse_70%_80%_at_80%_20%,#e8eef8_0%,transparent_60%),radial-gradient(ellipse_50%_60%_at_0%_100%,#fcefe9_0%,transparent_60%)] pt-[72px]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="absolute right-[8%] top-[30%] size-40 animate-float rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff,#d3def1_45%,#4a6fb0_110%)] opacity-80 shadow-[0_30px_60px_-20px_rgb(11_42_91/0.4)] max-md:hidden" />
        <span className="absolute right-[24%] top-[62%] size-16 animate-float rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff,#f4c9b8_55%,#d98466_120%)] shadow-[0_20px_40px_-14px_rgb(217_132_102/0.6)] [animation-delay:-2s] max-md:hidden" />
        <span className="absolute right-[4%] top-[70%] size-8 animate-float rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff,#163c78_80%)] [animation-delay:-4s] max-md:hidden" />
      </div>
      <div className="container-x relative py-16 sm:py-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-1">
                {c.href ? <Link href={c.href} className="hover:text-navy-800">{c.label}</Link> : <span aria-current="page" className="text-navy-800">{c.label}</span>}
                {i < crumbs.length - 1 && <ChevronRight className="size-4" aria-hidden />}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal className="mt-6 max-w-3xl">
          {eyebrow && <span className="eyebrow"><span className="h-px w-6 bg-navy-600" />{eyebrow}</span>}
          <h1 className="h-display mt-3">{title}</h1>
          {sub && <p className="lead mt-5 max-w-2xl">{sub}</p>}
        </Reveal>
      </div>
    </section>
  );
}
