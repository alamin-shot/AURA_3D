"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import type { CursorVariant, UseCursorReturn } from "@/types";

interface CursorPosition {
  x: number;
  y: number;
}

interface UseCursorFullReturn extends UseCursorReturn {
  position: CursorPosition;
  isVisible: boolean;
  dotRef: React.RefObject<HTMLDivElement | null>;
  ringRef: React.RefObject<HTMLDivElement | null>;
}

export function useCursor(): UseCursorFullReturn {
  const [cursorVariant, setCursorVariantState] =
    useState<CursorVariant>("default");
  const [cursorText, setCursorTextState] = useState<string>("");
  const [position, setPosition] = useState<CursorPosition>({
    x: -100,
    y: -100,
  });
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Use refs for the actual DOM position to avoid re-renders
  const posRef = useRef<CursorPosition>({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  const setCursorVariant = useCallback((variant: CursorVariant) => {
    setCursorVariantState(variant);
  }, []);

  const setCursorText = useCallback((text: string) => {
    setCursorTextState(text);
  }, []);

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    function onMouseMove(e: MouseEvent): void {
      posRef.current = { x: e.clientX, y: e.clientY };
    }

    function onMouseEnter(): void {
      setIsVisible(true);
    }
    function onMouseLeave(): void {
      setIsVisible(false);
    }

    // RAF loop for smooth cursor movement
    function animate(): void {
      const { x, y } = posRef.current;

      if (dotRef.current) {
        dotRef.current.style.left = `${x}px`;
        dotRef.current.style.top = `${y}px`;
      }

      // Lerp the ring for trailing effect
      if (ringRef.current) {
        const rect = ringRef.current.getBoundingClientRect();
        const ringX = rect.left + rect.width / 2;
        const ringY = rect.top + rect.height / 2;
        const lerpFac = 0.12;

        const newX = ringX + (x - ringX) * lerpFac;
        const newY = ringY + (y - ringY) * lerpFac;

        ringRef.current.style.left = `${newX}px`;
        ringRef.current.style.top = `${newY}px`;
      }

      setPosition({ x, y });
      rafRef.current = requestAnimationFrame(animate);
    }

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseleave", onMouseLeave);

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return {
    cursorVariant,
    setCursorVariant,
    cursorText,
    setCursorText,
    position,
    isVisible,
    dotRef,
    ringRef,
  };
}
