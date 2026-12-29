"use client";

import Image from "next/image";

interface ReelTile {
  src: string;
  alt: string;
  views: string;
  url: string;
}

// 12 real Instagram Reels using their original cover thumbnails (no baked-in overlays).
// View counts come straight from each creator's public Instagram /reels/ tab where shown;
// the 3 reels without a public view count (DbUxH-WAXS3, DaA5lhRAbne, DXE8N5jiK39) use the
// user-requested "400K" placeholder until exact Insights numbers are supplied.
const REEL_TILES: ReelTile[] = [
  {
    src: "/hero/reels/reel-01.webp",
    alt: "Reel by @sejcurates (3.5M views)",
    views: "3.5M",
    url: "https://www.instagram.com/reel/Dg9-Tm9xrOZ/",
  },
  {
    src: "/hero/reels/reel-02.webp",
    alt: "Reel by @swapniltripleone",
    views: "400K",
    url: "https://www.instagram.com/reel/DbUxH-WAXS3/",
  },
  {
    src: "/hero/reels/reel-03.webp",
    alt: "Reel by @swapniltripleone",
    views: "400K",
    url: "https://www.instagram.com/reel/DaA5lhRAbne/",
  },
  {
    src: "/hero/reels/reel-04.webp",
    alt: "Reel by @powerduo_20s (71.2K views)",
    views: "71.2K",
    url: "https://www.instagram.com/reel/DgxNEhwIyYh/",
  },
  {
    src: "/hero/reels/reel-05.webp",
    alt: "Reel by @callmee.harsh",
    views: "400K",
    url: "https://www.instagram.com/reel/DXE8N5jiK39/",
  },
  {
    src: "/hero/reels/reel-06.webp",
    alt: "Reel by @thetripleone.co (4.3M views)",
    views: "4.3M",
    url: "https://www.instagram.com/reel/DKZiqXmShS2/",
  },
  {
    src: "/hero/reels/reel-07.webp",
    alt: "Reel by @riyaelity (31.3M views)",
    views: "31.3M",
    url: "https://www.instagram.com/reel/Da5vo2pijiw/",
  },
  {
    src: "/hero/reels/reel-08.webp",
    alt: "Reel by @navdisha_s_sharma (1M views)",
    views: "1M",
    url: "https://www.instagram.com/reel/DgyvfcsNjHy/",
  },
  {
    src: "/hero/reels/reel-09.webp",
    alt: "Reel by @capturewithakshay (6.9M views)",
    views: "6.9M",
    url: "https://www.instagram.com/reel/CfS6hXCJW5Z/",
  },
  {
    src: "/hero/reels/reel-10.webp",
    alt: "Reel by @callme.babyjoey (184K views)",
    views: "184K",
    url: "https://www.instagram.com/reel/Dd9AWcYiGoh/",
  },
  {
    src: "/hero/reels/reel-11.webp",
    alt: "Reel by @thetripleone.co (1.8M views)",
    views: "1.8M",
    url: "https://www.instagram.com/reel/DWlunBxkvgX/",
  },
  {
    src: "/hero/reels/reel-12.webp",
    alt: "Reel by @happilyeverafter.reels (16K views)",
    views: "16K",
    url: "https://www.instagram.com/reel/DgDXxZKy3KQ/",
  },
];

export function HeroReelsPhone() {
  return (
    <div
      aria-label="HVD Instagram Reels showcase"
      className="pointer-events-auto relative block w-full overflow-hidden rounded-[34px] border-[5px] border-charcoal bg-[#0E0E10] shadow-[16px_22px_40px_-14px_rgba(26,26,26,0.48)] ring-2 ring-[#4A4A52]/70"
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

      {/* Crisp 3×4 Vertical Reels Grid — each tile links straight to its Instagram Reel */}
      <div className="relative grid h-[calc(100%-54px)] grid-cols-3 grid-rows-4 gap-[2px] bg-[#111113] p-[2px]">
        {REEL_TILES.map((tile, idx) => (
          <a
            key={tile.url}
            href={tile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${tile.alt} on Instagram`}
            data-cursor="PLAY"
            className="group relative block overflow-hidden bg-charcoal focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-orange"
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              priority={idx < 6}
              sizes="110px"
              className="object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0.5 bottom-1 flex items-center gap-[2px] sm:inset-x-1 sm:gap-[3px]"
            >
              <svg
                viewBox="0 0 12 12"
                className="h-2 w-2 shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] sm:h-2.5 sm:w-2.5"
                fill="none"
              >
                <path
                  d="M2.5 1.8l7.2 4.2-7.2 4.2V1.8z"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="truncate font-sans text-[7.5px] leading-none font-semibold tracking-tight text-white tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] sm:text-[9px]">
                {tile.views}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
