"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import foundersLayers from "@/data/foundersLayers.json";
import { SITE_COPY } from "@/content/site";
import { TextReveal } from "@/components/ui/TextReveal";
import { lerp, LERP } from "@/lib/motion";
import {
  useIsDesktop,
  useIsTouchDevice,
  usePrefersReducedMotion,
} from "@/lib/useMedia";

type LayerKey =
  | "slabs"
  | "bench"
  | "harsh"
  | "pooja"
  | "clapper"
  | "star"
  | "badges"
  | "stickies"
  | "swatches"
  | "notes";

interface LayerMotion {
  travel: number;
  tiltFactor?: number;
  z: number;
}

const MOTION_MAP: Record<LayerKey, LayerMotion> = {
  slabs: { travel: 6, z: 1 },
  bench: { travel: 9, z: 2 },
  harsh: { travel: 15, z: 3 },
  pooja: { travel: 17, z: 4 },
  clapper: { travel: 28, z: 6, tiltFactor: -4 },
  swatches: { travel: 30, z: 7, tiltFactor: 5 },
  badges: { travel: 34, z: 8, tiltFactor: -3 },
  stickies: { travel: 36, z: 9, tiltFactor: 4 },
  star: { travel: 40, z: 10 },
  notes: { travel: 42, z: 11 },
};

const CUTOUTS = foundersLayers.layers;

export function FoundersSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const parallaxRefs = useRef<Map<LayerKey, HTMLDivElement>>(new Map());
  const [focused, setFocused] = useState<LayerKey | null>(null);

  const isDesktop = useIsDesktop();
  const isTouch = useIsTouchDevice();
  const reduced = usePrefersReducedMotion();
  const interactive = isDesktop && !isTouch && !reduced;

  useEffect(() => {
    if (!interactive) return;

    const layerMap = parallaxRefs.current;
    let targetNx = 0;
    let targetNy = 0;
    let curNx = 0;
    let curNy = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = stageRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / (r.width * 0.65) || 0;
      const ny = (e.clientY - (r.top + r.height / 2)) / (r.height * 0.75) || 0;
      targetNx = Math.max(-1, Math.min(1, nx));
      targetNy = Math.max(-1, Math.min(1, ny));
    };

    const onLeave = () => {
      targetNx = 0;
      targetNy = 0;
    };

    const tick = () => {
      curNx = lerp(curNx, targetNx, LERP.heroTilt);
      curNy = lerp(curNy, targetNy, LERP.heroTilt);

      if (tiltRef.current) {
        const resting = Math.abs(curNx) < 0.002 && Math.abs(curNy) < 0.002;
        tiltRef.current.style.transform = resting
          ? "none"
          : `perspective(1200px) rotateX(${(-curNy * 5).toFixed(
              3
            )}deg) rotateY(${(curNx * 5).toFixed(3)}deg)`;
      }

      (Object.keys(MOTION_MAP) as LayerKey[]).forEach((key) => {
        const node = layerMap.get(key);
        if (!node) return;
        const spec = MOTION_MAP[key];
        const tx = curNx * spec.travel;
        const ty = curNy * spec.travel;
        const rot = spec.tiltFactor ? curNx * spec.tiltFactor : 0;
        node.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, 0) rotate(${rot.toFixed(2)}deg)`;
      });

      rafId = requestAnimationFrame(tick);
    };

    const sectionEl = stageRef.current?.closest("section") ?? window;
    sectionEl.addEventListener("pointermove", onMove as EventListener, {
      passive: true,
    });
    sectionEl.addEventListener("pointerleave", onLeave as EventListener);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      sectionEl.removeEventListener("pointermove", onMove as EventListener);
      sectionEl.removeEventListener("pointerleave", onLeave as EventListener);
    };
  }, [interactive]);

  const enterFocus = (key: LayerKey) => {
    if (!interactive) return;
    setFocused(key);
    window.dispatchEvent(
      new CustomEvent("hvd:cursor", { detail: { active: true, label: "VIEW" } })
    );
  };

  const leaveFocus = () => {
    setFocused(null);
    window.dispatchEvent(
      new CustomEvent("hvd:cursor", { detail: { active: false } })
    );
  };

  const harsh = CUTOUTS.harsh;
  const pooja = CUTOUTS.pooja;

  return (
    <section
      id="founders"
      data-header-theme="cream"
      aria-labelledby="founders-heading"
      className="relative overflow-hidden scroll-mt-[72px] bg-cream pt-[92px] pb-14 text-charcoal lg:pt-[96px] lg:pb-16"
    >
      <div className="hvd-container flex flex-col">
        <p className="hvd-mono-label text-charcoal/75">
          {SITE_COPY.founders.eyebrow}
        </p>
        <TextReveal
          as="h2"
          className="hvd-display-section mt-2 text-charcoal"
        >
          {SITE_COPY.founders.heading}
        </TextReveal>

        {/* Zero duplicate heading, zero duplicate props, zero blur — 10 crisp parallax layers */}
        <div
          ref={stageRef}
          onPointerLeave={leaveFocus}
          className="relative mx-auto mt-10 w-full max-w-[940px] md:mt-12"
        >
          {/* Subtle corner viewfinder crop ticks around the interactive frame */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -left-2 hidden h-6 w-6 border-t-2 border-l-2 border-charcoal/30 md:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -right-2 hidden h-6 w-6 border-t-2 border-r-2 border-charcoal/30 md:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -left-2 hidden h-6 w-6 border-b-2 border-l-2 border-charcoal/30 md:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -bottom-2 hidden h-6 w-6 border-r-2 border-b-2 border-charcoal/30 md:block"
          />

          <div
            ref={tiltRef}
            className="relative w-full will-change-transform"
            style={{ aspectRatio: "682 / 530" }}
          >
            {/* Shift inner coordinate box cleanly with balanced headroom */}
            <div className="relative h-full w-full">
              {/* Layer 1: Torn orange & violet paper backing slabs */}
              <div
                style={{ zIndex: MOTION_MAP.slabs.z }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) parallaxRefs.current.set("slabs", node);
                    else parallaxRefs.current.delete("slabs");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <svg
                    viewBox="0 0 682 611"
                    aria-hidden="true"
                    className="h-full w-full overflow-visible"
                  >
                    {/* Torn burnt tangerine paper slab */}
                    <path
                      d="M58 238 L86 226 L138 214 L208 206 L282 214 L322 238 L328 294 L318 368 L302 444 L224 454 L144 442 L74 452 L58 434 L68 372 L54 304 Z"
                      fill="#D85A24"
                    />
                    {/* Torn violet paper slab */}
                    <path
                      d="M342 212 L416 198 L516 192 L592 212 L620 274 L610 344 L622 406 L598 438 L508 434 L412 442 L346 420 L330 350 L342 282 Z"
                      fill="#6844B8"
                    />
                    {/* Curved dashed idea path behind heads */}
                    <path
                      d="M225 96 C300 44, 392 44, 466 102"
                      stroke="#1A1A1A"
                      strokeWidth="2.5"
                      strokeDasharray="7 8"
                      fill="none"
                      opacity="0.45"
                    />
                    {/* Ground contact shadow under crate */}
                    <ellipse
                      cx="326"
                      cy="576"
                      rx="272"
                      ry="17"
                      fill="#1A1A1A"
                      opacity="0.16"
                    />
                  </svg>
                </div>
              </div>

              {/* Layer 2: Detailed shaded wooden studio crate bench */}
              <div
                style={{ zIndex: MOTION_MAP.bench.z }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) parallaxRefs.current.set("bench", node);
                    else parallaxRefs.current.delete("bench");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <svg
                    viewBox="0 0 682 611"
                    aria-hidden="true"
                    className="h-full w-full"
                  >
                    <defs>
                      <linearGradient id="hvd-wood" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C98D52" />
                        <stop offset="50%" stopColor="#AF723B" />
                        <stop offset="100%" stopColor="#8F592B" />
                      </linearGradient>
                    </defs>
                    {/* Top lip bevel */}
                    <rect
                      x="84"
                      y="462"
                      width="454"
                      height="16"
                      rx="3"
                      fill="#D69C63"
                      stroke="#4E2F15"
                      strokeWidth="2.5"
                    />
                    {/* Main crate slats */}
                    <rect
                      x="88"
                      y="478"
                      width="446"
                      height="92"
                      rx="3"
                      fill="url(#hvd-wood)"
                      stroke="#4E2F15"
                      strokeWidth="2.5"
                    />
                    <line x1="88" y1="509" x2="534" y2="509" stroke="#5C381A" strokeWidth="2" />
                    <line x1="88" y1="540" x2="534" y2="540" stroke="#5C381A" strokeWidth="2" />
                    {/* Side vertical braces & corner bolts */}
                    <rect x="114" y="478" width="16" height="92" fill="#9B6230" opacity="0.55" />
                    <rect x="492" y="478" width="16" height="92" fill="#9B6230" opacity="0.55" />
                    {[122, 500].map((cx) =>
                      [493, 525, 555].map((cy) => (
                        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.8" fill="#4E2F15" />
                      ))
                    )}
                  </svg>
                </div>
              </div>

              {/* Layer 3: Harshvardhan Dubey (SINGLE solid real cutout — zero duplicates, zero blur) */}
              <div
                style={{ zIndex: MOTION_MAP.harsh.z }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) parallaxRefs.current.set("harsh", node);
                    else parallaxRefs.current.delete("harsh");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <div
                    onPointerEnter={() => enterFocus("harsh")}
                    onPointerLeave={leaveFocus}
                    data-cursor="VIEW"
                    style={{
                      left: `${harsh.leftPct}%`,
                      top: `${harsh.topPct}%`,
                      width: `${harsh.widthPct}%`,
                      height: `${harsh.heightPct}%`,
                      transform:
                        interactive && focused === "harsh"
                          ? "scale(1.035)"
                          : "scale(1)",
                      transition: "transform 280ms cubic-bezier(0.16,1,0.3,1)",
                    }}
                    className="pointer-events-auto absolute"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={harsh.file}
                      alt="Harshvardhan Dubey, Founder, holding a camera and laptop"
                      draggable={false}
                      className="h-full w-full select-none object-contain drop-shadow-[0_14px_22px_rgba(26,26,26,0.2)]"
                    />
                  </div>
                </div>
              </div>

              {/* Layer 4: Pooja Prajapati (SINGLE solid real cutout — zero duplicates, zero blur) */}
              <div
                style={{ zIndex: MOTION_MAP.pooja.z }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) parallaxRefs.current.set("pooja", node);
                    else parallaxRefs.current.delete("pooja");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <div
                    onPointerEnter={() => enterFocus("pooja")}
                    onPointerLeave={leaveFocus}
                    data-cursor="VIEW"
                    style={{
                      left: `${pooja.leftPct}%`,
                      top: `${pooja.topPct}%`,
                      width: `${pooja.widthPct}%`,
                      height: `${pooja.heightPct}%`,
                      transform:
                        interactive && focused === "pooja"
                          ? "scale(1.035)"
                          : "scale(1)",
                      transition: "transform 280ms cubic-bezier(0.16,1,0.3,1)",
                    }}
                    className="pointer-events-auto absolute"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pooja.file}
                      alt="Pooja Prajapati, Co-Founder, holding a pencil and moodboard"
                      draggable={false}
                      className="h-full w-full select-none object-contain drop-shadow-[0_14px_22px_rgba(26,26,26,0.2)]"
                    />
                  </div>
                </div>
              </div>

              {/* Layer 5: Crisp HD studio clapperboard between them (from /hero/hero-clapper.png) */}
              <div
                style={{ zIndex: MOTION_MAP.clapper.z }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) parallaxRefs.current.set("clapper", node);
                    else parallaxRefs.current.delete("clapper");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <div
                    onPointerEnter={() => enterFocus("clapper")}
                    onPointerLeave={leaveFocus}
                    data-cursor="VIEW"
                    style={{
                      left: "37%",
                      top: "74%",
                      width: "17%",
                      aspectRatio: "620 / 699",
                      transform:
                        interactive && focused === "clapper"
                          ? "scale(1.08) rotate(-5deg)"
                          : "rotate(-4deg)",
                      transition: "transform 260ms cubic-bezier(0.16,1,0.3,1)",
                    }}
                    className="pointer-events-auto absolute"
                  >
                    <Image
                      src="/hero/hero-clapper.png"
                      alt="Film clapperboard"
                      fill
                      sizes="180px"
                      className="object-contain drop-shadow-[0_12px_20px_rgba(26,26,26,0.28)]"
                    />
                  </div>
                </div>
              </div>

              {/* Layer 6: Floating brand color-swatch fan card (right side) */}
              <div
                style={{ zIndex: MOTION_MAP.swatches.z }}
                className="pointer-events-none absolute inset-0 hidden sm:block"
              >
                <div
                  ref={(node) => {
                    if (node) parallaxRefs.current.set("swatches", node);
                    else parallaxRefs.current.delete("swatches");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <div
                    onPointerEnter={() => enterFocus("swatches")}
                    onPointerLeave={leaveFocus}
                    style={{
                      transform:
                        interactive && focused === "swatches"
                          ? "scale(1.08) rotate(6deg)"
                          : "rotate(9deg)",
                      transition: "transform 260ms cubic-bezier(0.16,1,0.3,1)",
                    }}
                    className="pointer-events-auto absolute top-[68%] right-[2%] rounded-xl border-2 border-charcoal bg-cream p-2 shadow-[6px_6px_0_0_rgba(26,26,26,0.18)]"
                  >
                    <div className="flex gap-1.5">
                      <span className="h-6 w-5 rounded bg-orange" />
                      <span className="h-6 w-5 rounded bg-violet" />
                      <span className="h-6 w-5 rounded bg-teal" />
                      <span className="h-6 w-5 rounded bg-cobalt" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Layer 7: Crisp studio badges (24 FPS + REEL pill) */}
              <div
                style={{ zIndex: MOTION_MAP.badges.z }}
                className="pointer-events-none absolute inset-0 hidden sm:block"
              >
                <div
                  ref={(node) => {
                    if (node) parallaxRefs.current.set("badges", node);
                    else parallaxRefs.current.delete("badges");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  {/* 24 FPS film badge upper-left */}
                  <div className="absolute top-[10%] left-[40%] -rotate-6 rounded-full border-2 border-charcoal bg-cobalt px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-cream uppercase shadow-[4px_4px_0_0_rgba(26,26,26,0.18)]">
                    24 FPS · REC
                  </div>
                  {/* Play reel pill lower-left */}
                  <div className="absolute bottom-[20%] left-[1%] rotate-3 rounded-full border-2 border-charcoal bg-teal px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-cream uppercase shadow-[4px_4px_0_0_rgba(26,26,26,0.18)]">
                    ▶ REEL
                  </div>
                </div>
              </div>

              {/* Layer 8: 5 Floating tactile sticky notes (IDEA, SCRIPT, SHOOT, EDIT, SHIP) */}
              <div
                style={{ zIndex: MOTION_MAP.stickies.z }}
                className="pointer-events-none absolute inset-0 hidden md:block"
              >
                <div
                  ref={(node) => {
                    if (node) parallaxRefs.current.set("stickies", node);
                    else parallaxRefs.current.delete("stickies");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  {[
                    { label: "IDEA", bg: "#F7C948", text: "#1A1A1A", pos: "bottom-[8%] left-[11%] -rotate-6" },
                    { label: "SCRIPT", bg: "#FF7BA9", text: "#1A1A1A", pos: "bottom-[4%] left-[48%] rotate-6" },
                    { label: "SHOOT", bg: "#6844B8", text: "#FFF3E2", pos: "bottom-[7%] left-[57%] -rotate-3" },
                    { label: "EDIT", bg: "#167D68", text: "#FFF3E2", pos: "top-[40%] left-[3%] rotate-6" },
                    { label: "SHIP", bg: "#D85A24", text: "#000000", pos: "top-[36%] right-[4%] -rotate-6" },
                  ].map((note) => (
                    <span
                      key={note.label}
                      style={{ backgroundColor: note.bg, color: note.text }}
                      className={`absolute ${note.pos} border-2 border-charcoal px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.08em] uppercase shadow-[3px_3px_0_0_rgba(26,26,26,0.2)]`}
                    >
                      {note.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Layer 9: Rotating orange starburst top-right */}
              <div
                style={{ zIndex: MOTION_MAP.star.z }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) parallaxRefs.current.set("star", node);
                    else parallaxRefs.current.delete("star");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <svg
                    viewBox="0 0 120 120"
                    aria-hidden="true"
                    className="hvd-star-spin absolute top-[6%] right-[24%] h-[11%] w-[11%]"
                  >
                    <path
                      d="M60 4 L71 42 L110 28 L82 58 L116 80 L76 80 L84 116 L58 88 L28 112 L42 74 L6 64 L44 50 L26 16 L56 42 Z"
                      fill="#D85A24"
                      stroke="#1A1A1A"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="9"
                      fill="#FFF3E2"
                      stroke="#1A1A1A"
                      strokeWidth="3"
                    />
                  </svg>
                </div>
              </div>

              {/* Layer 10: Handwritten Caveat callouts & crisp arrows */}
              <div
                style={{ zIndex: MOTION_MAP.notes.z }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) parallaxRefs.current.set("notes", node);
                    else parallaxRefs.current.delete("notes");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  {/* Harshvardhan callout (desktop/tablet; large display row below on all screens) */}
                  <div className="absolute top-[7%] left-[-2%] hidden sm:block lg:left-[-4%]">
                    <p
                      style={{ fontFamily: "var(--font-caveat), Caveat, cursive" }}
                      className="-rotate-6 text-4xl leading-[0.88] font-bold text-charcoal md:text-5xl lg:text-[3.5rem]"
                    >
                      Harshvardhan
                      <br />
                      Dubey
                    </p>
                    <span className="mt-2 inline-block -rotate-6 rounded-full bg-orange px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-black uppercase sm:text-xs">
                      Founder
                    </span>
                  </div>

                  {/* Pooja callout (desktop/tablet; large display row below on all screens) */}
                  <div className="absolute top-[5%] right-[-2%] hidden text-right sm:block lg:right-[-4%]">
                    <p
                      style={{ fontFamily: "var(--font-caveat), Caveat, cursive" }}
                      className="rotate-6 text-4xl leading-[0.88] font-bold text-charcoal md:text-5xl lg:text-[3.5rem]"
                    >
                      Pooja
                      <br />
                      Prajapati
                    </p>
                    <span className="mt-2 inline-block rotate-6 rounded-full bg-orange px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-black uppercase sm:text-xs">
                      Co-Founder
                    </span>
                  </div>

                  {/* Left handwritten quote */}
                  <div className="absolute top-[56%] left-[0%] hidden sm:block">
                    <p
                      style={{ fontFamily: "var(--font-caveat), Caveat, cursive" }}
                      className="-rotate-6 text-2xl leading-none font-bold text-charcoal"
                    >
                      Too many
                      <br />
                      ideas.
                    </p>
                    <span className="mt-1 block h-[4px] w-14 -rotate-6 rounded-full bg-orange" />
                  </div>

                  {/* Right handwritten quote */}
                  <div className="absolute top-[50%] right-[0%] hidden text-right sm:block">
                    <p
                      style={{ fontFamily: "var(--font-caveat), Caveat, cursive" }}
                      className="rotate-3 text-2xl leading-none font-bold text-charcoal"
                    >
                      Never
                      <br />
                      boring.
                    </p>
                    <span className="mt-1 ml-auto block h-[4px] w-12 rotate-3 rounded-full bg-orange" />
                  </div>

                  {/* Bottom-right circled sticker */}
                  <div className="absolute right-[1%] bottom-[2%] hidden -rotate-6 rounded-full border-2 border-orange bg-cream px-4 py-2 text-center shadow-[4px_4px_0_0_rgba(26,26,26,0.12)] md:block">
                    <p
                      style={{ fontFamily: "var(--font-caveat), Caveat, cursive" }}
                      className="text-xl leading-[0.95] font-bold text-charcoal"
                    >
                      Professionally
                      <br />
                      unserious.
                    </p>
                  </div>

                  {/* Hand-drawn arrows & orange sparkles */}
                  <svg
                    viewBox="0 0 682 611"
                    aria-hidden="true"
                    className="hidden h-full w-full sm:block"
                    fill="none"
                  >
                    <path
                      d="M84 196 C94 214, 110 224, 126 222"
                      stroke="#1A1A1A"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M118 214 L128 222 L119 230"
                      stroke="#1A1A1A"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M604 180 C596 200, 582 212, 566 214"
                      stroke="#1A1A1A"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M576 206 L564 214 L575 223"
                      stroke="#1A1A1A"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Orange sparkle lines beside Harshvardhan's hat */}
                    <path
                      d="M294 114 L306 102 M302 126 L318 122 M302 138 L314 146"
                      stroke="#D85A24"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile-only compact captions (floating Caveat callouts stay desktop/tablet) */}
          <div className="mt-4 flex items-center justify-between gap-3 sm:hidden">
            <div>
              <p className="font-display text-xl leading-none text-charcoal uppercase">
                Harshvardhan Dubey
              </p>
              <span className="mt-1 inline-block rounded-full bg-orange px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-black uppercase">
                Founder
              </span>
            </div>
            <div className="text-right">
              <p className="font-display text-xl leading-none text-charcoal uppercase">
                Pooja Prajapati
              </p>
              <span className="mt-1 inline-block rounded-full bg-violet px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-cream uppercase">
                Co-Founder
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
