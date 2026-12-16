"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, HardHat } from "lucide-react";

type Props = { stages: string[]; current: number; labels: { now: string; done: string; next: string } };

/** Horizontal (desktop) / vertical (mobile) construction progress tracker. */
export function OpeningTracker({ stages, current, labels }: Props) {
  const reduce = useReducedMotion();
  const pct = (current / (stages.length - 1)) * 100;
  return (
    <div className="relative">
      {/* desktop rail */}
      <div className="absolute left-[calc(100%/14)] right-[calc(100%/14)] top-6 hidden h-1 rounded-full bg-white/15 lg:block">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blush-300 to-white"
          initial={reduce ? false : { width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </div>
      <ol className="relative grid gap-6 lg:grid-cols-7 lg:gap-3">
        {stages.map((s, i) => {
          const state = i < current ? "done" : i === current ? "now" : "next";
          return (
            <motion.li
              key={s}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.09, duration: 0.5 }}
              className="flex items-center gap-4 lg:flex-col lg:text-center"
            >
              <span
                className={`relative grid size-12 shrink-0 place-items-center rounded-full border-2 text-sm font-bold ${
                  state === "done"
                    ? "border-blush-300 bg-blush-300 text-navy-900"
                    : state === "now"
                      ? "border-white bg-white text-navy-900"
                      : "border-white/25 bg-navy-900 text-white/60"
                }`}
              >
                {state === "now" && <span className="absolute inset-0 animate-ping rounded-full bg-white/40 motion-reduce:hidden" />}
                {state === "done" ? <Check className="size-5" aria-hidden /> : state === "now" ? <HardHat className="relative size-5" aria-hidden /> : i + 1}
              </span>
              <span>
                <span className={`block text-[15px] font-semibold ${state === "next" ? "text-white/70" : "text-white"}`}>{s}</span>
                <span className={`text-xs font-medium uppercase tracking-wider ${state === "now" ? "text-blush-300" : "text-sky-200/60"}`}>
                  {labels[state]}
                </span>
              </span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
