import { Plus } from "lucide-react";

type QA = { q: string; a: string };

/** Accessible accordion built on native <details>. */
export function FaqAccordion({ items }: { items: QA[] }) {
  return (
    <div className="divide-y divide-navy-800/10 overflow-hidden rounded-3xl border border-navy-800/10 bg-white">
      {items.map((it) => (
        <details key={it.q} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-[17px] font-semibold text-navy-900">
            {it.q}
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sky-100 text-navy-800 transition-transform duration-300 group-open:rotate-45 group-open:bg-navy-800 group-open:text-white">
              <Plus className="size-5" aria-hidden />
            </span>
          </summary>
          <p className="pb-6 pr-12 text-[15px] leading-relaxed text-muted">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
