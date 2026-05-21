"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { Observer } from "gsap/Observer";
import { SplitText } from "gsap/SplitText"; // free since GSAP 3.12

let isRegistered = false;

export function registerGSAPPlugins(): void {
  if (isRegistered || typeof window === "undefined") return;

  gsap.registerPlugin(
    ScrollTrigger,
    TextPlugin,
    CustomEase,
    Flip,
    Observer,
    SplitText,
  );

  // Brand eases
  CustomEase.create("aura.smooth", "M0,0 C0.25,0.46 0.45,0.94 1,1");
  CustomEase.create("aura.power", "M0,0 C0.6,0 0.4,1 1,1");
  CustomEase.create("aura.snap", "M0,0 C0,0 0.15,1 1,1");
  CustomEase.create("aura.elastic", "M0,0 C0.1,-0.4 0.3,1.4 1,1");

  // ScrollTrigger global defaults
  ScrollTrigger.defaults({
    markers: process.env.NODE_ENV === "development" ? false : false,
    toggleActions: "play none none reverse",
  });

  // Refresh after fonts load (prevents misaligned triggers)
  if (document.fonts) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  // Refresh on image load
  window.addEventListener("load", () => ScrollTrigger.refresh());

  isRegistered = true;
}

export function killScrollTriggers(scope?: string | Element): void {
  if (scope) {
    ScrollTrigger.getAll()
      .filter((t) => {
        const el = t.trigger;
        if (!el) return false;
        return typeof scope === "string"
          ? el.matches(scope)
          : scope.contains(el);
      })
      .forEach((t) => t.kill());
  } else {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }
}

export function refreshScrollTrigger(): void {
  ScrollTrigger.refresh();
}

export { gsap, ScrollTrigger, SplitText };
