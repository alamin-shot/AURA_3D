import type { RefObject } from "react";
import { gsap } from "gsap";
import { EASING } from "@/config/animations";

interface HeroTimelineRefs {
  eyebrowRef: RefObject<HTMLElement | null>;
  titleRef: RefObject<HTMLElement | null>;
  subtitleRef: RefObject<HTMLElement | null>;
  ctaRef: RefObject<HTMLElement | null>;
  scrollRef: RefObject<HTMLElement | null>;
  overlayRef?: RefObject<HTMLElement | null>;
}

/** Creates and returns the hero entrance GSAP timeline. Call .play() when ready. */
export function createHeroTimeline(refs: HeroTimelineRefs): gsap.core.Timeline {
  const { eyebrowRef, titleRef, subtitleRef, ctaRef, scrollRef, overlayRef } =
    refs;

  const tl = gsap.timeline({ paused: true, defaults: { ease: EASING.power } });

  // Fade out loading overlay if present
  if (overlayRef?.current) {
    tl.to(overlayRef.current, { opacity: 0, duration: 0.5 }, 0);
  }

  // Eyebrow badge
  if (eyebrowRef.current) {
    tl.fromTo(
      eyebrowRef.current,
      { opacity: 0, y: 20, filter: "blur(8px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7 },
      0.2,
    );
  }

  // Title — split into lines
  if (titleRef.current) {
    const lines = titleRef.current.querySelectorAll(".hero-line");
    tl.fromTo(
      lines,
      { y: "110%", opacity: 0 },
      { y: "0%", opacity: 1, duration: 1, stagger: 0.12, ease: EASING.expo },
      0.35,
    );
  }

  // Subtitle
  if (subtitleRef.current) {
    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.75 },
      0.7,
    );
  }

  // CTA buttons
  if (ctaRef.current) {
    const buttons = ctaRef.current.querySelectorAll("button, a");
    tl.fromTo(
      buttons,
      { opacity: 0, y: 20, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1 },
      0.85,
    );
  }

  // Scroll indicator
  if (scrollRef.current) {
    tl.fromTo(
      scrollRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.6 },
      1.1,
    );
  }

  return tl;
}
