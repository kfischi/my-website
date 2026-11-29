"use client";

import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Magnetic } from "./Magnetic";

/**
 * Video-first hero: the explainer film is the centerpiece. It autoplays
 * muted and looping so the top of the page is alive, with a sound toggle so
 * visitors can hear it. Under prefers-reduced-motion it stays paused on its
 * poster until the visitor presses play.
 */
export function Hero() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    video.muted = true;
    const play = video.play();
    if (play) {
      play.then(() => setStarted(true)).catch(() => undefined);
    }
  }, [reduceMotion]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!started) {
      video.play().catch(() => undefined);
      setStarted(true);
    }
    const next = !muted;
    video.muted = next;
    if (!next) {
      video.play().catch(() => undefined);
    }
    setMuted(next);
  };

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-obsidian px-4 pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      {/* layered brand aurora + colour orbs for a vivid backdrop */}
      <div className="aurora" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-grid-faint opacity-60 [mask-image:radial-gradient(72%_55%_at_50%_0%,#000,transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-8 z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#C2136F]/30 blur-[100px] sm:h-[28rem] sm:w-[28rem]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 top-44 z-0 h-72 w-72 rounded-full bg-cyan/25 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 top-28 z-0 h-72 w-72 rounded-full bg-accent/30 blur-[100px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* brand badge */}
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-accent shadow-sm backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent to-[#C2136F]" />
          סטודיו דיגיטלי · עיצוב פרימיום · תוצאות
        </div>

        {/* the explainer film — the hero, on top, in a vibrant gradient frame */}
        <div className="relative mx-auto rounded-[22px] bg-accent-gradient p-[2.5px] shadow-glow">
          <div className="group relative overflow-hidden rounded-[20px] bg-obsidian-800">
          <div className="relative aspect-video w-full">
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              src="/explainer.mp4"
              poster="/explainer-poster.jpg"
              autoPlay={!reduceMotion}
              muted
              loop
              playsInline
              preload="auto"
              controls={!muted}
              onEnded={(e) => {
                // belt-and-suspenders: restart if the browser ever drops the loop
                const v = e.currentTarget;
                v.currentTime = 0;
                v.play().catch(() => undefined);
              }}
            />

            {reduceMotion && !started && (
              <button
                type="button"
                onClick={toggleSound}
                aria-label="הפעלת סרטון ההסבר"
                className="absolute inset-0 grid place-items-center bg-obsidian/40"
              >
                <span className="grid h-20 w-20 place-items-center rounded-full bg-accent-button shadow-glow transition-transform duration-300 group-hover:scale-110">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" className="translate-x-0.5 text-white">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </button>
            )}

            {/* sound toggle */}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? "הפעלת סאונד" : "סאונד פעיל — להשתקה"}
              aria-pressed={!muted}
              className="absolute bottom-4 start-4 z-10 inline-flex items-center gap-2 rounded-full border border-black/15 bg-obsidian/70 px-4 py-2 text-sm font-medium text-ivory backdrop-blur transition-colors hover:bg-obsidian/90"
            >
              {muted ? (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M11 5 6 9H3v6h3l5 4z" />
                    <path d="M16 9.5a4 4 0 0 1 0 5M19 7a7 7 0 0 1 0 10" opacity="0.35" />
                    <path d="m22 3-9 18" stroke="currentColor" />
                  </svg>
                  הפעלת סאונד
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M11 5 6 9H3v6h3l5 4z" />
                    <path d="M16 9.5a4 4 0 0 1 0 5M19 7a7 7 0 0 1 0 10" />
                  </svg>
                  סאונד פעיל
                </>
              )}
            </button>
          </div>
          </div>
        </div>

        <h1 className="mx-auto mt-10 max-w-4xl text-balance text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
          נוכחות דיגיטלית
          <span className="accent-gradient-text mt-1 block pb-1">שעובדת בשבילך</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-balance text-lg font-medium leading-relaxed text-ivory/85 sm:text-xl">
          אתרים חיים, דפי נחיתה ובוטים חכמים — שמביאים את האנשים הנכונים, בונים
          אמון, והופכים מבקרים לפניות.
        </p>

        {/* value chips */}
        <ul className="mx-auto mt-7 flex flex-wrap items-center justify-center gap-2.5">
          {["אתרים", "דפי נחיתה", "בוטים חכמים", "אוטומציות", "שיווק"].map((chip) => (
            <li
              key={chip}
              className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-white/60 px-3.5 py-1.5 text-sm font-medium text-ivory backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent to-[#C2136F]" />
              {chip}
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent-button px-8 py-4 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
            >
              בואו נתחיל
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className="transition-transform group-hover:-translate-x-1">
                <path d="M20 12H4m6-6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </Magnetic>
          <Link
            href="/work"
            className="rounded-xl border border-accent/30 bg-white/60 px-8 py-4 text-base font-medium text-ivory backdrop-blur transition-colors hover:border-accent/50 hover:bg-white/80"
          >
            לעבודות שלנו
          </Link>
        </div>
      </div>
    </section>
  );
}
