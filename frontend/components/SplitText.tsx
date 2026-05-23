'use client';
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: "chars" | "words" | "lines";
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  textAlign?: "left" | "center" | "right";
  onLetterAnimationComplete?: () => void;
}

export default function SplitText({
  text,
  className = "",
  delay = 100,
  duration = 0.6,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "center",
  onLetterAnimationComplete,
}: SplitTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const text_content = el.innerText;
    let elements: HTMLElement[] = [];

    if (splitType === "chars") {
      el.innerHTML = text_content
        .split("")
        .map((char) =>
          char === " "
            ? `<span style="display:inline-block;">&nbsp;</span>`
            : `<span style="display:inline-block;">${char}</span>`
        )
        .join("");
      elements = Array.from(el.querySelectorAll("span"));
    } else if (splitType === "words") {
      el.innerHTML = text_content
        .split(" ")
        .map(
          (word) =>
            `<span style="display:inline-block; margin-right:0.25em;">${word}</span>`
        )
        .join("");
      elements = Array.from(el.querySelectorAll("span"));
    } else if (splitType === "lines") {
      el.innerHTML = text_content
        .split("\n")
        .map(
          (line) =>
            `<span style="display:block;">${line}</span>`
        )
        .join("");
      elements = Array.from(el.querySelectorAll("span"));
    }

    gsap.set(elements, from);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(elements, {
              ...to,
              duration,
              ease,
              stagger: delay / 1000,
              onComplete: onLetterAnimationComplete,
            });
            observer.disconnect();
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [text, delay, duration, ease, splitType, threshold, rootMargin]);

  return (
    <p
      ref={ref}
      className={className}
      style={{ textAlign, lineHeight: 1.2 }}
    >
      {text}
    </p>
  );
}