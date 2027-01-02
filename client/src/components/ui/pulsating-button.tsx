import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";

interface PulsatingButtonProps extends React.ComponentProps<"button"> {
  /** Kolor fali. Domyślnie miętowy kolor strony (--primary). */
  pulseColor?: string;
  /** Czas jednego impulsu. */
  duration?: string;
  /** Jak daleko fala wychodzi poza przycisk. */
  distance?: string;
  /** Styl animacji. */
  variant?: "pulse" | "ripple";
  /** Renderuj jako dziecko (np. <a>), z zachowaniem stylu i animacji. */
  asChild?: boolean;
}

/**
 * Przycisk z pulsującą falą (Magic UI PulsatingButton), dopasowany do palety BoostNow.
 * Animacja (klasy .pulsating-cta w index.css) wyłącza się przy prefers-reduced-motion.
 */
export const PulsatingButton = React.forwardRef<HTMLButtonElement, PulsatingButtonProps>(
  (
    {
      className,
      children,
      pulseColor = "var(--primary)",
      duration = "1.8s",
      distance = "10px",
      variant = "pulse",
      asChild = false,
      style,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        data-variant={variant}
        className={cn(
          "pulsating-cta relative inline-flex cursor-pointer items-center justify-center gap-2 bg-primary text-primary-foreground text-center",
          className
        )}
        style={
          {
            "--pulse-color": pulseColor,
            "--duration": duration,
            "--distance": distance,
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

PulsatingButton.displayName = "PulsatingButton";
