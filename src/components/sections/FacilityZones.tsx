"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Room = { name: string; img: string; desc: string };
type Zone = { id: string; name: string; title: string; desc: string; rooms: Room[] };

/** Accessible tabbed tour of the four zones with a 3D panel swap. */
export function FacilityZones({ zones, note }: { zones: Zone[]; note: string }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const zone = zones[active];

  function onKey(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : zones.length - 1)) % zones.length;
    setActive(next);
    document.getElementById(`zone-tab-${next}`)?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Facility zones" className="grid grid-cols-2 gap-2 rounded-3xl bg-white p-2 shadow-soft md:grid-cols-4">
        {zones.map((z, i) => (
          <button
            key={z.id}
            id={`zone-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls="zone-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
            className={`relative min-h-16 cursor-pointer rounded-2xl px-4 py-3 text-left transition-colors ${i === active ? "text-white" : "text-navy-900 hover:bg-sky-50"}`}
          >
            {i === active && (
              <motion.span layoutId="zone-pill" className="absolute inset-0 rounded-2xl bg-navy-800" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <span className="relative block text-xs font-semibold uppercase tracking-widest opacity-70">Zone {z.id}</span>
            <span className="relative block font-bold">{z.name}</span>
          </button>
        ))}
      </div>

      <div style={{ perspective: 1600 }} className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={zone.id}
            id="zone-panel"
            role="tabpanel"
            aria-labelledby={`zone-tab-${active}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, rotateY: -12, x: 40 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, rotateY: 10, x: -30, transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="max-w-2xl">
              <h2 className="h-section">{zone.title}</h2>
              <p className="lead mt-3">{zone.desc}</p>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {zone.rooms.map((r, i) => (
                <motion.li
                  key={r.img}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5 }}
                  className="group overflow-hidden rounded-3xl bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-sky-100">
                    <Image
                      src={`/images/facility/${r.img}.webp`}
                      alt={r.name}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-navy-900">{r.name}</h3>
                    <p className="mt-1 text-sm text-muted">{r.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-8 text-center text-xs text-muted">{note}</p>
    </div>
  );
}
