import type { RefObject } from "react";
import { gsap } from "gsap";
import { EASING } from "@/config/animations";

interface NavTimelineRefs {
  navRef: RefObject<HTMLElement | null>;
  logoRef: RefObject<HTMLElement | null>;
  linksRef: RefObject<HTMLElement | null>;
  ctaRef: RefObject<HTMLElement | null>;
}

/**
 * Creates the nav entrance GSAP timeline.
 * Call .play() from a useEffect in Navigation/index.tsx.
 */
export function createNavEntranceTimeline(
  refs: NavTimelineRefs,
): gsap.core.Timeline {
  const { navRef, logoRef, linksRef, ctaRef } = refs;

  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: EASING.power },
  });

  if (navRef.current) {
    tl.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.85 },
      0,
    );
  }

  if (logoRef.current) {
    tl.fromTo(
      logoRef.current,
      { opacity: 0, x: -16 },
      { opacity: 1, x: 0, duration: 0.6 },
      0.2,
    );
  }

  if (linksRef.current) {
    const links = linksRef.current.querySelectorAll("a");
    tl.fromTo(
      links,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 },
      0.32,
    );
  }

  if (ctaRef.current) {
    tl.fromTo(
      ctaRef.current,
      { opacity: 0, scale: 0.88 },
      { opacity: 1, scale: 1, duration: 0.5 },
      0.52,
    );
  }

  return tl;
}
