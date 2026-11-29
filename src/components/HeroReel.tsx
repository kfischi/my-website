"use client";

import { useReducedMotion } from "framer-motion";

/**
 * The hero showcase: a looping cinematic reel built from real client footage
 * and imagery, framed like a browser window. Under prefers-reduced-motion it
 * shows the poster still instead of autoplaying.
 */
export function HeroReel() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="overflow-hidden rounded-xl border border-black/[0.08] bg-obsidian-800 shadow-card">
      <div className="flex items-center gap-3 border-b border-black/[0.06] bg-obsidian-700/60 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
        </div>
        <div
          className="mx-auto flex max-w-[70%] flex-1 items-center justify-center gap-2 rounded-md bg-obsidian/70 px-3 py-1 text-[11px] text-slatecool"
          dir="ltr"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          multibrawn.co.il
        </div>
      </div>

      <div className="relative aspect-[16/10] w-full bg-obsidian-700">
        {reduceMotion ? (
          <img
            src="/hero-reel-poster.jpg"
            alt="הצצה לעבודות של Multi Studio"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/hero-reel.mp4"
            poster="/hero-reel-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="הצצה לעבודות של Multi Studio"
          />
        )}
      </div>
    </div>
  );
}
