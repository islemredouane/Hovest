"use client";

import { motion } from "motion/react";
import { EASE_EDITORIAL } from "@/lib/motion";

/**
 * Remounts across Next.js App Router route transitions inside [locale],
 * giving navigation (Drops -> Panier/Checkout -> Product PDP) a silky editorial reveal
 * while persistent HeaderDock, drawers, and Footer stay anchored in layout.tsx.
 */
export default function LocaleTemplate({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}
