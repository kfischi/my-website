"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * A soft champagne spotlight that trails the pointer. It sits off-screen (and
 * therefore invisible) until a real pointer moves it, so on touch devices,
 * under prefers-reduced-motion, or on the Studio route it simply never appears
 * — no state, no re-renders.
 */
export function CursorGlow() {
  const pathname = usePathname();
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 140, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 140, damping: 22, mass: 0.4 });

  useEffect(() => {
    if (pathname?.startsWith("/studio")) {
      return;
    }
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) {
      return;
    }

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX - 250);
      y.set(event.clientY - 250);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y, pathname]);

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[500px] w-[500px] rounded-full opacity-60 mix-blend-screen"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(216,172,86,0.12),rgba(216,172,86,0.04)_40%,transparent_70%)]" />
    </motion.div>
  );
}
