"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** A thin champagne progress bar at the top, bound to page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-right bg-gradient-to-l from-champagne-soft via-champagne to-champagne-deep"
    />
  );
}
