import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { cn, useIsMounted } from "@/lib/utils";

const THEME_OPTIONS = [
  {
    value: "light",
    label: "Light",
    hint: "Bright & crisp",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    hint: "Low-light focus",
    icon: Moon,
  },
  {
    value: "system",
    label: "System",
    hint: "Syncs with OS",
    icon: Monitor,
  },
] as const;

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const mounted = useIsMounted();

  return (
    <div
      role="radiogroup"
      aria-label="Theme preference"
      className={cn("grid w-full max-w-xl grid-cols-3 gap-3 sm:gap-4", className)}
    >
      {THEME_OPTIONS.map(({ value, label, hint, icon: Icon }) => {
        const isActive = mounted && theme === value;

        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => setTheme(value)}
            className={cn(
              "group relative flex flex-col items-center justify-center gap-2.5 rounded-2xl border px-4 py-6 text-center transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-7",
              isActive
                ? "border-primary bg-primary text-primary-foreground shadow-md"
                : "border-border bg-card text-card-foreground hover:border-ring/60 hover:bg-accent/60"
            )}
          >
            <span
              className={cn(
                "flex size-11 items-center justify-center rounded-xl transition-colors",
                isActive
                  ? "bg-primary-foreground/15 text-primary-foreground"
                  : "bg-muted text-muted-foreground group-hover:text-foreground"
              )}
            >
              <Icon className="size-5" />
            </span>

            <div className="space-y-0.5">
              <p className="text-sm font-semibold tracking-tight sm:text-base">
                {label}
              </p>
              <p
                className={cn(
                  "text-[11px] sm:text-xs",
                  isActive
                    ? "text-primary-foreground/80"
                    : "text-muted-foreground"
                )}
              >
                {hint}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
