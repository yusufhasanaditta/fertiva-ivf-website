"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Icon } from "@/components/ui/Icon";

type Step = { icon: string; title: string; text: string; detail: string };

/** Vertical timeline whose line fills as the user scrolls through it. */
export function JourneySteps({ steps, stepLabel }: { steps: Step[]; stepLabel: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative mx-auto max-w-4xl">
      <span aria-hidden className="absolute bottom-6 left-7 top-6 w-0.5 bg-navy-800/10 md:left-1/2 md:-translate-x-1/2" />
      <motion.span
        aria-hidden
        style={{ scaleY: reduce ? 1 : scaleY }}
        className="absolute bottom-6 left-7 top-6 w-0.5 origin-top bg-gradient-to-b from-navy-800 via-navy-600 to-blush-500 md:left-1/2 md:-translate-x-1/2"
      />
      {steps.map((s, i) => {
        const right = i % 2 === 1;
        return (
          <li key={s.title} className="relative grid grid-cols-[56px_1fr] gap-5 pb-12 last:pb-0 md:grid-cols-[1fr_56px_1fr] md:gap-8">
            <motion.div
              initial={reduce ? false : { opacity: 0, x: right ? 40 : -40, rotateY: right ? -18 : 18 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 900 }}
              className={`col-start-2 row-start-1 ${right ? "md:col-start-3" : "md:col-start-1 md:text-right"}`}
            >
              <div className="card p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-blush-500">
                  {stepLabel} {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-navy-900">{s.title}</h3>
                <p className="font-medium text-navy-700">{s.text}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.detail}</p>
              </div>
            </motion.div>
            <div className="col-start-1 row-start-1 flex justify-center md:col-start-2">
              <motion.span
                initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="relative z-10 grid size-14 place-items-center rounded-2xl bg-navy-800 text-white shadow-[0_10px_30px_-8px_rgb(11_42_91/0.6)] ring-8 ring-cream"
              >
                <Icon name={s.icon} className="size-6" />
              </motion.span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
