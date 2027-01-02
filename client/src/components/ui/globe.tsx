/**
 * Decorative globe for the hero of the service pages (cobe, WebGL).
 * Loaded only in the browser, on screens from 768 px, and paused off screen
 or with prefers-reduced-motion. The globe sways around Poland so the Olsztyn marker stays in view. The text next to it carries all the meaning,
 * so the canvas is aria-hidden.
 */
import { useEffect, useRef } from "react";
import { useOptionalTheme } from "@/contexts/ThemeContext";
import { cn } from "@/lib/utils";

/** [lat, lon]. Olsztyn and Dobre Miasto: where BoostNow works from. */
const MARKERS: { location: [number, number]; size: number }[] = [
  { location: [53.7784, 20.4801], size: 0.09 },
  { location: [53.9847, 20.3594], size: 0.05 },
];

/** phi that turns the globe towards Poland (longitude ~20 E). */
const POLAND_PHI = 4.55;

export function Globe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useOptionalTheme();
  const dark = theme === "dark";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !window.matchMedia("(min-width: 768px)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let destroyed = false;
    let visible = true;
    let t = 0;
    const phi = POLAND_PHI;
    let raf = 0;
    let globe: { update: (s: { phi: number }) => void; destroy: () => void } | undefined;
    const observer = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    observer.observe(canvas);

    import("cobe").then(({ default: createGlobe }) => {
      if (destroyed) return;
      const size = canvas.clientWidth || 360;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: size * dpr,
        height: size * dpr,
        phi,
        theta: 0.62,
        dark: dark ? 1 : 0,
        diffuse: dark ? 1.4 : 1.2,
        mapSamples: 14000,
        mapBrightness: dark ? 5 : 6,
        baseColor: dark ? [0.16, 0.19, 0.3] : [1, 1, 1],
        markerColor: [0, 0.78, 0.54],
        glowColor: dark ? [0.1, 0.15, 0.3] : [0.92, 0.94, 0.96],
        markers: MARKERS,
      });
      const tick = () => {
        if (!reduced && visible) {
          t += 0.008;
          globe?.update({ phi: POLAND_PHI + Math.sin(t) * 0.55 });
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });

    return () => {
      destroyed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      globe?.destroy();
    };
  }, [dark]);

  return (
    <div aria-hidden="true" className={cn("relative mx-auto hidden aspect-square w-full max-w-[22rem] md:block", className)}>
      <canvas ref={canvasRef} className="h-full w-full [contain:layout_paint_size]" />
    </div>
  );
}
