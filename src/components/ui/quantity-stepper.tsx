"use client";

import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  ariaLabelDecrease?: string;
  ariaLabelIncrease?: string;
  className?: string;
}

/**
 * Shared branded pill quantity stepper (- / count / +) with smooth numeric transitions.
 */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  size = "md",
  ariaLabelDecrease = "Decrease quantity",
  ariaLabelIncrease = "Increase quantity",
  className,
}: QuantityStepperProps) {
  const canDec = value > min;
  const canInc = value < max;
  const btnCls =
    size === "sm"
      ? "inline-flex h-8 w-8 items-center justify-center rounded-full"
      : "inline-flex h-10 w-10 items-center justify-center rounded-full";

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-hairline bg-surface p-0.5 select-none",
        className
      )}
    >
      <motion.button
        type="button"
        whileTap={canDec ? { scale: 0.88 } : undefined}
        disabled={!canDec}
        onClick={() => canDec && onChange(value - 1)}
        aria-label={ariaLabelDecrease}
        className={cn(
          btnCls,
          "transition-colors",
          canDec
            ? "text-ink hover:bg-elevated hover:text-emerald-brand cursor-pointer"
            : "text-muted/40 cursor-not-allowed"
        )}
      >
        <Minus className="h-3.5 w-3.5" />
      </motion.button>

      <div
        className={cn(
          "relative flex justify-center overflow-hidden font-mono font-bold tabular-nums text-ink",
          size === "sm" ? "w-7 text-xs" : "w-9 text-sm"
        )}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>

      <motion.button
        type="button"
        whileTap={canInc ? { scale: 0.88 } : undefined}
        disabled={!canInc}
        onClick={() => canInc && onChange(value + 1)}
        aria-label={ariaLabelIncrease}
        className={cn(
          btnCls,
          "transition-colors",
          canInc
            ? "text-ink hover:bg-elevated hover:text-emerald-brand cursor-pointer"
            : "text-muted/40 cursor-not-allowed"
        )}
      >
        <Plus className="h-3.5 w-3.5" />
      </motion.button>
    </div>
  );
}
