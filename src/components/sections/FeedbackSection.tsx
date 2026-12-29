"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_COPY } from "@/content/site";
import { TextReveal } from "@/components/ui/TextReveal";
import { EASE_MAIN_GSAP, prefersReducedMotion, TIMING } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

// Hidden completely until real approved client quotes exist (Design Fix Brief Section 7)
export function FeedbackSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const items = SITE_COPY.feedback.items;

  useEffect(() => {
    if (items.length === 0) return;
    const el = listRef.current;
    if (!el) return;
    const bubbles = el.querySelectorAll<HTMLElement>("[data-bubble]");
    if (bubbles.length === 0 || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bubbles,
        { opacity: 0, y: 20, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: TIMING.feedbackStaggerMs / 1000,
          ease: EASE_MAIN_GSAP,
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [items.length]);

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="feedback"
      data-header-theme="violet"
      aria-labelledby="feedback-heading"
      className="hvd-section on-dark bg-violet text-cream"
    >
      <div className="hvd-container">
        <p className="hvd-mono-label text-cream/85">
          {SITE_COPY.feedback.eyebrow}
        </p>
        <TextReveal as="h2" className="hvd-display-section mt-3 text-cream">
          {SITE_COPY.feedback.heading}
        </TextReveal>

        <div
          ref={listRef}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {items.map((item) => (
            <article
              key={item.id}
              data-bubble
              className="flex flex-col justify-between rounded-2xl bg-cream p-6 text-charcoal"
            >
              <p className="text-base leading-relaxed font-medium md:text-lg">
                &ldquo;{item.quote}&rdquo;
              </p>
              <p className="mt-6 font-mono text-xs font-medium tracking-[0.06em] text-charcoal/75 uppercase">
                {item.author}
                {item.company ? ` — ${item.company}` : ""}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
