"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_COPY } from "@/content/site";
import {
  AboutCollageStage,
  type AboutCardData,
} from "@/components/sections/about/AboutCollageStage";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  wordRevealProgress?: number | null;
  nestedInHero?: boolean;
  isActive?: boolean;
}

export function AboutSection({
  wordRevealProgress = null,
  nestedInHero = false,
  isActive = true,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsWrapRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const wordsEl = wordsWrapRef.current;
    const sectionEl = sectionRef.current;
    if (!wordsEl || !sectionEl) return;

    const wordNodes = wordsEl.querySelectorAll<HTMLSpanElement>("[data-word]");
    if (prefersReducedMotion()) {
      wordNodes.forEach((w) => {
        w.style.opacity = "1";
      });
      return;
    }

    if (wordRevealProgress !== null) {
      const total = wordNodes.length;
      wordNodes.forEach((w, idx) => {
        const start = (idx / Math.max(1, total)) * 0.72;
        const local = Math.max(
          0,
          Math.min(1, (wordRevealProgress - start) / 0.28)
        );
        w.style.opacity = (0.45 + 0.55 * local).toFixed(3);
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordNodes,
        { opacity: 0.45 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: wordsEl,
            start: "top 85%",
            end: "bottom 55%",
            scrub: isTouchDevice() ? 0.2 : 0.4,
          },
        }
      );
    }, sectionEl);

    return () => ctx.revert();
  }, [wordRevealProgress]);

  const words = SITE_COPY.about.body.split(" ");
  const cards: [AboutCardData, AboutCardData, AboutCardData] = [
    {
      id: "think",
      src: "/about/human-creativity-poster.webp",
      video: "/about/human-creativity.mp4",
      alt: "Behind the scenes creative direction and camera viewfinder shoot",
      letter: "H",
      fullForm: "Human Creativity",
    },
    {
      id: "shoot",
      src: "/about/visual-production-poster.webp",
      video: "/about/visual-production.mp4",
      alt: "Cinema camera studio smoke shoot and focus monitoring",
      letter: "V",
      fullForm: "Visual Production",
    },
    {
      id: "build",
      src: "/about/digital-innovation-poster.webp",
      video: "/about/digital-innovation.mp4",
      alt: "Team strategy and live digital client call on laptop",
      letter: "D",
      fullForm: "Digital Innovation",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      data-header-theme={nestedInHero ? undefined : "violet"}
      aria-labelledby="about-heading"
      className={`on-dark relative overflow-hidden bg-violet text-cream ${
        nestedInHero
          ? "flex min-h-[100svh] items-center pt-[88px] pb-8"
          : "flex min-h-[calc(100svh-72px)] scroll-mt-[72px] items-center pt-[96px] pb-14 lg:pt-[110px] lg:pb-16"
      }`}
    >
      <div className="hvd-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Columns 1–6: Eyebrow, H2, compact body (max 34ch) */}
        <div className="lg:col-span-6">
          <p className="hvd-mono-label text-cream/85">
            {SITE_COPY.about.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="hvd-display-section mt-4 text-cream"
          >
            {SITE_COPY.about.heading}
          </h2>
          <p className="mt-4 font-sans text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.15] font-semibold tracking-[-0.015em] text-cream/95">
            {SITE_COPY.about.subheading}
          </p>
          <p
            ref={wordsWrapRef}
            className="mt-5 max-w-[34ch] font-sans text-[clamp(1.125rem,1.45vw,1.35rem)] leading-[1.45] font-normal text-cream"
          >
            {words.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                data-word
                className="mr-[0.26em] inline-block opacity-100 will-change-[opacity]"
              >
                {word}
              </span>
            ))}
          </p>

          {/* 3D thinking sticker filling the lower-left gap boldly */}
          <div className="mt-4 flex justify-center lg:mt-2 lg:justify-start">
            <div className="relative aspect-[487/760] h-[235px] sm:h-[265px] lg:h-[clamp(220px,36vh,330px)]">
              <Image
                src="/3d/about-3d.webp"
                alt="Harshvardhan thinking about why HVD exists"
                fill
                sizes="(max-width: 1024px) 180px, 240px"
                className="object-contain object-bottom drop-shadow-[0_16px_26px_rgba(26,26,26,0.36)]"
              />
            </div>
          </div>
        </div>

        {/* Columns 7–12: 9-layer interactive 2.5D collage stage */}
        <div className="lg:col-span-6">
          <AboutCollageStage
            cards={cards}
            active={!nestedInHero || isActive}
          />
        </div>
      </div>
    </section>
  );
}
