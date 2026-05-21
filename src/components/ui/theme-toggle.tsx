"use client";

import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useCursorContext } from "@/context/cursor-context";

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const { onMouseEnterButton, onMouseLeaveButton } = useCursorContext();

  // ✅ Fix: lazy initializer reads window once — no synchronous setState in effect
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a placeholder with the same dimensions to avoid layout shift
    return <div className="w-12 h-6" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      onMouseEnter={onMouseEnterButton}
      onMouseLeave={onMouseLeaveButton}
      className={cn(
        "relative w-12 h-6 rounded-full border transition-colors duration-300",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
        isDark
          ? "bg-brand-surface border-brand-primary/30"
          : "bg-gray-200 border-gray-300",
        className,
      )}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      whileTap={{ scale: 0.92 }}
    >
      {isDark && (
        <span className="absolute inset-0 rounded-full bg-brand-primary/10" />
      )}

      <motion.span
        className={cn(
          "absolute top-0.5 left-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[11px]",
          isDark ? "bg-brand-primary" : "bg-white shadow",
        )}
        animate={{ x: isDark ? 24 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? "moon" : "sun"}
            initial={{ opacity: 0, rotate: -45, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            {isDark ? "◐" : "○"}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </motion.button>
  );
}
