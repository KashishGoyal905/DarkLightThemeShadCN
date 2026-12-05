import { useTheme } from "next-themes";
import { Heart } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle";
import { useIsMounted } from "@/lib/utils";

export function App() {
  const { theme, resolvedTheme } = useTheme();
  const mounted = useIsMounted();

  const userTheme = mounted ? (theme ?? "system") : "system";
  const activeTheme = mounted ? (resolvedTheme ?? "light") : "light";

  return (
    <div className="relative flex h-dvh w-full flex-col justify-between overflow-hidden bg-background text-foreground antialiased">
      {/* Subtle radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,var(--color-muted),transparent)]"
      />

      {/* Main Centered Content */}
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-7 px-4 text-center sm:px-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-2xs">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            <span>shadcn/ui &middot; Tailwind v4 &middot; next-themes</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Theme Modes
          </h1>
        </div>

        {/* Three Big Theme Buttons */}
        <ThemeToggle />

        {/* Live Theme Details */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 shadow-2xs">
            <span className="text-muted-foreground">User Theme</span>
            <span className="rounded bg-muted px-2 py-0.5 font-mono font-medium text-foreground capitalize">
              {userTheme}
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 shadow-2xs">
            <span className="text-muted-foreground">Resolved Theme</span>
            <span className="rounded bg-muted px-2 py-0.5 font-mono font-medium text-foreground capitalize">
              {activeTheme}
            </span>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="w-full py-4 text-center text-xs text-muted-foreground">
        <p className="inline-flex items-center gap-1.5">
          <span>Made with</span>
          <Heart className="size-3.5 fill-rose-500 text-rose-500" />
          <span>by Kashish</span>
        </p>
      </footer>
    </div>
  );
}

export default App;
