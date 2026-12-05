"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Full-screen cinematic hero that serves a device-shaped film:
 * - Desktop: the 16:9 explainer, full-bleed cover.
 * - Mobile: a dedicated 9:16 vertical explainer that fills the whole phone
 *   screen at full resolution with large, readable captions.
 * The right source is chosen on mount by viewport, so neither device gets a
 * cropped "zoom-in". Under prefers-reduced-motion the film holds on its poster.
 */
const DESKTOP = { src: "/explainer.mp4", poster: "/explainer-poster.jpg" };
const MOBILE = { src: "/explainer-mobile.mp4", poster: "/explainer-mobile-poster.jpg" };

export function Hero() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);
  const [media, setMedia] = useState(DESKTOP);

  useEffect(() => {
    // Choose by the screen's shape, not its width: a portrait screen (phones)
    // gets the 9:16 film, a landscape screen (desktop/TV) gets the 16:9 film —
    // so a wide screen never shows the vertical cut, and a tall one never shows
    // the horizontal one.
    const mq = window.matchMedia("(max-aspect-ratio: 1/1)");
    const apply = () => setMedia(mq.matches ? MOBILE : DESKTOP);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    video.muted = true;
    const play = video.play();
    if (play) {
      play.then(() => setStarted(true)).catch(() => undefined);
    }
  }, [reduceMotion, media]);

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
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#05050b]"
    >
      <video
        ref={videoRef}
        key={media.src}
        className="absolute inset-0 h-full w-full object-cover"
        src={media.src}
        poster={media.poster}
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050b]/80 via-transparent to-[#05050b]/40"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#05050b] to-transparent"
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
        className="absolute end-3 top-20 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3.5 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-black/70 sm:end-4 sm:top-24"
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

      {/* scroll cue */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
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
