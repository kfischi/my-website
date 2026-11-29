"use client";

import { useReducedMotion } from "framer-motion";
import Link from "next/link";

import { Magnetic } from "./Magnetic";

/**
 * Full-screen cinematic hero: the brand reel plays full-bleed as the first
 * thing a visitor sees, on desktop and mobile. A legibility scrim sits under a
 * minimal headline + CTAs. Under prefers-reduced-motion the poster still shows
 * instead of the autoplaying video.
 */
export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-obsidian">
      {reduceMotion ? (
        <>
          {/* portrait poster on phones, landscape on larger screens */}
          <img
            src="/hero-reel-9x16-poster.jpg"
            alt="עבודות נבחרות של Multibrawn — אתרים חיים וצ'אטבוטים"
            className="absolute inset-0 h-full w-full object-cover sm:hidden"
          />
          <img
            src="/hero-reel-poster.jpg"
            alt="עבודות נבחרות של Multibrawn — אתרים חיים וצ'אטבוטים"
            className="absolute inset-0 hidden h-full w-full object-cover sm:block"
          />
        </>
      ) : (
        <video
          key="hero-reel"
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        >
          {/* phones get a purpose-framed 9:16 cut; larger screens get the 16:9 reel */}
          <source media="(max-width: 639px)" src="/hero-reel-9x16.mp4" type="video/mp4" />
          <source src="/hero-reel.mp4" type="video/mp4" />
        </video>
      )}

      {/* legibility scrims */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/15 to-obsidian/40"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(130%_90%_at_50%_118%,rgba(7,7,15,0.9),transparent_60%)]"
        aria-hidden
      />

      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-end px-4 pb-16 text-center sm:pb-20">
        <h1 className="max-w-3xl text-balance text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
          נוכחות דיגיטלית
          <br className="sm:hidden" />{" "}
          <span className="accent-gradient-text">שעובדת בשבילך</span>
        </h1>
        <p className="mt-5 max-w-xl text-balance text-base font-medium leading-relaxed text-ivory/85 sm:text-lg">
          אתרים חיים, דפי נחיתה ובוטים חכמים — שמביאים את האנשים הנכונים, בונים
          אמון, והופכים מבקרים לפניות.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex rounded-xl bg-accent-button px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
            >
              בואו נתחיל
            </a>
          </Magnetic>
          <Link
            href="/work"
            className="rounded-xl border border-white/15 bg-white/[0.05] px-7 py-3.5 text-sm font-medium text-ivory backdrop-blur transition-colors hover:bg-white/[0.1]"
          >
            לעבודות שלנו
          </Link>
        </div>

        <div className="mt-12 flex flex-col items-center gap-1.5 text-ivory/55" aria-hidden>
          <span className="text-[11px] tracking-[0.3em]">גללו</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="animate-pulse-soft">
            <path d="M12 5v14m0 0-6-6m6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
