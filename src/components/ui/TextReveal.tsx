"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  EASE_MAIN_GSAP,
  isTouchDevice,
  prefersReducedMotion,
  TIMING,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface TextRevealProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  immediate?: boolean; // For hero headline if needed (never block visibility)
}

export function TextReveal({
  children,
  as: Tag = "h2",
  className = "",
  immediate = false,
}: TextRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = prefersReducedMotion();
    const touch = isTouchDevice();

    // Touch and reduced motion: 200 ms fade once at 80% viewport
    if (reduced || touch) {
      if (immediate) return;
      const tween = gsap.fromTo(
        el,
        { opacity: 0 },
        {
          opacity: 1,
          duration: TIMING.reducedFadeMs / 1000,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        }
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }

    let split: SplitText | null = null;
    let ctx: gsap.Context | null = null;

    // Wait for fonts so SplitText line breaks match final layout accurately
    let cancelled = false;
    const setup = () => {
      if (cancelled || !ref.current) return;
      ctx = gsap.context(() => {
        split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "hvd-split-line",
        });

        const animProps: gsap.TweenVars = {
          yPercent: 0,
          opacity: 1,
          duration: TIMING.revealMs / 1000,
          stagger: TIMING.revealStaggerMs / 1000,
          ease: EASE_MAIN_GSAP,
          clearProps: "transform",
        };

        if (!immediate) {
          animProps.scrollTrigger = {
            trigger: el,
            start: "top 80%",
            once: true,
          };
        }

        gsap.fromTo(
          split.lines,
          { yPercent: 100, opacity: 1 },
          animProps
        );
      }, el);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(setup);
    } else {
      setup();
    }

    return () => {
      cancelled = true;
      ctx?.revert();
      split?.revert();
    };
  }, [children, immediate]);

  return (
    <Tag ref={ref as React.RefObject<never>} className={className}>
      {children}
    </Tag>
  );
}
