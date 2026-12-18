"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Thin tactile scroll progress indicator anchored cleanly below the sticky navbar.
 */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-[calc(4.5rem+env(safe-area-inset-top))] sm:top-[calc(5rem+env(safe-area-inset-top))] z-30 h-[2px] origin-left bg-emerald-brand/85 pointer-events-none"
      aria-hidden
    />
  );
}
