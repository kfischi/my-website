"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Full-screen cinematic hero: the explainer film fills the whole viewport,
 * edge to edge with no frame. A blurred copy fills the letterbox on tall
 * phones so the 16:9 film is never cropped and its captions stay readable.
 * Brand text and CTAs are overlaid at the bottom over a dark scrim. Under
 * prefers-reduced-motion the film holds on its poster until pressed.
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
      className="relative flex h-[100svh] min-h-[620px] w-full flex-col overflow-hidden bg-[#05050b]"
    >
      {/* blurred fill so the film is edge-to-edge with no crop on any screen */}
      <div
        className="absolute inset-0 scale-110 bg-cover bg-center opacity-55 blur-2xl"
        style={{ backgroundImage: "url('/explainer-poster.jpg')" }}
        aria-hidden
      />

      {/* the explainer film — full-bleed, contained so captions never crop */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-contain"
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

      {/* legibility scrims */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050b] via-transparent to-[#05050b]/70"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#05050b] to-transparent"
        aria-hidden
      />
      {/* brand colour wash on the edges */}
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-accent/25 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[#C2136F]/25 blur-[120px]"
        aria-hidden
      />

      {reduceMotion && !started && (
        <button
          type="button"
          onClick={toggleSound}
          aria-label="הפעלת סרטון ההסבר"
          className="group absolute inset-0 z-20 grid place-items-center"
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
        className="absolute end-4 top-24 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-black/60 sm:top-28"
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

      {/* minimal chrome only — the captioned film is the star; the pitch is just below */}
      <div className="relative z-10 mt-auto flex flex-col items-center gap-3 px-4 pb-8">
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
