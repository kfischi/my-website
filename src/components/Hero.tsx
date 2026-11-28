"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { useRef } from "react";

import { prettyHost } from "@/lib/utils";
import type { Project } from "@/types/project";

import { BrowserFrame } from "./BrowserFrame";
import { CountUp } from "./CountUp";
import { Magnetic } from "./Magnetic";
import { UiPreview } from "./UiPreview";

const STATS: readonly {
  to: number;
  prefix?: string;
  suffix?: string;
  label: string;
}[] = [
  { to: 1, prefix: "<", suffix: "s", label: "זמן טעינה" },
  { to: 100, suffix: "%", label: "קוד ייעודי" },
  { to: 24, suffix: "/7", label: "סוכני AI" },
];

export function Hero({ project }: { readonly project: Project }) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const showcaseY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -70]);

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.09 } },
  };

  const item: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden px-4 pb-20 pt-32 sm:pt-40"
    >
      {/* ambient spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-radial-spotlight" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:60px_60px] [mask-image:radial-gradient(60%_50%_at_50%_0%,black,transparent)] opacity-60"
        aria-hidden
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]"
      >
        <div>
          <motion.div variants={item} className="section-eyebrow mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-champagne animate-pulse-soft" />
            סטודיו דיגיטלי הנדסי
          </motion.div>

          <motion.h1
            variants={item}
            className="text-balance font-serif text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            אנחנו מהנדסים נוכחות דיגיטלית
            <br />
            <span className="champagne-gradient-text">שעובדת בשבילך.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-slatecool"
          >
            פלטפורמות Next.js שנטענות במהירות, דפי נחיתה שממירים ואוטומציות AI
            ווואטסאפ שעובדות לבד — נבנה עבורך מערכת שמייצרת חשיפה, לידים וחיבורים
            עסקיים לאורך זמן, לא רק אתר יפה.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex rounded-xl bg-champagne px-6 py-3.5 text-sm font-semibold text-obsidian shadow-glow transition-transform hover:scale-[1.02]"
              >
                התחלת פרויקט
              </a>
            </Magnetic>
            <a
              href="#projects"
              className="rounded-xl border border-white/[0.1] px-6 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-white/[0.04]"
            >
              לצפייה בעבודות
            </a>
          </motion.div>

          <motion.dl variants={item} className="mt-12 flex gap-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-serif text-2xl font-bold text-ivory">
                  <CountUp to={stat.to} prefix={stat.prefix} suffix={stat.suffix} />
                </dt>
                <dd className="mt-1 text-xs tracking-wide text-slatecool">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          variants={item}
          style={{ y: showcaseY }}
          className="relative"
        >
          <div
            className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-champagne/[0.06] blur-2xl"
            aria-hidden
          />
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <BrowserFrame host={prettyHost(project.liveUrl)}>
              <UiPreview project={project} />
            </BrowserFrame>
          </motion.div>

          <div className="glass-surface absolute -bottom-5 start-6 flex items-center gap-3 rounded-xl border border-white/[0.08] px-4 py-3 shadow-card">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-champagne/15 text-champagne">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="m5 13 4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-ivory">פרויקט חי</p>
              <p className="text-[11px] text-slatecool">{project.sector}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
