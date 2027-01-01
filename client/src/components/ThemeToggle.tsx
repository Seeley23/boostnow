import { Moon, Sun } from "lucide-react";
import { useOptionalTheme } from "@/contexts/ThemeContext";
import { cn } from "@/lib/utils";

/**
 * Przełącznik jasny/ciemny motyw: słońce i księżyc płynnie się zamieniają
 * (obrót + zanikanie). Stan trzyma ThemeProvider (localStorage "theme",
 * klasa "dark" na <html>, wariant `dark:` w Tailwindzie).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useOptionalTheme();
  if (!toggleTheme) return null;
  const isDark = theme === "dark";
  const label = isDark ? "Włącz jasny motyw" : "Włącz ciemny motyw";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-border text-foreground/70 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
    >
      <Sun
        size={18}
        aria-hidden="true"
        className={cn(
          "absolute transition-all duration-300 ease-out motion-reduce:transition-none",
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        )}
      />
      <Moon
        size={18}
        aria-hidden="true"
        className={cn(
          "absolute transition-all duration-300 ease-out motion-reduce:transition-none",
          isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
        )}
      />
    </button>
  );
}
