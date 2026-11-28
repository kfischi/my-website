"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const LINKS: readonly { href: string; label: string }[] = [
  { href: "#projects", label: "פרויקטים" },
  { href: "#services", label: "יכולות ושירותים" },
  { href: "#process", label: "תהליך העבודה" },
  { href: "#faq", label: "שאלות נפוצות" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-5",
          scrolled
            ? "glass-surface border border-white/[0.08] shadow-card"
            : "border border-transparent",
        )}
      >
        <a href="#top" className="group flex items-center gap-2.5" aria-label="Multibrawn">
          <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-champagne-soft to-champagne-deep text-obsidian">
            <span className="font-serif text-lg font-bold leading-none">M</span>
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            Multibrawn
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm text-slatecool transition-colors hover:text-ivory"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-lg bg-champagne px-4 py-2 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02] md:inline-flex"
          >
            התחלת פרויקט
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="תפריט"
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/[0.08] text-ivory md:hidden"
          >
            <span className="sr-only">תפריט</span>
            <div className="flex flex-col gap-1.5">
              <span className="h-0.5 w-5 bg-ivory" />
              <span className="h-0.5 w-5 bg-ivory" />
            </div>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-surface absolute inset-x-4 top-[72px] rounded-2xl border border-white/[0.08] p-3 shadow-card md:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-sm text-slatecool transition-colors hover:bg-white/[0.04] hover:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-1 block rounded-lg bg-champagne px-3 py-3 text-center text-sm font-semibold text-obsidian"
                >
                  התחלת פרויקט
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
