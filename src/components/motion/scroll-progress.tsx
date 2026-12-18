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
      className="fixed inset-x-0 top-18 sm:top-20 z-30 h-[2px] origin-left bg-emerald-brand/85 pointer-events-none"
      aria-hidden
    />
  );
}
