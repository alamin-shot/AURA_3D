"use client";

import { useEffect, useRef } from "react";
import {
  registerGSAPPlugins,
  killScrollTriggers,
  refreshScrollTrigger,
} from "./config";

/**
 * Drop-in hook for any page or layout that uses GSAP.
 * Registers plugins once on mount, refreshes on resize,
 * and cleans up all ScrollTriggers on unmount.
 *
 * @example
 * // In a section component:
 * useGSAPInit()
 */
export function useGSAPInit(): void {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    registerGSAPPlugins();
    initialized.current = true;

    // Refresh on resize (debounced internally by GSAP)
    const handleResize = () => refreshScrollTrigger();
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      killScrollTriggers();
    };
  }, []);
}
