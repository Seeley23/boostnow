"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useTransform,
  useScroll,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useOptionalTheme } from "@/contexts/ThemeContext";

/**
 * Tracing Beam (Aceternity UI), dopasowany do BoostNow: mięta na jasnym tle,
 * szarość na ciemnym (zmienne --tb-* w index.css). Import z "framer-motion"
 * (zainstalowany w projekcie) zamiast "motion/react".
 */
export const TracingBeam = ({
  children,
  className,
  beamClassName,
}: {
  children: React.ReactNode;
  className?: string;
  /** Pozycja belki (zastępuje domyślne "-left-4 md:-left-20" ze źródła). */
  beamClassName?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    // "end end": postęp dochodzi do 1 dokładnie przy końcu strony (stopka), a nie wcześniej.
    offset: ["start start", "end end"],
  });
  const { theme } = useOptionalTheme();
  const dark = theme === "dark";

  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(0);

  // Wysokość treści zmienia się po załadowaniu sekcji, więc śledzimy ją na bieżąco.
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    setSvgHeight(el.offsetHeight);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setSvgHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 1], [50, svgHeight]),
    { stiffness: 500, damping: 90 },
  );
  const y2 = useSpring(
    useTransform(scrollYProgress, [0, 1], [50, svgHeight - 200]),
    { stiffness: 500, damping: 90 },
  );

  return (
    <motion.div
      ref={ref}
      className={cn("relative mx-auto h-full w-full max-w-4xl", className)}
    >
      <div
        className={cn(
          "absolute top-3",
          beamClassName ?? "-left-4 md:-left-20"
        )}
      >
        <motion.div
          transition={{ duration: 0.2, delay: 0.5 }}
          animate={{
            boxShadow:
              scrollYProgress.get() > 0
                ? "none"
                : "rgba(0, 0, 0, 0.24) 0px 3px 8px",
          }}
          className="border-netural-200 ml-[27px] flex h-4 w-4 items-center justify-center rounded-full border shadow-sm"
        >
          <motion.div
            transition={{ duration: 0.2, delay: 0.5 }}
            animate={{
              backgroundColor:
                scrollYProgress.get() > 0
                  ? dark ? "#0b1020" : "#ffffff"
                  : dark ? "#9aa0b3" : "#00c88a",
              borderColor:
                scrollYProgress.get() > 0
                  ? dark ? "#0b1020" : "#ffffff"
                  : dark ? "#6a7282" : "#007a55",
            }}
            className="h-2 w-2 rounded-full border border-neutral-300 bg-white"
          />
        </motion.div>
        <svg
          viewBox={`0 0 20 ${svgHeight}`}
          width="20"
          height={svgHeight}
          className="ml-4 block"
          aria-hidden="true"
        >
          <motion.path
            d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
            fill="none"
            stroke="#9091A0"
            strokeOpacity="0.16"
            transition={{ duration: 10 }}
          ></motion.path>
          <motion.path
            d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="1.25"
            className="motion-reduce:hidden"
            transition={{ duration: 10 }}
          ></motion.path>
          <defs>
            <motion.linearGradient
              id="gradient"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={y1}
              y2={y2}
            >
              <stop style={{ stopColor: "var(--tb-1)" }} stopOpacity="0"></stop>
              <stop style={{ stopColor: "var(--tb-1)" }}></stop>
              <stop offset="0.325" style={{ stopColor: "var(--tb-2)" }}></stop>
              <stop offset="1" style={{ stopColor: "var(--tb-3)" }} stopOpacity="0"></stop>
            </motion.linearGradient>
          </defs>
        </svg>
      </div>
      <div ref={contentRef}>{children}</div>
    </motion.div>
  );
};
