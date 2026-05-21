"use client";

import {
  useRef,
  useEffect,
  createElement,
  type ElementType,
  type Ref,
} from "react";
import { gsap, SplitText, registerGSAPPlugins } from "@/lib/gsap/config";
import { cn } from "@/lib/utils";
import type { TextRevealProps } from "@/types";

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

    const splitType = type === "scramble" ? "chars" : type;
    const split = new SplitText(el, {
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

    gsap.set(targets, {
      y: type === "lines" ? "110%" : 40,
      opacity: type === "lines" ? 1 : 0,
      ...(type === "chars" ? { rotateY: 25, scale: 0.9 } : {}),
    });

    if (type === "scramble") {
      const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
      let iter = 0;
      const limit = text.length * 3;

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        delay,
        onComplete,
      });

      tl.to(el, {
        duration,
        onUpdate() {
          const progress = Math.floor((iter / limit) * text.length);
          el.textContent = text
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
        split.revert();
      };
    }

    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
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
      split.revert();
    };
  }, [text, type, stagger, delay, duration]); // eslint-disable-line react-hooks/exhaustive-deps

  // ✅ Build props first, then pass to createElement — ref is never accessed here
  const elementProps = {
    className: cn("overflow-hidden", className),
    "aria-label": text,
  };

  const TagComponent = Tag as "p" | "h1" | "h2" | "h3" | "h4" | "span" | "div";

  return (
    <TagComponent
      ref={
        containerRef as React.Ref<
          HTMLParagraphElement &
            HTMLHeadingElement &
            HTMLSpanElement &
            HTMLDivElement
        >
      }
      className={cn("overflow-hidden", className)}
      aria-label={text}
    >
      {text}
    </TagComponent>
  );
}
