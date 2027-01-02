import { motion, useReducedMotion, type MotionStyle, type Transition } from "framer-motion";

import { cn } from "@/lib/utils";

interface BorderBeamProps {
  /** Długość wiązki w px. */
  size?: number;
  /** Czas jednego okrążenia w sekundach. */
  duration?: number;
  /** Opóźnienie startu w sekundach. */
  delay?: number;
  /** Klasy gradientu wiązki, np. "from-transparent via-primary to-transparent". */
  className?: string;
  style?: React.CSSProperties;
  reverse?: boolean;
  /** Początkowe przesunięcie wiązki w % obwodu (0-100). */
  initialOffset?: number;
  /** Grubość obwódki w px. */
  borderWidth?: number;
  transition?: Transition;
}

/**
 * Świecąca wiązka biegnąca po obwódce rodzica (Magic UI BorderBeam).
 * Rodzic musi mieć `relative overflow-hidden` i zaokrąglone rogi.
 * Przy prefers-reduced-motion wiązka stoi w miejscu, bez animacji.
 */
export const BorderBeam = ({
  className,
  size = 50,
  delay = 0,
  duration = 6,
  reverse = false,
  initialOffset = 0,
  borderWidth = 1,
  transition,
  style,
}: BorderBeamProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
      style={{ borderWidth: `${borderWidth}px`, borderStyle: "solid" }}
    >
      <motion.div
        className={cn(
          "absolute aspect-square bg-gradient-to-l from-transparent via-primary to-transparent",
          className
        )}
        style={
          {
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            ...style,
          } as MotionStyle
        }
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={
          reduceMotion
            ? { offsetDistance: `${initialOffset}%` }
            : { offsetDistance: reverse ? [`${100 - initialOffset}%`, `${-initialOffset}%`] : [`${initialOffset}%`, `${100 + initialOffset}%`] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { repeat: Infinity, ease: "linear", duration, delay: -delay, ...transition }
        }
      />
    </div>
  );
};
