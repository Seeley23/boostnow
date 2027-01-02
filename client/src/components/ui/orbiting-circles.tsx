/**
 * Icons that circle around the centre on one or two rings (CSS animation, no JS).
 * With prefers-reduced-motion the icons stand still on the ring.
 */
import { Children, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface OrbitingCirclesProps {
  children: ReactNode;
  /** Ring radius in px. */
  radius?: number;
  /** Icon bubble size in px. */
  iconSize?: number;
  /** Item width in px when items are wider than tall (text chips). Defaults to iconSize. */
  itemWidth?: number;
  /** Seconds per full turn. */
  duration?: number;
  reverse?: boolean;
  className?: string;
}

export function OrbitingCircles({ children, radius = 160, iconSize = 44, itemWidth, duration = 30, reverse = false, className }: OrbitingCirclesProps) {
  const items = Children.toArray(children);
  return (
    <>
      <div
        aria-hidden="true"
        className="orbit-ring pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-dashed"
        style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius }}
      />
      {items.map((child, i) => {
        const angle = (360 / items.length) * i;
        return (
          <div
            key={i}
            className={cn("orbit-item absolute left-1/2 top-1/2 flex items-center justify-center rounded-full", className)}
            style={
              {
                width: itemWidth ?? iconSize,
                height: iconSize,
                marginLeft: -(itemWidth ?? iconSize) / 2,
                marginTop: -iconSize / 2,
                transform: `rotate(${angle}deg) translateY(${radius}px) rotate(${-angle}deg)`,
                "--radius": radius,
                "--duration": `${duration}s`,
                animationDelay: `${-(duration / items.length) * i}s`,
                animationDirection: reverse ? "reverse" : "normal",
              } as CSSProperties
            }
          >
            {child}
          </div>
        );
      })}
    </>
  );
}
