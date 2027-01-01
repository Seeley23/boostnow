import { cn } from "@/lib/utils";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Background Gradient (Aceternity UI) w miętowej palecie BoostNow:
 * mięta #00c88a / #33d9a3 / jasna mięta, baza jasna (#e3f3ed) lub granat (#0b1020) w ciemnym motywie.
 * Import z "framer-motion" (zainstalowany w projekcie) zamiast "motion/react".
 * Przy prefers-reduced-motion gradient stoi w miejscu.
 */
const GRADIENT =
  "bg-[radial-gradient(circle_farthest-side_at_0_100%,#00c88a,transparent),radial-gradient(circle_farthest-side_at_100%_0,#33d9a3,transparent),radial-gradient(circle_farthest-side_at_100%_100%,#b8f0dd,transparent),radial-gradient(circle_farthest-side_at_0_0,#00a676,#e3f3ed)] dark:bg-[radial-gradient(circle_farthest-side_at_0_100%,#00c88a,transparent),radial-gradient(circle_farthest-side_at_100%_0,#33d9a3,transparent),radial-gradient(circle_farthest-side_at_100%_100%,#007a55,transparent),radial-gradient(circle_farthest-side_at_0_0,#00a676,#0b1020)]";

export const BackgroundGradient = ({
  children,
  className,
  containerClassName,
  animate = true,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  animate?: boolean;
}) => {
  const reduceMotion = useReducedMotion();
  const run = animate && !reduceMotion;
  const variants = {
    initial: {
      backgroundPosition: "0 50%",
    },
    animate: {
      // W źródle pierwszy klucz to "0, 50%" (niepoprawna wartość CSS); tu "0 50%".
      backgroundPosition: ["0 50%", "100% 50%", "0 50%"],
    },
  };
  const motionProps = {
    variants: run ? variants : undefined,
    initial: run ? "initial" : undefined,
    animate: run ? "animate" : undefined,
    transition: run
      ? { duration: 5, repeat: Infinity, repeatType: "reverse" as const }
      : undefined,
    style: { backgroundSize: run ? "400% 400%" : undefined },
  };
  return (
    <div className={cn("relative p-[4px] group", containerClassName)}>
      <motion.div
        {...motionProps}
        className={cn(
          "absolute inset-0 rounded-3xl z-[1] opacity-60 group-hover:opacity-100 blur-xl  transition duration-500 will-change-transform",
          GRADIENT
        )}
      />
      <motion.div
        {...motionProps}
        className={cn("absolute inset-0 rounded-3xl z-[1] will-change-transform", GRADIENT)}
      />

      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
};
