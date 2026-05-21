"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { gsap, registerGSAPPlugins } from "@/lib/gsap/config";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { useCursorContext } from "@/context/cursor-context";
import { NAV_ITEMS, BRAND } from "@/config/brand";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ui/theme-toggle";
import NavDesktop from "./nav-desktop";
import NavMobile from "./nav-mobile";

/**
 * CLIENT — navigation bar.
 * Progress bar REMOVED — ScrollProgress in layout.tsx handles that globally.
 * This component owns: scroll-aware glass style, hide-on-scroll-down,
 * GSAP entrance, mobile drawer toggle.
 */
export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const { isAtTop, direction } = useScrollProgress();
  const { onMouseEnterLink, onMouseLeaveLink } = useCursorContext();

  // GSAP entrance on mount
  useEffect(() => {
    registerGSAPPlugins();
    const el = navRef.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.1 },
    );
  }, []);

  const isHidden = !isAtTop && direction === "down" && !open;

  return (
    <>
      <motion.header
        ref={navRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isAtTop
            ? "py-5 bg-transparent"
            : "py-3 glass border-b border-[var(--border)]",
        )}
        animate={{ y: isHidden ? -100 : 0, opacity: isHidden ? 0 : 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* ── NO inline progress bar here — see ScrollProgress in layout.tsx ── */}

        <div className="container-aura flex items-center justify-between">
          {/* Wordmark */}
          <Link
            href="/"
            className="relative z-10 font-display text-2xl font-bold tracking-[0.25em] text-[var(--text-primary)] hover:text-brand-primary transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:rounded"
            onMouseEnter={onMouseEnterLink}
            onMouseLeave={onMouseLeaveLink}
            aria-label={`${BRAND.name} — Home`}
          >
            {BRAND.name}
            <span className="text-brand-primary">.</span>
          </Link>

          {/* Desktop links */}
          <NavDesktop items={NAV_ITEMS} />

          {/* Right cluster: theme toggle + CTA + hamburger */}
          <div className="flex items-center gap-4">
            <ThemeToggle />

            <Link
              href="#products"
              className={cn(
                "hidden lg:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium tracking-wide",
                "bg-brand-primary text-brand-void hover:bg-brand-primary/90 transition-colors duration-300",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
              )}
              onMouseEnter={onMouseEnterLink}
              onMouseLeave={onMouseLeaveLink}
            >
              Shop Now
              <span aria-hidden>→</span>
            </Link>

            {/* Hamburger */}
            <button
              className="lg:hidden relative z-10 w-10 h-10 flex flex-col justify-center gap-[5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:rounded"
              onClick={() => setOpen((p) => !p)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <motion.span
                className="block h-[1.5px] w-6 bg-[var(--text-primary)] origin-center rounded-full"
                animate={{ rotate: open ? 45 : 0, y: open ? 6.5 : 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block h-[1.5px] w-6 bg-[var(--text-primary)] rounded-full"
                animate={{ opacity: open ? 0 : 1, x: open ? 8 : 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block h-[1.5px] w-6 bg-[var(--text-primary)] origin-center rounded-full"
                animate={{ rotate: open ? -45 : 0, y: open ? -6.5 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && <NavMobile items={NAV_ITEMS} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
