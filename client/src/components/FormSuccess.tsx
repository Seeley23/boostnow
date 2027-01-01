import { useEffect, type ReactNode } from "react";
import { fireConfetti, SUCCESS_MESSAGE } from "@/lib/confetti";

/**
 * Shown in place of a form after it was sent. Plays the confetti once on mount,
 * so it only appears on success (this component is never rendered on an error).
 */
export function FormSuccess({
  children,
  className = "",
  messageClassName = "",
  as: Tag = "p",
}: {
  children?: ReactNode;
  className?: string;
  messageClassName?: string;
  as?: "p" | "h1" | "h2" | "h3";
}) {
  useEffect(() => {
    fireConfetti();
  }, []);
  return (
    <div role="status" className={className}>
      <Tag className={messageClassName}>{SUCCESS_MESSAGE}</Tag>
      {children}
    </div>
  );
}
