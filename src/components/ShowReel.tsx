"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";

const SCENE_DURATION = 3600;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const riseItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const growBar: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function BrandScene() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="flex h-full flex-col justify-center gap-3.5 p-7"
    >
      <motion.div variants={riseItem} className="h-2 w-16 rounded-full bg-champagne" />
      <motion.div variants={growBar} className="h-6 w-4/5 origin-right rounded-md bg-white/[0.14]" />
      <motion.div variants={growBar} className="h-6 w-3/5 origin-right rounded-md bg-white/[0.08]" />
      <motion.div variants={riseItem} className="mt-3 flex items-center gap-3">
        <div className="h-10 w-32 rounded-lg bg-champagne" />
        <div className="h-10 w-24 rounded-lg border border-white/15" />
      </motion.div>
    </motion.div>
  );
}

function CatalogScene() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="grid h-full grid-cols-3 gap-3 p-6"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <motion.div
          key={index}
          variants={riseItem}
          className="flex flex-col gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] p-2.5"
        >
          <div className="aspect-square w-full rounded-md bg-white/[0.07]" />
          <div className="h-1.5 w-3/4 rounded-full bg-white/[0.14]" />
          <div className="h-1.5 w-1/2 rounded-full bg-champagne/60" />
        </motion.div>
      ))}
    </motion.div>
  );
}

function LandingScene() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="flex h-full flex-col items-center justify-center gap-3.5 p-7"
    >
      <motion.div variants={riseItem} className="h-2 w-14 rounded-full bg-champagne" />
      <motion.div variants={riseItem} className="h-5 w-2/3 rounded-md bg-white/[0.14]" />
      <motion.div variants={riseItem} className="h-10 w-36 rounded-lg bg-champagne" />
      <div className="mt-3 flex h-20 w-full items-end justify-center gap-3">
        {[0.5, 0.8, 0.65, 1].map((h, index) => (
          <motion.div
            key={index}
            initial={{ height: 0 }}
            animate={{ height: `${h * 100}%` }}
            transition={{ duration: 0.7, delay: 0.3 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="w-10 rounded-t-md bg-gradient-to-t from-champagne/30 to-champagne/80"
          />
        ))}
      </div>
    </motion.div>
  );
}

function ChatScene() {
  const bubbles = [
    { me: false, w: "w-3/5" },
    { me: true, w: "w-2/5" },
    { me: false, w: "w-1/2" },
  ];
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="flex h-full flex-col justify-center gap-3 p-7"
    >
      {bubbles.map((bubble, index) => (
        <motion.div
          key={index}
          variants={riseItem}
          className={`flex ${bubble.me ? "justify-start" : "justify-end"}`}
        >
          <div
            className={`${bubble.w} rounded-2xl px-4 py-3 ${
              bubble.me ? "bg-champagne/20 ring-1 ring-champagne/30" : "bg-white/[0.06]"
            }`}
          >
            <div className="h-1.5 w-full rounded-full bg-white/25" />
          </div>
        </motion.div>
      ))}
      <motion.div variants={riseItem} className="flex justify-end">
        <div className="flex gap-1 rounded-2xl bg-white/[0.06] px-4 py-3">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              className="h-1.5 w-1.5 rounded-full bg-slatecool"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity, delay: dot * 0.2 }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

interface Scene {
  readonly host: string;
  readonly node: React.ReactNode;
}

const SCENES: readonly Scene[] = [
  { host: "studio.multibrawn.co.il", node: <BrandScene /> },
  { host: "catalog.client.co.il", node: <CatalogScene /> },
  { host: "launch.client.co.il", node: <LandingScene /> },
  { host: "wa.multibrawn.co.il", node: <ChatScene /> },
];

/**
 * A self-contained, auto-playing showreel: a looping "product film" that builds
 * each kind of Multibrawn project inside an animated browser frame. Pauses to a
 * single static scene under prefers-reduced-motion.
 */
export function ShowReel() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((previous) => (previous + 1) % SCENES.length);
    }, SCENE_DURATION);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  const scene = SCENES[index] ?? SCENES[0];
  if (!scene) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-obsidian-800 shadow-card">
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-obsidian-700/60 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div
          className="mx-auto flex max-w-[70%] flex-1 items-center justify-center gap-2 overflow-hidden rounded-md bg-obsidian/70 px-3 py-1 text-[11px] text-slatecool"
          dir="ltr"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-champagne/70">
            <path d="M12 2a7 7 0 0 0-7 7v3H4v10h16V12h-1V9a7 7 0 0 0-7-7Zm5 10H7V9a5 5 0 0 1 10 0v3Z" fill="currentColor" />
          </svg>
          <AnimatePresence mode="wait">
            <motion.span
              key={scene.host}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25 }}
              className="truncate"
            >
              {scene.host}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <div className="relative aspect-[16/10] w-full bg-obsidian-700">
        <div className="absolute inset-0 bg-grid-faint [background-size:22px_22px] opacity-30" aria-hidden />
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            {scene.node}
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden>
          {SCENES.map((_, dotIndex) => (
            <span
              key={dotIndex}
              className={`h-1 rounded-full transition-all duration-300 ${
                dotIndex === index ? "w-5 bg-champagne" : "w-1.5 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
