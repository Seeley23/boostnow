"use client";
import { motion, useReducedMotion, useScroll, useSpring, type MotionProps } from "framer-motion";
import type { RefObject } from "react";
import { cn } from "@/lib/utils";

/**
 * ScrollProgress (styl Motion-Primitives / Ibelick).
 * Cienki pasek postępu przewijania. Bez containerRef śledzi całą stronę.
 * Przy prefers-reduced-motion pasek nie "sprężynuje", tylko podąża za przewijaniem 1:1.
 */
export type ScrollProgressProps = {
  className?: string;
  springOptions?: Parameters<typeof useSpring>[1];
  containerRef?: RefObject<HTMLElement | null>;
} & Omit<MotionProps, "style">;

const DEFAULT_SPRING = { stiffness: 200, damping: 50, restDelta: 0.001 };

export function ScrollProgress({
  className,
  springOptions,
  containerRef,
  ...props
}: ScrollProgressProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll(
    containerRef ? { container: containerRef as RefObject<HTMLElement> } : {},
  );
  const spring = useSpring(scrollYProgress, { ...DEFAULT_SPRING, ...springOptions });

  return (
    <motion.div
      aria-hidden="true"
      className={cn("inset-x-0 top-0 h-1 origin-left", className)}
      style={{ scaleX: reduce ? scrollYProgress : spring }}
      {...props}
    />
  );
}
