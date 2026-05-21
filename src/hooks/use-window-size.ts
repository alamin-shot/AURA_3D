"use client";

import { useEffect, useState } from "react";
import { debounce } from "@/lib/utils";

interface WindowSize {
  width: number;
  height: number;
  isMobile: boolean; // < 768
  isTablet: boolean; // 768–1023
  isDesktop: boolean; // >= 1024
}

const INITIAL: WindowSize = {
  width: 0,
  height: 0,
  isMobile: false,
  isTablet: false,
  isDesktop: false,
};

/**
 * Returns the current window dimensions and breakpoint flags.
 * Debounced to avoid excessive re-renders on resize.
 *
 * @example
 * const { isMobile, width } = useWindowSize()
 * if (isMobile) return <MobileNav />
 */
export function useWindowSize(): WindowSize {
  const [size, setSize] = useState<WindowSize>(INITIAL);

  useEffect(() => {
    function measure(): void {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setSize({
        width: w,
        height: h,
        isMobile: w < 768,
        isTablet: w >= 768 && w < 1024,
        isDesktop: w >= 1024,
      });
    }

    const onResize = debounce(measure, 120);

    measure();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return size;
}
