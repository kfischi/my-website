"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  readonly to: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly duration?: number;
}

/** Counts from 0 → `to` once when scrolled into view. */
export function CountUp({ to, prefix = "", suffix = "", duration = 1.4 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) {
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setAnimated(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, to, duration]);

  const value = reduceMotion ? to : animated;

  return (
    <span ref={ref} dir="ltr">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
