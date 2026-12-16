"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

function Fallback() {
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center">
      <div className="relative size-[62%] animate-float rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff,#e8eef8_45%,#f4c9b8_100%)] shadow-[inset_0_-20px_60px_rgb(11_42_91/0.15),0_40px_80px_-30px_rgb(11_42_91/0.4)]" />
    </div>
  );
}

const EmbryoScene = dynamic(() => import("./EmbryoScene"), { ssr: false, loading: Fallback });

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Client-only 3D hero visual with a CSS fallback for no-WebGL and reduced motion. */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    // Detect once on mount; this cannot run during server render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWebgl(supportsWebGL());
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden>
      {webgl ? <EmbryoScene animate={!reduce} /> : <Fallback />}
    </div>
  );
}
