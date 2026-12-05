"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { Magnetic } from "./Magnetic";

const LINKS: readonly { id: string; href: string; label: string }[] = [
  { id: "projects", href: "/work", label: "עבודות" },
  { id: "services", href: "/#services", label: "שירותים" },
  { id: "process", href: "/#process", label: "איך זה עובד" },
  { id: "testimonials", href: "/#testimonials", label: "ממליצים" },
  { id: "faq", href: "/#faq", label: "שאלות נפוצות" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const link of LINKS) {
      const el = document.getElementById(link.id);
      if (el) {
        observer.observe(el);
      }
    }
    return () => observer.disconnect();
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
            ? "glass-surface border border-accent/35 shadow-card"
            : "border border-transparent",
        )}
      >
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Multi Studio">
          <span className="logo-ring h-10 w-10">
            <img
              src="/logo-mark.png"
              alt=""
              aria-hidden="true"
              className="h-[34px] w-[34px] object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span
            dir="ltr"
            className={cn(
              "font-display text-[16px] font-semibold tracking-tight transition-colors",
              scrolled ? "text-ivory" : "text-white",
            )}
          >
            Multi&nbsp;Studio
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active === link.id ? "true" : undefined}
                className={cn(
                  "relative rounded-lg px-3.5 py-2 text-sm transition-colors",
                  scrolled
                    ? active === link.id
                      ? "text-ivory"
                      : "text-slatecool hover:text-ivory"
                    : active === link.id
                      ? "text-white"
                      : "text-white/75 hover:text-white",
                )}
              >
                {link.label}
                {active === link.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex rounded-lg bg-accent-button px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              התחלת פרויקט
            </a>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="תפריט"
            className={cn(
              "grid h-10 w-10 place-items-center rounded-lg border md:hidden",
              scrolled ? "border-accent/35 text-ivory" : "border-white/30 text-white",
            )}
          >
            <span className="sr-only">תפריט</span>
            <div className="flex flex-col gap-1.5">
              <span className={cn("h-0.5 w-5", scrolled ? "bg-ivory" : "bg-white")} />
              <span className={cn("h-0.5 w-5", scrolled ? "bg-ivory" : "bg-white")} />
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
            className="glass-surface absolute inset-x-4 top-[72px] rounded-2xl border border-accent/35 p-3 shadow-card md:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-sm text-slatecool transition-colors hover:bg-black/[0.04] hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-1 block rounded-lg bg-accent-button px-3 py-3 text-center text-sm font-semibold text-white"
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
