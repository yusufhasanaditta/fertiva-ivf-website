import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow, title, sub, align = "center", light = false,
}: { eyebrow?: string; title: string; sub?: string; align?: "center" | "left"; light?: boolean }) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? "!text-blush-300" : ""}`}>
          <span className={`h-px w-6 ${light ? "bg-blush-300" : "bg-navy-600"}`} />
          {eyebrow}
        </span>
      )}
      <h2 className={`h-section mt-4 ${light ? "!text-white" : ""}`}>{title}</h2>
      {sub && <p className={`lead mt-4 ${light ? "!text-sky-200" : ""}`}>{sub}</p>}
    </Reveal>
  );
}
