import Link from "next/link";

import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";

const CHIPS = ["אתרים", "דפי נחיתה", "בוטים חכמים", "אוטומציות", "שיווק"] as const;

/** The pitch, right under the full-screen film: a big headline, service
 *  chips and the primary calls to action, on the cream canvas. */
export function Intro() {
  return (
    <section id="intro" className="relative scroll-mt-24 overflow-hidden px-4 pt-16 pb-6 sm:pt-24 text-center">
      {/* soft colour wash */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-0 h-80 w-[48rem] max-w-[92%] -translate-x-1/2 rounded-full bg-[radial-gradient(60%_60%_at_50%_0%,rgba(107,63,228,0.18),rgba(194,19,111,0.1)_48%,transparent_74%)] blur-2xl"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <Reveal>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-accent shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent to-[#C2136F]" />
            סטודיו דיגיטלי · עיצוב פרימיום · תוצאות
          </div>

          <h1 className="mx-auto max-w-4xl text-balance text-[2.6rem] font-extrabold leading-[1.03] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            נוכחות דיגיטלית
            <span className="accent-gradient-text mt-1 block pb-1">שעובדת בשבילך</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg font-medium leading-relaxed text-slatecool sm:text-xl">
            אתרים חיים, דפי נחיתה ובוטים חכמים — שמביאים את האנשים הנכונים, בונים
            אמון, והופכים מבקרים לפניות.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mx-auto mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {CHIPS.map((chip) => (
              <li
                key={chip}
                className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-ivory backdrop-blur"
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
        </Reveal>
      </div>
    </section>
  );
}
