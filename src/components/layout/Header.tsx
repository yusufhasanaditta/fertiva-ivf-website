"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LangSwitch } from "./LangSwitch";
import { Icon } from "@/components/ui/Icon";
import type { Locale } from "@/lib/i18n";

type Nav = {
  home: string; about: string; treatments: string; journey: string; facility: string; team: string;
  learn: string; faq: string; contact: string; book: string; allTreatments: string; menu: string;
  close: string; language: string; languageLabel: string;
};
type TreatmentLink = { slug: string; title: string; short: string; icon: string };

export function Header({ locale, nav, treatments }: { locale: Locale; nav: Nav; treatments: TreatmentLink[] }) {
  const pathname = usePathname() ?? "";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenedAt = useRef(0);
  const p = (path = "") => `/${locale}${path}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
    setDropdown(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setDropdown(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: p("/patient-journey"), label: nav.journey },
    { href: p("/facility"), label: nav.facility },
    { href: p("/team"), label: nav.team },
    { href: p("/fertility-guide"), label: nav.learn },
    { href: p("/contact"), label: nav.contact },
  ];
  const isActive = (h: string) => pathname === h || pathname.startsWith(h + "/");

  const openDrop = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!dropdown) hoverOpenedAt.current = Date.now();
    setDropdown(true);
  };
  // A click right after hover opened the menu should keep it open, not toggle it shut.
  const toggleDrop = () => {
    if (Date.now() - hoverOpenedAt.current < 600) return;
    setDropdown((v) => !v);
  };
  const closeDrop = () => {
    closeTimer.current = setTimeout(() => setDropdown(false), 120);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-[background,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open ? "bg-white/85 shadow-[0_1px_0_rgb(11_42_91/0.06),0_10px_30px_-20px_rgb(11_42_91/0.35)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Logo href={p()} />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={openDrop}
            onMouseLeave={closeDrop}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropdown(false);
            }}
          >
            <button
              type="button"
              aria-expanded={dropdown}
              aria-controls="treatments-menu"
              onClick={toggleDrop}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full px-4 text-[15px] font-medium transition-colors hover:bg-navy-800/5 hover:text-navy-800 ${
                isActive(p("/treatments")) ? "text-navy-800" : "text-ink/80"
              }`}
            >
              {nav.treatments}
              <ChevronDown className={`size-4 transition-transform duration-200 ${dropdown ? "rotate-180" : ""}`} aria-hidden />
            </button>
            <AnimatePresence>
              {dropdown && (
                <motion.div
                  id="treatments-menu"
                  initial={{ opacity: 0, y: 8, rotateX: -8 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: 6, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformPerspective: 900, transformOrigin: "top center" }}
                  className="absolute left-1/2 top-full z-50 mt-2 w-[640px] -translate-x-1/2 rounded-3xl border border-navy-800/10 bg-white p-3 shadow-lift"
                >
                  <div className="grid grid-cols-2 gap-1">
                    {treatments.map((t) => (
                      <Link
                        key={t.slug}
                        href={p(`/treatments/${t.slug}`)}
                        className="group flex gap-3 rounded-2xl p-3 transition-colors hover:bg-sky-50"
                      >
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-navy-800 transition-colors group-hover:bg-navy-800 group-hover:text-white">
                          <Icon name={t.icon} className="size-5" />
                        </span>
                        <span>
                          <span className="block text-[15px] font-semibold text-navy-900">{t.title}</span>
                          <span className="line-clamp-1 text-[13px] text-muted">{t.short}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={p("/treatments")}
                    className="mt-2 flex items-center justify-between rounded-2xl bg-navy-800 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-700"
                  >
                    {nav.allTreatments} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium transition-colors hover:bg-navy-800/5 hover:text-navy-800 ${
                isActive(l.href) ? "text-navy-800" : "text-ink/80"
              }`}
            >
              {l.label}
              {isActive(l.href) && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-blush-500" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href={p("/book")} className="btn btn-primary hidden !min-h-11 sm:inline-flex">
            {nav.book}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.menu}
            className="grid size-11 cursor-pointer place-items-center rounded-full text-navy-900 hover:bg-navy-800/5 lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 72px)" }}
            exit={{ opacity: 0, height: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-navy-800/10 bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col gap-1 py-6">
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-widest text-muted">{nav.treatments}</p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {treatments.map((t, i) => (
                  <motion.div key={t.slug} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                    <Link href={p(`/treatments/${t.slug}`)} className="flex min-h-12 items-center gap-3 rounded-2xl px-3 py-2 hover:bg-sky-50">
                      <span className="grid size-9 place-items-center rounded-xl bg-sky-100 text-navy-800">
                        <Icon name={t.icon} className="size-[18px]" />
                      </span>
                      <span className="font-medium text-navy-900">{t.title}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="my-4 h-px bg-navy-800/10" />
              {[{ href: p("/about"), label: nav.about }, ...links, { href: p("/faq"), label: nav.faq }].map((l) => (
                <Link key={l.href} href={l.href} className="flex min-h-12 items-center rounded-2xl px-3 text-lg font-semibold text-navy-900 hover:bg-sky-50">
                  {l.label}
                </Link>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <Link href={p("/book")} className="btn btn-primary w-full">{nav.book}</Link>
                <LangSwitch locale={locale} label={nav.language} aria={nav.languageLabel} className="btn btn-ghost w-full" />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
