"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import type { Locale } from "@/lib/i18n";

export function LangSwitch({ locale, label, aria, className = "" }: { locale: Locale; label: string; aria: string; className?: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const other: Locale = locale === "en" ? "bn" : "en";
  const target = pathname.replace(/^\/(en|bn)(?=\/|$)/, `/${other}`);
  return (
    <Link
      href={target}
      hrefLang={other}
      lang={other}
      aria-label={aria}
      onClick={() => {
        document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`;
      }}
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors ${className}`}
    >
      <Languages className="size-4" aria-hidden />
      {label}
    </Link>
  );
}
