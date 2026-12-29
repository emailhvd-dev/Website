"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STAGES } from "./process/processData";
import { usePrefersReducedMotion } from "@/lib/useMedia";

gsap.registerPlugin(ScrollTrigger);

const REST_ROTATIONS = ["-1.4deg", "1.1deg", "-0.9deg", "1.2deg", "-1.1deg"];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();

  // Gentle one-shot entrance stagger (zero pinning, zero trapped scroll)
  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const section = sectionRef.current;

    const ctx = gsap.context(() => {
      const targets = cardsRef.current.filter(
        (el): el is HTMLElement => el !== null
      );
      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  const progressPct =
    focusedIdx === null ? 100 : ((focusedIdx + 1) / PROCESS_STAGES.length) * 100;

  return (
    <section
      ref={sectionRef}
      id="process"
      data-header-theme="cobalt"
      aria-labelledby="process-heading"
      className="hvd-poster-grain relative flex min-h-[100svh] items-center scroll-mt-[72px] bg-cobalt pt-[88px] pb-12 text-cream lg:pt-[76px] lg:pb-6"
    >
      <div className="hvd-container flex flex-col gap-4 lg:gap-4">
        {/* Compact single-band editorial header + 3D Method whiteboard sticker */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <p className="hvd-mono-label text-cream/80">Process</p>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-cream px-4 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-charcoal shadow-[4px_4px_0_0_#1A1A1A] uppercase tabular-nums">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-orange" />
                <span>01 → 05 · Start to launch</span>
              </span>
            </div>
            <h2
              id="process-heading"
              className="hvd-display-section text-cream"
            >
              There’s a method to our chaos.
            </h2>
          </div>

          <div className="relative mx-auto -mb-2 aspect-[667/760] h-[215px] shrink-0 sm:h-[245px] lg:mx-0 lg:-mb-4 lg:h-[clamp(215px,31vh,285px)]">
            <Image
              src="/3d/process-3d.webp"
              alt="Harshvardhan presenting the HVD method whiteboard"
              fill
              sizes="(max-width: 1024px) 220px, 260px"
              className="object-contain object-bottom drop-shadow-[0_16px_24px_rgba(26,26,26,0.36)]"
            />
          </div>
        </div>

        {/* All 5 stages visible at once: connected vertical rail on mobile, storyboard row on desktop */}
        <ol
          onMouseLeave={() => setFocusedIdx(null)}
          className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-4 xl:gap-5"
        >
          {/* Vertical dashed orange flow line connecting cards 01 -> 05 on phone */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-[55px] z-0 border-l-2 border-dashed border-orange sm:hidden"
          />
          {PROCESS_STAGES.map((stage, idx) => {
            const isFocused = focusedIdx === idx;
            const isDimmed = focusedIdx !== null && !isFocused;
            const rot = REST_ROTATIONS[idx % REST_ROTATIONS.length];

            return (
              <li
                key={stage.id}
                ref={(node) => {
                  cardsRef.current[idx] = node;
                }}
                tabIndex={0}
                onMouseEnter={() => setFocusedIdx(idx)}
                onFocus={() => setFocusedIdx(idx)}
                onBlur={(e) => {
                  if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                    setFocusedIdx(null);
                  }
                }}
                style={{
                  transform:
                    isFocused
                      ? "translate3d(0, -10px, 0) scale(1.03) rotate(0deg)"
                      : `rotate(${reduced ? "0deg" : rot})`,
                }}
                className={`group relative flex flex-row rounded-[18px] border-2 border-charcoal bg-cream text-charcoal outline-none transition-[transform,opacity,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:flex-col ${
                  isFocused
                    ? "z-20 shadow-[10px_10px_0_0_#1A1A1A]"
                    : "z-10 shadow-[6px_6px_0_0_#1A1A1A]"
                } ${isDimmed ? "lg:opacity-65" : "opacity-100"}`}
              >
                {/* Connector arrow pill linking each card to the next on desktop */}
                {idx < PROCESS_STAGES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-[32%] -right-[17px] z-30 hidden h-6 w-6 items-center justify-center rounded-full border-2 border-charcoal bg-orange font-mono text-[11px] font-bold text-black shadow-[2px_2px_0_0_#1A1A1A] transition-opacity duration-200 lg:flex xl:-right-[19px] ${
                      isFocused || focusedIdx === idx + 1 ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    →
                  </span>
                )}

                {/* Thumbnail photo (side compact thumb on mobile, crisp 4:3 frame on tablet/desktop) */}
                <div className="relative w-[112px] shrink-0 overflow-hidden rounded-l-[16px] border-r-2 border-charcoal bg-[#efe6d4] sm:aspect-[4/3] sm:w-full sm:rounded-l-none sm:rounded-t-[16px] sm:border-r-0 sm:border-b-2">
                  <Image
                    src={stage.image}
                    alt={stage.imageAlt}
                    fill
                    sizes="(max-width: 640px) 112px, (max-width: 1024px) 32vw, 20vw"
                    className={`object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isFocused ? "scale-[1.08]" : "scale-100"
                    }`}
                  />
                  {/* Number badge anchored inside photo corner */}
                  <span
                    className={`absolute top-2 left-2 inline-flex items-center rounded-full border border-charcoal px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.06em] shadow-[2px_2px_0_0_#1A1A1A] tabular-nums ${stage.badgeClass}`}
                  >
                    {stage.num}
                  </span>
                </div>

                {/* Copy body */}
                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
                  <div>
                    <h3
                      className={`font-display text-2xl leading-[0.95] tracking-[-0.01em] uppercase sm:text-[1.65rem] xl:text-[1.85rem] ${stage.titleColorClass}`}
                    >
                      {stage.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: stage.underlineHex }}
                      className={`mt-1.5 block h-[3px] rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isFocused ? "w-14" : "w-8"
                      }`}
                    />
                    <p className="mt-2.5 text-[13.5px] leading-snug font-medium text-charcoal/85 sm:text-sm">
                      {stage.line}
                    </p>
                  </div>

                  <p className="mt-3 hidden font-mono text-[10px] font-semibold tracking-[0.08em] text-charcoal/50 uppercase tabular-nums sm:block">
                    {stage.timecode} · Step {stage.num}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Bottom minimal flow bar linking all 5 stages visually on desktop */}
        <div
          aria-hidden="true"
          className="hidden flex-col gap-2 pt-1 lg:flex"
        >
          <div className="relative h-2 w-full overflow-hidden rounded-full border border-charcoal bg-charcoal/35">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-orange transition-[width] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] font-semibold tracking-[0.08em] text-cream/75 uppercase">
            {PROCESS_STAGES.map((stage, idx) => (
              <span
                key={stage.id}
                className={
                  focusedIdx === idx ? "text-cream" : "text-cream/60"
                }
              >
                {stage.num} {stage.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessTimeline;
