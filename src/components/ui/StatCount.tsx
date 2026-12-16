"use client";

import CountUp from "@/components/reactbits/CountUp";

/** Counts up a stat such as "10", "~23" or "100%", keeping any prefix/suffix. */
export function StatCount({ value }: { value: string }) {
  const m = value.match(/^(\D*)(\d+)(\D*)$/);
  if (!m) return <>{value}</>;
  return <CountUp to={Number(m[2])} prefix={m[1]} suffix={m[3]} duration={1.6} />;
}
