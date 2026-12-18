"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Bencho-inspired tactile Slide-to-Confirm COD control (LTR & RTL friendly).
 */
export function SlideToConfirm({
  label,
  releaseLabel,
  submittingLabel,
  isSubmitting,
  disabled,
  isRtl = false,
  onConfirm,
}: {
  label: string;
  releaseLabel: string;
  submittingLabel: string;
  isSubmitting?: boolean;
  disabled?: boolean;
  isRtl?: boolean;
  onConfirm: () => void;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [completed, setCompleted] = useState(false);
  const [dragging, setDragging] = useState(false);
  const x = useMotionValue(0);

  const progress = useTransform(x, (val) => Math.min(1, Math.abs(val) / 220));
  const textOpacity = useTransform(progress, [0, 0.5], [1, 0.15]);

  const handleDragEnd = () => {
    setDragging(false);
    const width = trackRef.current?.clientWidth ?? 300;
    const threshold = Math.max(140, width - 86);
    const moved = Math.abs(x.get());
    if (moved >= threshold * 0.72 && !disabled && !isSubmitting) {
      setCompleted(true);
      onConfirm();
    } else {
      x.set(0);
    }
  };

  return (
    <div
      ref={trackRef}
      className={cn(
        "relative flex h-15 w-full items-center overflow-hidden rounded-full border border-hairline bg-surface p-1.5 select-none transition-colors",
        completed && "bg-emerald-brand border-emerald-brand",
        disabled && "opacity-50 pointer-events-none"
      )}
    >
      <motion.span
        style={{ opacity: textOpacity }}
        className={cn(
          "pointer-events-none w-full text-center font-mono text-xs uppercase tracking-[0.12em]",
          completed ? "text-emerald-ink" : "text-ink"
        )}
      >
        {isSubmitting
          ? submittingLabel
          : dragging
            ? releaseLabel
            : label}
      </motion.span>

      <motion.div
        drag={disabled || isSubmitting || completed ? false : "x"}
        dragConstraints={
          isRtl
            ? { left: -240, right: 0 }
            : { left: 0, right: 240 }
        }
        dragElastic={0.08}
        dragMomentum={false}
        style={{ x }}
        onDragStart={() => setDragging(true)}
        onDragEnd={handleDragEnd}
        whileTap={{ scale: 0.96 }}
        className={cn(
          "absolute top-1.5 start-1.5 flex h-12 w-14 cursor-grab active:cursor-grabbing items-center justify-center rounded-full shadow-md transition-colors",
          completed ? "bg-lilac text-[#111211]" : "bg-emerald-brand text-emerald-ink"
        )}
        role="button"
        aria-label={label}
        onClick={() => {
          // Keyboard & tap fallback for accessibility
          if (!disabled && !isSubmitting && !completed) {
            setCompleted(true);
            onConfirm();
          }
        }}
      >
        {isSubmitting ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : completed ? (
          <Check className="h-5 w-5" />
        ) : isRtl ? (
          <ArrowLeft className="h-5 w-5" />
        ) : (
          <ArrowRight className="h-5 w-5" />
        )}
      </motion.div>
    </div>
  );
}
