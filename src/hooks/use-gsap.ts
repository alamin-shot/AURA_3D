"use client";

import { useEffect, useRef, useCallback } from "react";
import type { RefObject } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap/config";
import { registerGSAPPlugins } from "@/lib/gsap/config";
import { EASING, SCROLL_CONFIG } from "@/config/animations";

interface UseGSAPScrollOptions {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  once?: boolean;
  markers?: boolean;
}

/**
 * Registers GSAP plugins once on mount.
 * Call at the top of your root layout or page.
 */
export function useGSAPInit(): void {
  useEffect(() => {
    registerGSAPPlugins();
  }, []);
}

/**
 * Animate an element from→to when it enters the viewport.
 * Automatically cleans up on unmount.
 */
export function useGSAPScrollAnimation<T extends Element>(
  ref: RefObject<T | null>,
  options: UseGSAPScrollOptions,
): void {
  const {
    from,
    to,
    start = SCROLL_CONFIG.start,
    end = SCROLL_CONFIG.end,
    scrub = false,
    once = true,
    markers = false,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    registerGSAPPlugins();

    gsap.set(el, from);

    const trigger = ScrollTrigger.create({
      trigger: el,
      start,
      end,
      markers,
      scrub,
      onEnter: () => gsap.to(el, { ...to, ease: EASING.power }),
      onLeaveBack: once ? undefined : () => gsap.to(el, { ...from }),
    });

    return () => trigger.kill();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}

/**
 * Create a GSAP context scoped to a container ref.
 * Returns a cleanup function — useful for complex timelines.
 */
export function useGSAPContext(
  ref: RefObject<Element | null>,
  build: (context: gsap.Context) => void,
  deps: React.DependencyList = [],
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    registerGSAPPlugins();

    const ctx = gsap.context(build, el);
    return () => ctx.revert();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

/**
 * Attach a GSAP timeline to hover events on a ref.
 */
export function useGSAPHover<T extends Element>(
  ref: RefObject<T | null>,
  buildTimeline: () => gsap.core.Timeline,
): void {
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const onEnter = useCallback(() => {
    tlRef.current?.play();
  }, []);

  const onLeave = useCallback(() => {
    tlRef.current?.reverse();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    registerGSAPPlugins();
    tlRef.current = buildTimeline();

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      tlRef.current?.kill();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
