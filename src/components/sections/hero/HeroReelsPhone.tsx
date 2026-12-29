"use client";

import Image from "next/image";

interface ReelTile {
  src: string;
  alt: string;
  hook: string;
  accent?: string;
}

// Crisp real HVD visuals & brand hooks inside the Reels phone — zero fake views or third-party creators!
const REEL_TILES: ReelTile[] = [
  { src: "/work/samples/event-party.webp", alt: "Event highlight reel", hook: "EVENTS", accent: "#D85A24" },
  { src: "/work/samples/ugc-01.webp", alt: "Creator UGC reel", hook: "UGC" },
  { src: "/work/samples/brand-presenter.webp", alt: "On-site brand reel", hook: "BRANDS" },
  { src: "/work/samples/brand-road.webp", alt: "Outdoor promo reel", hook: "PROMO" },
  { src: "/work/samples/cinematic-drone.webp", alt: "Aerial establishing drone cut", hook: "DRONE", accent: "#6844B8" },
  { src: "/work/samples/brand-storefront.webp", alt: "Storefront retail showcase", hook: "RETAIL" },
  { src: "/hvd/about-hd-1.webp", alt: "Content planning whiteboard", hook: "PLAN" },
  { src: "/hvd/about-hd-2.webp", alt: "Studio camera shoot", hook: "SHOOT", accent: "#167D68" },
  { src: "/hvd/about-hd-3.webp", alt: "Video timeline editing desk", hook: "EDITS" },
  { src: "/work/work-03-hd.webp", alt: "Edit suite laptop timeline", hook: "REELS" },
  { src: "/work/work-04-hd.webp", alt: "Studio website design setup", hook: "WEB", accent: "#D85A24" },
  { src: "/process/process-5.webp", alt: "Launch rocket", hook: "LAUNCH" },
];

export function HeroReelsPhone() {
  return (
    <a
      href="#work"
      aria-label="Explore HVD Reels and Selected Work"
      data-cursor="PLAY"
      className="pointer-events-auto group relative block w-full overflow-hidden rounded-[34px] border-[5px] border-charcoal bg-[#0E0E10] shadow-[16px_22px_40px_-14px_rgba(26,26,26,0.48)] ring-2 ring-[#4A4A52]/70 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
      style={{ aspectRatio: "9 / 18.2" }}
    >
      {/* Dynamic Island */}
      <div
        aria-hidden="true"
        className="relative z-20 flex items-center justify-between px-4 pt-2.5 pb-1 text-[9px] font-semibold text-cream/90"
      >
        <span className="font-mono tabular-nums">9:41</span>
        <span className="h-[14px] w-[54px] rounded-full bg-black ring-1 ring-white/10" />
        <span className="flex items-center gap-1">
          <span className="inline-block h-[7px] w-[10px] rounded-[1px] border border-cream/70" />
        </span>
      </div>

      {/* Reels App Header */}
      <div
        aria-hidden="true"
        className="relative z-20 flex items-center justify-between px-3.5 pt-1 pb-2 text-cream"
      >
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
            <path
              d="M10 3L5 8l5 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-sans text-[12px] font-bold tracking-tight">
            Reels
          </span>
        </div>
        <svg viewBox="0 0 18 18" className="h-3.5 w-3.5 opacity-90" fill="none">
          <rect
            x="2"
            y="4"
            width="14"
            height="11"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="9" cy="9.5" r="2.6" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>

      {/* Crisp 3×4 Vertical Reels Grid */}
      <div className="relative grid h-[calc(100%-54px)] grid-cols-3 grid-rows-4 gap-[2px] bg-[#111113] p-[2px]">
        {REEL_TILES.map((tile, idx) => (
          <div
            key={`${tile.hook}-${idx}`}
            className="relative overflow-hidden bg-charcoal"
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              priority={idx < 6}
              sizes="110px"
              className="object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
            />
            {tile.accent && (
              <span
                aria-hidden="true"
                style={{ backgroundColor: tile.accent }}
                className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full ring-1 ring-cream/70"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-x-0.5 bottom-1 flex items-center gap-0.5 sm:inset-x-1 sm:gap-1"
            >
              <svg
                viewBox="0 0 10 10"
                className="h-1.5 w-1.5 shrink-0 fill-cream sm:h-2 sm:w-2"
              >
                <path d="M2 1.5l6.5 3.5L2 8.5V1.5z" />
              </svg>
              <span className="truncate font-display text-[7px] leading-none tracking-wide text-cream uppercase sm:text-[9px]">
                {tile.hook}
              </span>
            </div>
          </div>
        ))}
      </div>
    </a>
  );
}
