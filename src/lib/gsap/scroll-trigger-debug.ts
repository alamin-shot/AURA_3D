"use client";

import { useEffect } from "react";
import { ScrollTrigger, registerGSAPPlugins } from "@/lib/gsap/config";

interface UseScrollTriggerDebugOptions {
  enabled?: boolean;
  markers?: boolean;
}

interface UseScrollTriggerDebugReturn {
  refresh: () => void;
  killAll: () => void;
  logAll: () => void;
  count: () => number;
}

/**
 * Development hook for diagnosing ScrollTrigger issues.
 * Zero effect in production (enabled = false).
 */
export function useScrollTriggerDebug(
  options: UseScrollTriggerDebugOptions = {},
): UseScrollTriggerDebugReturn {
  const { enabled = process.env.NODE_ENV === "development", markers = false } =
    options;

  // ✅ Define plain functions — no useCallback (React Compiler compatible)
  function refresh() {
    ScrollTrigger.refresh();
    if (enabled)
      console.log(
        "[GSAP] ScrollTrigger refreshed — total:",
        ScrollTrigger.getAll().length,
      );
  }

  function killAll() {
    const n = ScrollTrigger.getAll().length;
    ScrollTrigger.getAll().forEach((t) => t.kill());
    if (enabled) console.log(`[GSAP] Killed ${n} ScrollTrigger instance(s)`);
  }

  function logAll() {
    const instances = ScrollTrigger.getAll();
    if (!instances.length) {
      console.log("[GSAP] No active ScrollTriggers");
      return;
    }
    console.table(
      instances.map((t, i) => ({
        index: i,
        id: t.vars.id ?? "—",
        progress: t.progress.toFixed(3),
        isActive: t.isActive,
        start: t.start.toFixed(0),
        end: t.end.toFixed(0),
      })),
    );
  }

  function count() {
    return ScrollTrigger.getAll().length;
  }

  useEffect(() => {
    if (!enabled) return;

    registerGSAPPlugins();

    if (markers) ScrollTrigger.defaults({ markers: true });

    const instances = ScrollTrigger.getAll();
    console.group(
      "%c[GSAP ScrollTrigger Debug]",
      "color:#00f5d4; font-weight:bold",
    );
    console.log(`Active instances: ${instances.length}`);
    if (instances.length > 0) {
      console.table(
        instances.map((t, i) => ({
          index: i,
          id: t.vars.id ?? "—",
          trigger:
            t.trigger instanceof Element
              ? t.trigger.className.slice(0, 40)
              : "—",
          start: t.start.toFixed(0),
          end: t.end.toFixed(0),
          progress: t.progress.toFixed(3),
          isActive: t.isActive,
          isPinned: !!t.pin,
        })),
      );
    }
    console.groupEnd();

    if (typeof window !== "undefined") {
      (window as typeof window & { __st: UseScrollTriggerDebugReturn }).__st = {
        refresh,
        killAll,
        logAll,
        count,
      };
    }

    return () => {
      if (markers) ScrollTrigger.defaults({ markers: false });
    };
  }, [enabled, markers]); // eslint-disable-line react-hooks/exhaustive-deps

  return { refresh, killAll, logAll, count };
}
console.log("hello world");
