"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Responsive cinematic hero.
 * - Desktop: the film covers the whole viewport, full-bleed and frameless.
 * - Mobile: the 16:9 film is shown full-width, edge to edge, at full
 *   resolution with nothing cropped; the pitch (Intro) follows right below.
 * This avoids the "zoom-in crop" a cover video causes on tall phones.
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
      className="relative w-full overflow-hidden bg-[#05050b] sm:flex sm:h-[100svh] sm:min-h-[620px] sm:flex-col"
    >
      {/* media wrapper: mobile = full-width 16:9; desktop = full-bleed cover */}
      <div className="relative aspect-video w-full sm:absolute sm:inset-0 sm:aspect-auto sm:h-full">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-contain sm:object-cover"
          src="/explainer.mp4"
          poster="/explainer-poster.jpg"
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          preload="auto"
          controls={!muted}
          onEnded={(e) => {
            const v = e.currentTarget;
            v.currentTime = 0;
            v.play().catch(() => undefined);
          }}
        />

        {/* legibility scrims — desktop cover only */}
        <div
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#05050b] via-transparent to-[#05050b]/55 sm:block"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-[#05050b] to-transparent sm:block"
          aria-hidden
        />
        {/* edge colour wash — desktop only */}
        <div
          className="pointer-events-none absolute -left-24 top-1/3 hidden h-72 w-72 rounded-full bg-accent/25 blur-[120px] sm:block"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-1/4 hidden h-72 w-72 rounded-full bg-[#C2136F]/25 blur-[120px] sm:block"
          aria-hidden
        />

        {reduceMotion && !started && (
          <button
            type="button"
            onClick={toggleSound}
            aria-label="הפעלת סרטון ההסבר"
            className="group absolute inset-0 z-20 grid place-items-center"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-accent-button shadow-glow transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="translate-x-0.5 text-white">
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
          className="absolute end-3 bottom-3 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3.5 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-black/70 sm:bottom-auto sm:end-4 sm:top-24"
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

      {/* scroll cue — desktop only; on mobile the pitch is right below */}
      <div className="relative z-10 mt-auto hidden flex-col items-center gap-3 px-4 pb-8 sm:flex">
        <a
          href="#intro"
          aria-label="גלילה למטה לסיפור המלא"
          className="grid h-11 w-7 place-items-start rounded-full border border-white/35 pt-1.5 transition-colors hover:border-white/70"
        >
          <span className="h-2 w-1 animate-bounce rounded-full bg-white/80" />
        </a>
      </div>
    </section>
  );
}
