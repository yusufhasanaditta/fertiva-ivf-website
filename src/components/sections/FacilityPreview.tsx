"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type Item = { img: string; name: string };

/** A gallery laid on a tilted 3D plane that straightens as it scrolls into view. */
export function FacilityPreview({ items, note }: { items: Item[]; note: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const colA = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const colB = useTransform(scrollYProgress, [0, 1], [-40, 0]);

  const cols = [items.slice(0, 2), items.slice(2, 5), items.slice(5, 7)];

  return (
    <div ref={ref} style={{ perspective: 1400 }}>
      <motion.div
        style={reduce ? undefined : { rotateX, scale, y, transformOrigin: "50% 100%" }}
        className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3"
      >
        {cols.map((col, ci) => (
          <motion.div
            key={ci}
            style={reduce ? undefined : { y: ci === 1 ? colB : colA }}
            className={`flex flex-col gap-3 sm:gap-4 ${ci === 2 ? "hidden md:flex" : ""}`}
          >
            {col.map((it, i) => (
              <figure
                key={it.img}
                className={`group relative overflow-hidden rounded-3xl bg-sky-100 shadow-lift ${
                  (ci + i) % 2 ? "aspect-[4/5]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={`/images/facility/${it.img}.webp`}
                  alt={it.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-4 pt-12 text-sm font-semibold text-white">
                  {it.name}
                </figcaption>
              </figure>
            ))}
          </motion.div>
        ))}
      </motion.div>
      <p className="mt-6 text-center text-xs text-muted">{note}</p>
    </div>
  );
}
