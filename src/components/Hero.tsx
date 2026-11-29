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
      {/* animated brand aurora — violet + cyan drifting fields */}
      <div className="aurora" aria-hidden />
      {/* a warm fuchsia core, so the top carries all three brand colours */}
      <div
        className="pointer-events-none absolute left-1/2 top-16 z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#C2136F]/30 blur-[90px] sm:h-96 sm:w-96"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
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

        <h1 className="mx-auto mt-10 max-w-3xl text-balance text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
          נוכחות דיגיטלית{" "}
          <span className="accent-gradient-text">שעובדת בשבילך</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-balance text-base font-medium leading-relaxed text-ivory/85 sm:text-lg">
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
            className="rounded-xl border border-black/15 bg-black/[0.05] px-7 py-3.5 text-sm font-medium text-ivory backdrop-blur transition-colors hover:bg-black/[0.1]"
          >
            לעבודות שלנו
          </Link>
        </div>
      </div>
    </section>
  );
}
