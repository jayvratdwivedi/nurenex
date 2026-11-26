"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("nurenex-theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    }
  }, []);

  React.useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    root.setAttribute("data-theme", theme);
  }, [theme]);

  const isDark = theme === "dark";

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("nurenex-theme", next);
  };

  return (
    <motion.button
      onClick={toggle}
      whileTap={{ scale: 0.9 }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-3 focus-visible:ring-[var(--ring)]/50 active:not-aria-[haspopup]:translate-y-px",
        "bg-secondary text-secondary-foreground hover:bg-muted hover:text-foreground",
        "px-3 py-1.5 gap-2"
      )}
      aria-label="Toggle theme"
      aria-pressed={isDark}
    >
      <motion.div
        animate={{ rotate: isDark ? 90 : 0, scale: [1, 1.15, 1] }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="w-5 h-5"
      >
        {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </motion.div>
    </motion.button>
  );
}
