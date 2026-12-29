// Decorative resolution-independent SVG art for the 9-layer About 2.5D stage.
// Palette strictly adheres to HVD brand tokens: cream #FFF3E2, orange #D85A24,
// violet #6844B8, teal #167D68, cobalt #2859B8, charcoal #1A1A1A.

export function AboutBackSlabs() {
  return (
    <svg
      viewBox="0 0 640 520"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
    >
      {/* Subtle tilted cobalt torn-paper backing slab (upper-right depth anchor) */}
      <path
        d="M276 28 L352 16 L448 22 L542 14 L608 42 L616 112 L606 196 L618 274 L594 316 L510 304 L418 318 L322 302 L274 282 L286 194 L268 106 Z"
        fill="#2859B8"
      />
      {/* Warm burnt tangerine torn-paper slab (left-mid counterweight) */}
      <path
        d="M28 112 L96 98 L194 106 L284 94 L334 128 L326 218 L338 308 L312 346 L216 338 L124 352 L38 336 L22 276 L34 192 Z"
        fill="#D85A24"
      />
      {/* Crisp warm cream torn-paper mat peeking behind foreground Build card */}
      <path
        d="M158 312 L248 298 L368 308 L484 294 L538 332 L526 426 L534 486 L422 496 L284 486 L168 498 L142 456 L154 388 Z"
        fill="#FFF3E2"
        opacity="0.92"
      />
      {/* Subtle dot-grid editorial accent patch in bottom-left negative space */}
      <g fill="#FFF3E2" opacity="0.28">
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <circle
              key={`dot-${row}-${col}`}
              cx={48 + col * 14}
              cy={398 + row * 14}
              r="2.2"
            />
          ))
        )}
      </g>
      {/* Grounded contact shadow ellipse under the card stack */}
      <ellipse
        cx="336"
        cy="498"
        rx="240"
        ry="16"
        fill="#1A1A1A"
        opacity="0.28"
      />
    </svg>
  );
}

export function AboutFlowArc() {
  return (
    <svg
      viewBox="0 0 640 520"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
      fill="none"
    >
      {/* Dashed cream workflow arc linking Think -> Shoot -> Build */}
      <path
        d="M168 118 C258 46, 398 42, 478 134 C548 214, 514 338, 396 392"
        stroke="#FFF3E2"
        strokeWidth="2.5"
        strokeDasharray="7 8"
        strokeLinecap="round"
        opacity="0.62"
      />
      {/* Small charcoal framing rings at flow waypoints */}
      <circle cx="168" cy="118" r="5" fill="#D85A24" stroke="#1A1A1A" strokeWidth="2" />
      <circle cx="478" cy="134" r="5" fill="#167D68" stroke="#1A1A1A" strokeWidth="2" />
      <circle cx="396" cy="392" r="5" fill="#FFF3E2" stroke="#1A1A1A" strokeWidth="2" />
    </svg>
  );
}

export function AboutTactileDetails() {
  return (
    <svg
      viewBox="0 0 640 520"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
      fill="none"
    >
      {/* Hand-drawn arrow pointing Think -> Shoot */}
      <path
        d="M272 68 C300 44, 338 42, 364 62"
        stroke="#FFF3E2"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M352 63 L366 64 L360 50"
        stroke="#FFF3E2"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hand-drawn burnt tangerine accent rays near Shoot card top-right */}
      <path
        d="M578 88 L596 76 M586 104 L608 100 M584 120 L602 132"
        stroke="#D85A24"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Hand-drawn curved arrow pointing Shoot -> Build */}
      <path
        d="M554 278 C552 328, 526 362, 488 380"
        stroke="#1A1A1A"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M498 370 L485 381 L501 386"
        stroke="#1A1A1A"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Translucent cream masking tape strips anchoring collage corners */}
      <rect
        x="48"
        y="76"
        width="56"
        height="18"
        rx="2"
        fill="#FFF3E2"
        opacity="0.72"
        transform="rotate(-24 76 85)"
      />
      <rect
        x="522"
        y="86"
        width="52"
        height="17"
        rx="2"
        fill="#FFF3E2"
        opacity="0.68"
        transform="rotate(28 548 94)"
      />
      <rect
        x="184"
        y="448"
        width="58"
        height="18"
        rx="2"
        fill="#FFF3E2"
        opacity="0.74"
        transform="rotate(14 213 457)"
      />
    </svg>
  );
}

// Unique decorative SVG badge for About (replaces the Hero starburst so zero assets repeat)
export function AboutCraftBadge() {
  return (
    <svg
      viewBox="0 0 112 112"
      aria-hidden="true"
      className="h-full w-full drop-shadow-[0_6px_12px_rgba(26,26,26,0.28)]"
      fill="none"
    >
      {/* Clean circular studio stamp badge with spinning dotted ring */}
      <circle
        cx="56"
        cy="56"
        r="50"
        fill="#167D68"
        stroke="#1A1A1A"
        strokeWidth="3"
      />
      <circle
        cx="56"
        cy="56"
        r="40"
        stroke="#FFF3E2"
        strokeWidth="2.5"
        strokeDasharray="4 7"
        className="hvd-star-spin origin-[56px_56px]"
      />
      {/* Minimalist studio lightbulb icon representing creative ideas */}
      <path
        d="M56 32 C46 32 39 39 39 48 C39 54 43 59 46 63 L46 68 L66 68 L66 63 C69 59 73 54 73 48 C73 39 66 32 56 32 Z"
        fill="#FFF3E2"
        stroke="#1A1A1A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <line x1="48" y1="74" x2="64" y2="74" stroke="#FFF3E2" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="51" y1="80" x2="61" y2="80" stroke="#FFF3E2" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="56" cy="48" r="4" fill="#D85A24" />
    </svg>
  );
}

// Unique About-only tactile studio marker/highlighter SVG (replaces repeated Hero clapperboard)
export function AboutStudioMarker() {
  return (
    <svg
      viewBox="0 0 180 180"
      aria-hidden="true"
      className="h-full w-full drop-shadow-[0_12px_18px_rgba(26,26,26,0.38)]"
      fill="none"
    >
      <g transform="rotate(-38 90 90)">
        {/* Cap bottom accent */}
        <rect x="74" y="138" width="32" height="18" rx="4" fill="#1A1A1A" />
        {/* Main matte burnt tangerine barrel */}
        <rect
          x="70"
          y="46"
          width="40"
          height="96"
          rx="8"
          fill="#D85A24"
          stroke="#1A1A1A"
          strokeWidth="3.5"
        />
        {/* Highlight edge */}
        <rect x="77" y="54" width="7" height="78" rx="3.5" fill="#F07B47" opacity="0.65" />
        {/* Cream band stripe */}
        <rect
          x="70"
          y="96"
          width="40"
          height="18"
          fill="#FFF3E2"
          stroke="#1A1A1A"
          strokeWidth="3"
        />
        {/* Tapered charcoal collar */}
        <path
          d="M74 46 L106 46 L100 28 L80 28 Z"
          fill="#1A1A1A"
        />
        {/* Chisel felt tip */}
        <path
          d="M82 28 L98 28 L96 14 L84 18 Z"
          fill="#F7C948"
          stroke="#1A1A1A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>
      {/* Subtle orange highlighter swoosh beneath tip */}
      <path
        d="M28 148 C56 142, 86 150, 114 144"
        stroke="#F7C948"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}
