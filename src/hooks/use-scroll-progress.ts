"use client";

import { useState, useEffect, useRef } from "react";
import { debounce } from "@/lib/utils";
import type { UseScrollProgressReturn } from "@/types";

export function useScrollProgress(): UseScrollProgressReturn {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [direction, setDirection] = useState<"up" | "down">("down");
  const [isAtTop, setIsAtTop] = useState(true);
  const [isAtBottom, setIsAtBottom] = useState(false);

  const lastScrollY = useRef(0);

  useEffect(() => {
    function handleScroll(): void {
      const sy = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? sy / maxScroll : 0;

      setScrollY(sy);
      setScrollProgress(progress);
      setDirection(sy > lastScrollY.current ? "down" : "up");
      setIsAtTop(sy < 50);
      setIsAtBottom(sy >= maxScroll - 50);

      lastScrollY.current = sy;
    }

    const debouncedHandle = debounce(handleScroll, 10);

    window.addEventListener("scroll", debouncedHandle, { passive: true });
    handleScroll(); // initial

    return () => window.removeEventListener("scroll", debouncedHandle);
  }, []);

  return { scrollY, scrollProgress, direction, isAtTop, isAtBottom };
}
