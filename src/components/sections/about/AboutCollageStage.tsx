"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AboutBackSlabs,
  AboutCraftBadge,
  AboutFlowArc,
  AboutStudioMarker,
  AboutTactileDetails,
} from "@/components/sections/about/AboutStageArt";
import { lerp, LERP } from "@/lib/motion";
import {
  useIsDesktop,
  useIsTouchDevice,
  usePrefersReducedMotion,
} from "@/lib/useMedia";

type AboutLayerKey =
  | "slabs"
  | "arc"
  | "cardThink"
  | "cardShoot"
  | "cardBuild"
  | "centerHvd"
  | "props"
  | "details"
  | "star"
  | "hud";

interface LayerSpec {
  travel: number;
  tiltFactor?: number;
  z: number;
}

// 10-layer depth budget (includes central green HVD card)
const MOTION_MAP: Record<AboutLayerKey, LayerSpec> = {
  slabs: { travel: 5, z: 1 },
  arc: { travel: 8, z: 2 },
  cardThink: { travel: 13, z: 3 },
  cardShoot: { travel: 17, z: 4 },
  cardBuild: { travel: 22, z: 5 },
  props: { travel: 28, z: 6, tiltFactor: -4 },
  details: { travel: 33, z: 7, tiltFactor: 2.5 },
  star: { travel: 38, z: 8 },
  hud: { travel: 42, z: 9 },
  centerHvd: { travel: 30, z: 25, tiltFactor: -3 },
};

export interface AboutCardData {
  id: "think" | "shoot" | "build";
  src: string;
  video?: string;
  alt: string;
  letter: "H" | "V" | "D";
  fullForm: string;
}

function AboutCardMedia({
  card,
  sizes,
  imgClassName,
  reduced,
}: {
  card: AboutCardData;
  sizes: string;
  imgClassName: string;
  reduced: boolean;
}) {
  if (card.video && !reduced) {
    return (
      <video
        src={card.video}
        poster={card.src}
        aria-label={card.alt}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <Image
      src={card.src}
      alt={card.alt}
      fill
      sizes={sizes}
      className={imgClassName}
    />
  );
}

interface AboutCollageStageProps {
  cards: [AboutCardData, AboutCardData, AboutCardData];
  active?: boolean;
}

export function AboutCollageStage({
  cards,
  active = true,
}: AboutCollageStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const parallaxRefs = useRef<Map<AboutLayerKey, HTMLDivElement>>(new Map());
  const [hoveredCard, setHoveredCard] = useState<AboutCardData["id"] | null>(
    null
  );

  const isDesktop = useIsDesktop();
  const isTouch = useIsTouchDevice();
  const reduced = usePrefersReducedMotion();
  const interactive = isDesktop && !isTouch && !reduced;
  const engage = interactive && active;

  useEffect(() => {
    const layerMap = parallaxRefs.current;
    if (!engage) {
      // Reset gently to resting flat state when inactive (e.g. Hero circle still closed)
      if (tiltRef.current) tiltRef.current.style.transform = "none";
      (Object.keys(MOTION_MAP) as AboutLayerKey[]).forEach((key) => {
        const node = layerMap.get(key);
        if (node) node.style.transform = "none";
      });
      return;
    }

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
      const nx = (e.clientX - (r.left + r.width / 2)) / (r.width * 0.7) || 0;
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

      (Object.keys(MOTION_MAP) as AboutLayerKey[]).forEach((key) => {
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
  }, [engage]);

  const enterCard = (id: AboutCardData["id"]) => {
    if (!engage) return;
    setHoveredCard(id);
    window.dispatchEvent(
      new CustomEvent("hvd:cursor", { detail: { active: true, label: "VIEW" } })
    );
  };

  const leaveCard = () => {
    setHoveredCard(null);
    window.dispatchEvent(
      new CustomEvent("hvd:cursor", { detail: { active: false } })
    );
  };

  const [thinkCard, shootCard, buildCard] = cards;

  // Touch / narrow / reduced motion: tactile neo-brutalist polaroid stack with corner HVD stamp
  if (!interactive) {
    const mobileTilts = ["-rotate-[1.2deg]", "rotate-[1.1deg]", "-rotate-[0.9deg]"];
    return (
      <div className="mx-auto w-full max-w-[520px] pt-2">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
          {cards.map((card, idx) => (
            <figure
              key={card.id}
              className={`relative rounded-[18px] border-2 border-charcoal bg-cream shadow-[6px_6px_0_0_#1A1A1A] ${
                mobileTilts[idx % mobileTilts.length]
              } ${idx === 2 ? "sm:col-span-2 sm:mx-auto sm:w-[72%]" : ""}`}
            >
              {/* Tactile green HVD stamp tucked onto the first card corner */}
              {idx === 0 && (
                <span className="absolute -top-4 right-3 z-20 inline-block rotate-[5deg] rounded-xl border-2 border-charcoal bg-teal px-4 py-1.5 font-display text-2xl leading-none tracking-tight text-cream uppercase shadow-[4px_4px_0_0_#1A1A1A]">
                  HVD
                </span>
              )}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[16px] border-b-2 border-charcoal sm:aspect-[4/3]">
                <AboutCardMedia
                  card={card}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                  imgClassName={`object-cover ${idx === 2 ? "object-center" : "object-top"}`}
                  reduced={reduced}
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 rounded-b-[16px] bg-cream px-3.5 py-2.5 text-charcoal">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-xl leading-none text-orange">
                    {card.letter} —
                  </span>
                  <span
                    style={{ fontFamily: "var(--font-caveat), Caveat, cursive" }}
                    className="text-xl leading-none font-bold"
                  >
                    {card.fullForm}
                  </span>
                </div>
                <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-charcoal/55 tabular-nums">
                  0{idx + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  }

  // Desktop 9-layer interactive 2.5D stage (zero hover blur, fits 1536×730 and 1366×650)
  return (
    <div
      ref={stageRef}
      onPointerLeave={leaveCard}
      className="relative mx-auto w-[min(100%,calc((100svh-160px)*1.23))] max-w-[640px] lg:ml-auto lg:mr-0"
    >
      <div
        ref={tiltRef}
        className="relative w-full will-change-transform"
        style={{ aspectRatio: "640 / 520" }}
      >
        {/* Layer 1: Torn paper backing slabs (cobalt, burnt tangerine, cream) + dot grid */}
        <div
          style={{ zIndex: MOTION_MAP.slabs.z }}
          className="pointer-events-none absolute inset-0"
        >
          <div
            ref={(node) => {
              if (node) parallaxRefs.current.set("slabs", node);
              else parallaxRefs.current.delete("slabs");
            }}
            className="h-full w-full will-change-transform"
          >
            <AboutBackSlabs />
          </div>
        </div>

        {/* Layer 2: Dashed workflow arc */}
        <div
          style={{ zIndex: MOTION_MAP.arc.z }}
          className="pointer-events-none absolute inset-0"
        >
          <div
            ref={(node) => {
              if (node) parallaxRefs.current.set("arc", node);
              else parallaxRefs.current.delete("arc");
            }}
            className="h-full w-full will-change-transform"
          >
            <AboutFlowArc />
          </div>
        </div>

        {/* Layer 3: Card 01 — Think */}
        <div
          style={{ zIndex: hoveredCard === "think" ? 20 : MOTION_MAP.cardThink.z }}
          className="pointer-events-none absolute inset-0"
        >
          <div
            ref={(node) => {
              if (node) parallaxRefs.current.set("cardThink", node);
              else parallaxRefs.current.delete("cardThink");
            }}
            className="relative h-full w-full will-change-transform"
          >
            <figure
              onPointerEnter={() => enterCard("think")}
              onPointerLeave={leaveCard}
              data-cursor="VIEW"
              style={{
                transform:
                  hoveredCard === "think"
                    ? "scale(1.045) rotate(0deg)"
                    : "rotate(-3deg)",
                transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className="pointer-events-auto absolute top-[12%] left-[5%] aspect-[4/3] w-[44%] overflow-hidden rounded-lg border-[3px] border-cream bg-cream shadow-[0_18px_34px_-16px_rgba(26,26,26,0.5)]"
            >
              <AboutCardMedia
                card={thinkCard}
                sizes="(max-width: 1440px) 24vw, 310px"
                imgClassName="object-cover object-top"
                reduced={reduced}
              />
            </figure>
          </div>
        </div>

        {/* Layer 4: Card 02 — Shoot */}
        <div
          style={{ zIndex: hoveredCard === "shoot" ? 20 : MOTION_MAP.cardShoot.z }}
          className="pointer-events-none absolute inset-0"
        >
          <div
            ref={(node) => {
              if (node) parallaxRefs.current.set("cardShoot", node);
              else parallaxRefs.current.delete("cardShoot");
            }}
            className="relative h-full w-full will-change-transform"
          >
            <figure
              onPointerEnter={() => enterCard("shoot")}
              onPointerLeave={leaveCard}
              data-cursor="VIEW"
              style={{
                transform:
                  hoveredCard === "shoot"
                    ? "scale(1.045) rotate(0deg)"
                    : "rotate(2.5deg)",
                transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className="pointer-events-auto absolute top-[15%] right-[5%] aspect-[4/3] w-[46%] overflow-hidden rounded-lg border-[3px] border-cream bg-cream shadow-[0_20px_38px_-16px_rgba(26,26,26,0.52)]"
            >
              <AboutCardMedia
                card={shootCard}
                sizes="(max-width: 1440px) 25vw, 320px"
                imgClassName="object-cover object-top"
                reduced={reduced}
              />
            </figure>
          </div>
        </div>

        {/* Layer 5: Card 03 — Build (foreground lower anchor) */}
        <div
          style={{ zIndex: hoveredCard === "build" ? 20 : MOTION_MAP.cardBuild.z }}
          className="pointer-events-none absolute inset-0"
        >
          <div
            ref={(node) => {
              if (node) parallaxRefs.current.set("cardBuild", node);
              else parallaxRefs.current.delete("cardBuild");
            }}
            className="relative h-full w-full will-change-transform"
          >
            <figure
              onPointerEnter={() => enterCard("build")}
              onPointerLeave={leaveCard}
              data-cursor="VIEW"
              style={{
                transform:
                  hoveredCard === "build"
                    ? "scale(1.045) rotate(0deg)"
                    : "rotate(-1.5deg)",
                transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className="pointer-events-auto absolute bottom-[6%] left-[25%] aspect-[4/3] w-[50%] overflow-hidden rounded-lg border-[3px] border-cream bg-cream shadow-[0_24px_42px_-16px_rgba(26,26,26,0.56)]"
            >
              <AboutCardMedia
                card={buildCard}
                sizes="(max-width: 1440px) 26vw, 340px"
                imgClassName="object-cover object-center"
                reduced={reduced}
              />
            </figure>
          </div>
        </div>

        {/* Layer 6: Unique About-only studio props (zero repeat of Hero lens/clapper!) */}
        <div
          style={{ zIndex: MOTION_MAP.props.z }}
          className="pointer-events-none absolute inset-0"
        >
          <div
            ref={(node) => {
              if (node) parallaxRefs.current.set("props", node);
              else parallaxRefs.current.delete("props");
            }}
            className="relative h-full w-full will-change-transform"
          >
            {/* Warm cream ceramic studio coffee mug tucked bottom-left */}
            <div className="absolute bottom-[9%] left-[2%] aspect-square w-[19%] -rotate-6">
              <Image
                src="/hvd/about-prop-mug.png"
                alt=""
                aria-hidden="true"
                fill
                sizes="140px"
                className="object-contain drop-shadow-[0_12px_18px_rgba(26,26,26,0.38)]"
              />
            </div>
            {/* Matte burnt tangerine chisel studio marker tucked lower-right */}
            <div className="absolute right-[1%] bottom-[6%] aspect-square w-[21%] rotate-8">
              <AboutStudioMarker />
            </div>
          </div>
        </div>

        {/* Layer 7: Masking tape corners, curved arrows & swatch chip */}
        <div
          style={{ zIndex: MOTION_MAP.details.z }}
          className="pointer-events-none absolute inset-0"
        >
          <div
            ref={(node) => {
              if (node) parallaxRefs.current.set("details", node);
              else parallaxRefs.current.delete("details");
            }}
            className="relative h-full w-full will-change-transform"
          >
            <AboutTactileDetails />
            <div
              aria-hidden="true"
              className="absolute bottom-[36%] left-[2%] flex gap-1 -rotate-6 rounded-lg border-2 border-charcoal bg-cream p-1.5 shadow-[4px_4px_0_0_rgba(26,26,26,0.28)]"
            >
              <span className="h-4 w-3.5 rounded-sm bg-orange" />
              <span className="h-4 w-3.5 rounded-sm bg-teal" />
              <span className="h-4 w-3.5 rounded-sm bg-cobalt" />
            </div>
          </div>
        </div>

        {/* Layer 8: Unique spinning craft lightbulb stamp badge (replaces Hero starburst) */}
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
            <div className="absolute top-[1%] right-[1%] aspect-square w-[12%]">
              <AboutCraftBadge />
            </div>
          </div>
        </div>

        {/* Central green HVD card anchoring the junction of the three collage images */}
        <div
          style={{ zIndex: MOTION_MAP.centerHvd.z }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div
            ref={(node) => {
              if (node) parallaxRefs.current.set("centerHvd", node);
              else parallaxRefs.current.delete("centerHvd");
            }}
            className="relative flex h-full w-full items-center justify-center will-change-transform"
          >
            <div className="relative -rotate-4 rounded-xl border-[3px] border-cream bg-teal px-5 py-2 shadow-[7px_7px_0_0_rgba(26,26,26,0.38)] ring-2 ring-charcoal/80">
              <span className="block font-display text-4xl leading-none tracking-tight text-cream uppercase xl:text-5xl">
                HVD
              </span>
            </div>
          </div>
        </div>

        {/* Layer 9: Viewfinder frame corner ticks & floating Caveat tape labels */}
        <div
          style={{ zIndex: MOTION_MAP.hud.z }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div
            ref={(node) => {
              if (node) parallaxRefs.current.set("hud", node);
              else parallaxRefs.current.delete("hud");
            }}
            className="relative h-full w-full will-change-transform"
          >
            {/* Viewfinder corner ticks */}
            <span className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-cream/55" />
            <span className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-cream/55" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-cream/55" />
            <span className="absolute right-0 bottom-0 h-5 w-5 border-r-2 border-b-2 border-cream/55" />

            {/* Floating H / V / D full-form tape stickers */}
            <div className="absolute top-[3%] left-[2%] flex items-baseline gap-1.5 -rotate-4 rounded-sm border border-charcoal/15 bg-cream px-3 py-1 text-charcoal shadow-[4px_4px_0_0_rgba(26,26,26,0.28)] whitespace-nowrap">
              <span className="font-display text-xl leading-none text-violet">
                {thinkCard.letter}—
              </span>
              <span
                style={{ fontFamily: "var(--font-caveat), Caveat, cursive" }}
                className="text-xl leading-none font-bold xl:text-2xl"
              >
                {thinkCard.fullForm}
              </span>
            </div>
            <div className="absolute top-[6%] right-[13%] flex items-baseline gap-1.5 rotate-3 rounded-sm border border-charcoal/15 bg-orange px-3 py-1 text-black shadow-[4px_4px_0_0_rgba(26,26,26,0.28)] whitespace-nowrap">
              <span className="font-display text-xl leading-none text-black">
                {shootCard.letter}—
              </span>
              <span
                style={{ fontFamily: "var(--font-caveat), Caveat, cursive" }}
                className="text-xl leading-none font-bold xl:text-2xl"
              >
                {shootCard.fullForm}
              </span>
            </div>
            <div className="absolute bottom-[0%] left-[30%] flex items-baseline gap-1.5 -rotate-2 rounded-sm border border-charcoal/15 bg-teal px-3.5 py-1 text-cream shadow-[4px_4px_0_0_rgba(26,26,26,0.32)] whitespace-nowrap">
              <span className="font-display text-xl leading-none text-cream">
                {buildCard.letter}—
              </span>
              <span
                style={{ fontFamily: "var(--font-caveat), Caveat, cursive" }}
                className="text-xl leading-none font-bold xl:text-2xl"
              >
                {buildCard.fullForm}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
