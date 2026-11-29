"use client";

import { useState } from "react";

import { Reveal } from "./Reveal";

/**
 * Explainer video section. Shows a poster with a play button; on click it
 * loads and plays the full explainer with sound (user-initiated, so no
 * autoplay-with-audio issues). The video is not fetched until the visitor
 * presses play (no poster-less bandwidth cost on load).
 */
export function Explainer() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="explainer" className="scroll-mt-24 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="section-eyebrow mb-4">סרטון הסבר</span>
          <h2 className="max-w-2xl text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">
            ככה זה נראה — אתרים חיים, בוטים שעונים, ולידים שנכנסים.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slatecool">
            דקה אחת שמראה את העבודה עצמה: הירו, גלילה, צ׳אטבוטים ו-וואטסאפ — על אתרים אמיתיים.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="group relative mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-obsidian-800 shadow-card">
            <div className="relative aspect-video w-full">
              {playing ? (
                <video
                  className="absolute inset-0 h-full w-full"
                  src="/explainer.mp4"
                  poster="/explainer-poster.jpg"
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                >
                  <track kind="captions" />
                </video>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="הפעלת סרטון ההסבר"
                  className="absolute inset-0 h-full w-full cursor-pointer"
                >
                  <img
                    src="/explainer-poster.jpg"
                    alt="סרטון הסבר של Multibrawn — אתרים, צ׳אטבוטים ולידים"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-obsidian/30"
                    aria-hidden
                  />
                  <span className="pointer-events-none absolute inset-0 grid place-items-center">
                    <span className="grid h-20 w-20 place-items-center rounded-full bg-accent-button shadow-glow transition-transform duration-300 group-hover:scale-110">
                      <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" className="translate-x-0.5 text-white">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                  <span className="pointer-events-none absolute bottom-5 start-6 text-sm font-medium text-ivory/90">
                    לחצו לצפייה · 1:20
                  </span>
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
