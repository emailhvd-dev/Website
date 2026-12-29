// Resolution-independent ripped-paper poster accents for the Social-Media-Main HVD Hero.
// Palette strictly adheres to HVD brand tokens: cream #FFF3E2, orange #D85A24,
// violet #6844B8, teal #167D68, cobalt #2859B8, charcoal #1A1A1A.

export function HeroSocialBackScraps() {
  return (
    <svg
      viewBox="0 0 640 580"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
    >
      {/* Violet halftone dot cluster peeking behind bored Harshvardhan (left-mid) */}
      <g fill="#6844B8" opacity="0.45">
        {[0, 1, 2, 3, 4, 5].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <circle
              key={`vd-${row}-${col}`}
              cx={14 + col * 14 + (row % 2) * 5}
              cy={178 + row * 14}
              r={Math.max(1.8, 3.6 - row * 0.25)}
            />
          ))
        )}
      </g>

      {/* Torn violet paper slab anchoring lower-left behind Harshvardhan's shirt */}
      <path
        d="M-6 296 L64 268 L178 278 L272 256 L292 420 L256 544 L14 552 L-10 436 Z"
        fill="#6844B8"
        transform="rotate(-3 140 400)"
      />

      {/* Torn deep teal paper slab sweeping behind the tilted Reels phone */}
      <path
        d="M242 152 L392 128 L592 142 L646 266 L628 486 L418 524 L254 452 L228 290 Z"
        fill="#167D68"
        transform="rotate(2 440 320)"
      />

      {/* Torn burnt-tangerine base strip finishing bottom-left cleanly */}
      <path
        d="M-8 506 L86 492 L194 508 L298 498 L334 554 L16 566 Z"
        fill="#D85A24"
        transform="rotate(-1.5 160 530)"
      />

      {/* Soft grounded studio shadow ellipse under composition */}
      <ellipse
        cx="336"
        cy="552"
        rx="288"
        ry="18"
        fill="#1A1A1A"
        opacity="0.18"
      />
    </svg>
  );
}

export function HeroSocialCallouts() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-full w-full">
      {/* "The internet needs better." callout + curved arrow pointing into the Reels phone */}
      <div className="hidden sm:block absolute top-[2%] left-[1%] -rotate-6">
        {/* Three tiny orange ink rays */}
        <svg
          viewBox="0 0 46 34"
          className="mb-0.5 h-6 w-8"
          fill="none"
        >
          <path
            d="M8 28 L4 8 M20 24 L24 4 M30 28 L42 14"
            stroke="#D85A24"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
        <p
          style={{ fontFamily: "var(--font-caveat), Caveat, cursive" }}
          className="text-3xl leading-[0.88] font-bold text-charcoal lg:text-[2.25rem]"
        >
          The internet
          <br />
          needs better.
        </p>
        <span className="mt-1.5 block h-[4px] w-32 rounded-full bg-orange" />
      </div>

      {/* Curved ink arrow from "The internet needs better." -> Reels phone */}
      <svg
        viewBox="0 0 640 580"
        className="hidden sm:block h-full w-full overflow-visible"
        fill="none"
      >
        <path
          d="M236 112 C264 78, 304 72, 336 96"
          stroke="#1A1A1A"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M322 97 L338 98 L334 82"
          stroke="#1A1A1A"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Confirmed studio handle pill anchored cleanly along bottom center */}
      <div className="pointer-events-auto absolute -bottom-[1%] left-1/2 -translate-x-1/2">
        <a
          href="https://www.instagram.com/user.hvd/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-cream px-4 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-charcoal shadow-[4px_4px_0_0_rgba(26,26,26,0.2)] transition-colors hover:bg-charcoal hover:text-cream"
        >
          <span className="h-2 w-2 rounded-full bg-orange" />
          <span>@user.hvd</span>
        </a>
      </div>
    </div>
  );
}
