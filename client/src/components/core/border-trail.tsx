/**
 * A light that runs around the border of its parent (parent must be `relative`
 * with a border-radius). Decorative; switched off for prefers-reduced-motion.
 */
import { motion, useReducedMotion, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";

interface BorderTrailProps {
  className?: string;
  /** Length of the light in px. */
  size?: number;
  /** Seconds per lap. */
  duration?: number;
  transition?: Transition;
}

export function BorderTrail({ className, size = 60, duration = 6, transition }: BorderTrailProps) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
    >
      <motion.div
        className={cn("absolute aspect-square", className)}
        style={{ width: size, offsetPath: `rect(0 auto auto 0 round ${size}px)` }}
        animate={{ offsetDistance: ["0%", "100%"] }}
        transition={{ repeat: Infinity, duration, ease: "linear", ...transition }}
      />
    </div>
  );
}
