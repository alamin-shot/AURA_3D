"use client";

import { useRef, useEffect, createElement, type ElementType } from "react";
import { gsap, SplitText, registerGSAPPlugins } from "@/lib/gsap/config";
import { cn } from "@/lib/utils";
import type { TextRevealProps } from "@/types";

/**
 * TextReveal — splits text and animates each unit (word/char/line)
 * into view when the element enters the viewport via GSAP SplitText.
 *
 * @example
 * <TextReveal text="Sound Beyond Perception" type="chars" stagger={0.04} />
 */
export default function TextReveal({
  text,
  type = "words",
  stagger = 0.06,
  delay = 0,
  duration = 0.85,
  className,
  as: Tag = "p",
  onComplete,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    registerGSAPPlugins();

    let split: InstanceType<typeof SplitText> | null = null;

    // Build the split
    const splitType = type === "scramble" ? "chars" : type;
    split = new SplitText(el, {
      type: splitType,
      linesClass: "split-line",
      wordsClass: "split-word",
      charsClass: "split-char",
    });

    const targets =
      type === "chars"
        ? split.chars
        : type === "lines"
          ? split.lines
          : split.words;

    // Set initial state
    gsap.set(targets, {
      y: type === "lines" ? "110%" : 40,
      opacity: type === "lines" ? 1 : 0,
      ...(type === "chars" ? { rotateY: 25, scale: 0.9 } : {}),
    });

    // Scramble effect using TextPlugin
    if (type === "scramble") {
      const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
      const orig = text;
      let iter = 0;
      const limit = orig.length * 3;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
        delay,
        onComplete,
      });

      tl.to(el, {
        duration,
        onUpdate() {
          const progress = Math.floor((iter / limit) * orig.length);
          el.textContent = orig
            .split("")
            .map((ch, i) => {
              if (ch === " ") return " ";
              if (i < progress) return ch;
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("");
          iter++;
        },
      });

      return () => {
        tl.kill();
        split?.revert();
      };
    }

    // Normal word / char / line reveal
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
      },
      delay,
      onComplete,
    });

    tl.to(targets, {
      y: 0,
      opacity: 1,
      rotateY: 0,
      scale: 1,
      duration,
      stagger,
      ease: "power3.out",
    });

    return () => {
      tl.kill();
      split?.revert();
    };
  }, [text, type, stagger, delay, duration]); // eslint-disable-line react-hooks/exhaustive-deps

  return createElement(
    Tag as ElementType,
    {
      ref: containerRef,
      className: cn("overflow-hidden", className),
      "aria-label": text,
    },
    text,
  );
}
