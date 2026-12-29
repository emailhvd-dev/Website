"use client";

export type ServiceArtKey = "social" | "branding" | "ads" | "ai";

const C = "#FFF3E2";
const O = "#D85A24";
const V = "#6844B8";
const T = "#167D68";
const B = "#2859B8";
const K = "#1A1A1A";
const BG = "#EFE6D4";

export function ServiceArt({ kind }: { kind: ServiceArtKey }) {
  return (
    <svg
      viewBox="0 0 640 360"
      role="img"
      aria-label={
        kind === "social"
          ? "Custom illustration of a social media Reels feed and content calendar"
          : kind === "branding"
            ? "Custom illustration of a brand swatch fan, type specimen card and vector pen tool"
            : kind === "ads"
              ? "Custom illustration of a paid campaign dashboard with A/B creative cards and target ring"
              : "Custom illustration of human-directed AI creative frames and prompt bar"
      }
      className="h-full w-full"
    >
      {/* Warm cream studio backdrop matching process/work photography */}
      <rect width="640" height="360" fill={BG} />
      <rect y="280" width="640" height="80" fill="#E3D7C0" />

      {kind === "social" && (
        <g>
          {/* Decorative studio shapes behind */}
          <circle cx="118" cy="112" r="56" fill={O} opacity="0.95" />
          <rect x="478" y="62" width="110" height="110" rx="22" fill={V} />

          {/* Content calendar card left */}
          <g transform="translate(88 128) rotate(-4)">
            <rect x="6" y="6" width="186" height="164" rx="14" fill={K} />
            <rect width="186" height="164" rx="14" fill={C} stroke={K} strokeWidth="3" />
            <rect width="186" height="34" rx="14" fill={T} stroke={K} strokeWidth="3" />
            <rect y="20" width="186" height="14" fill={T} />
            <line x1="0" y1="34" x2="186" y2="34" stroke={K} strokeWidth="3" />
            <circle cx="24" cy="17" r="4" fill={C} />
            <circle cx="40" cy="17" r="4" fill={C} />
            <rect x="58" y="13" width="68" height="8" rx="4" fill={C} opacity="0.85" />
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const filled =
                  (r === 0 && c === 1) ||
                  (r === 1 && c === 2) ||
                  (r === 2 && c === 0) ||
                  (r === 1 && c === 3);
                const fillColor =
                  r === 0 ? O : r === 2 ? V : c === 2 ? T : B;
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={18 + c * 40}
                    y={50 + r * 34}
                    width="30"
                    height="24"
                    rx="5"
                    fill={filled ? fillColor : "#E5D8C1"}
                    stroke={K}
                    strokeWidth="2"
                  />
                );
              })
            )}
          </g>

          {/* Center tilted smartphone Reels feed */}
          <g transform="translate(274 28) rotate(3)">
            <rect x="8" y="8" width="166" height="300" rx="26" fill={K} />
            <rect width="166" height="300" rx="26" fill={K} stroke={K} strokeWidth="3" />
            <rect x="10" y="12" width="146" height="276" rx="18" fill={C} />
            <rect x="56" y="19" width="54" height="10" rx="5" fill={K} />
            {/* 2x3 Reel tiles */}
            {[
              [20, 42, V],
              [86, 42, O],
              [20, 120, T],
              [86, 120, B],
              [20, 198, O],
              [86, 198, V],
            ].map(([x, y, fill], i) => (
              <g key={i}>
                <rect
                  x={x as number}
                  y={y as number}
                  width="60"
                  height="68"
                  rx="8"
                  fill={fill as string}
                  stroke={K}
                  strokeWidth="2"
                />
                <path
                  d={`M${(x as number) + 24} ${(y as number) + 24} l14 10 -14 10 Z`}
                  fill={C}
                />
              </g>
            ))}
          </g>

          {/* Floating reaction chips right */}
          <g transform="translate(466 138) rotate(-5)">
            <rect x="4" y="4" width="108" height="44" rx="22" fill={K} />
            <rect width="108" height="44" rx="22" fill={O} stroke={K} strokeWidth="3" />
            <path
              d="M28 28 C16 20, 21 10, 28 16 C35 10, 40 20, 28 28 Z"
              fill={C}
              stroke={K}
              strokeWidth="2"
            />
            <rect x="48" y="17" width="44" height="10" rx="5" fill={K} />
          </g>
          <g transform="translate(454 210) rotate(4)">
            <rect x="4" y="4" width="114" height="42" rx="21" fill={K} />
            <rect width="114" height="42" rx="21" fill={C} stroke={K} strokeWidth="3" />
            <circle cx="26" cy="21" r="10" fill={T} stroke={K} strokeWidth="2" />
            <path d="M22 21 l3 3 6-6" fill="none" stroke={C} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="44" y="16" width="52" height="10" rx="5" fill={K} />
          </g>
        </g>
      )}

      {kind === "branding" && (
        <g>
          {/* Decorative colour block */}
          <rect x="456" y="42" width="132" height="132" rx="66" fill={T} />
          <rect x="64" y="210" width="96" height="96" rx="18" fill={O} />

          {/* Swatch fan left */}
          <g transform="translate(178 272)">
            {[
              [-48, B],
              [-28, V],
              [-8, T],
              [12, O],
              [30, K],
            ].map(([deg, fill], i) => (
              <g key={i} transform={`rotate(${deg})`}>
                <rect
                  x="-32"
                  y="-172"
                  width="64"
                  height="182"
                  rx="10"
                  fill={fill as string}
                  stroke={K}
                  strokeWidth="3"
                />
                <rect
                  x="-22"
                  y="-46"
                  width="44"
                  height="16"
                  rx="3"
                  fill={C}
                  opacity={fill === K ? 0.9 : 0.85}
                />
                <circle cx="0" cy="-12" r="6" fill={C} stroke={K} strokeWidth="2" />
              </g>
            ))}
          </g>

          {/* Typography specimen card right */}
          <g transform="translate(306 58) rotate(3)">
            <rect x="8" y="8" width="236" height="222" rx="16" fill={K} />
            <rect width="236" height="222" rx="16" fill={C} stroke={K} strokeWidth="3" />
            <rect x="20" y="20" width="66" height="20" rx="10" fill={O} stroke={K} strokeWidth="2" />
            <text
              x="53"
              y="34"
              textAnchor="middle"
              fontFamily="monospace"
              fontSize="10"
              fontWeight="700"
              fill={K}
            >
              TYPE
            </text>
            <text
              x="24"
              y="138"
              fontFamily="Impact, sans-serif"
              fontSize="106"
              fill={K}
              letterSpacing="-3"
            >
              Aa
            </text>
            <rect x="24" y="156" width="186" height="10" rx="5" fill={V} />
            <rect x="24" y="176" width="128" height="8" rx="4" fill={K} opacity="0.28" />
            <rect x="24" y="192" width="160" height="8" rx="4" fill={K} opacity="0.18" />
            {/* Bezier vector curve + anchor handles */}
            <path
              d="M158 58 C186 24, 212 92, 216 116"
              fill="none"
              stroke={T}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line x1="158" y1="58" x2="186" y2="24" stroke={K} strokeWidth="1.5" strokeDasharray="3 3" />
            <rect x="153" y="53" width="10" height="10" fill={C} stroke={K} strokeWidth="2" />
            <circle cx="186" cy="24" r="4.5" fill={O} stroke={K} strokeWidth="2" />
            <rect x="211" y="111" width="10" height="10" fill={C} stroke={K} strokeWidth="2" />
          </g>
        </g>
      )}

      {kind === "ads" && (
        <g>
          {/* Decorative shapes */}
          <rect x="66" y="48" width="110" height="110" rx="22" fill={V} />
          <circle cx="546" cy="116" r="56" fill={O} />

          {/* Main campaign dashboard frame */}
          <g transform="translate(106 54)">
            <rect x="8" y="8" width="420" height="248" rx="18" fill={K} />
            <rect width="420" height="248" rx="18" fill={C} stroke={K} strokeWidth="3" />
            {/* Top window bar */}
            <rect width="420" height="36" rx="18" fill={K} />
            <rect y="18" width="420" height="18" fill={K} />
            <circle cx="24" cy="18" r="5" fill={O} />
            <circle cx="42" cy="18" r="5" fill={T} />
            <circle cx="60" cy="18" r="5" fill={V} />
            <rect x="86" y="13" width="110" height="10" rx="5" fill={C} opacity="0.28" />

            {/* A/B creative cards */}
            <g transform="translate(24 58)">
              <rect width="116" height="86" rx="10" fill={V} stroke={K} strokeWidth="2.5" />
              <rect x="10" y="10" width="28" height="18" rx="9" fill={C} />
              <text x="24" y="22.5" textAnchor="middle" fontFamily="monospace" fontSize="10" fontWeight="700" fill={K}>A</text>
              <circle cx="58" cy="54" r="18" fill={C} opacity="0.25" />
              <path d="M52 44 l16 10 -16 10 Z" fill={C} />
            </g>
            <g transform="translate(24 156)">
              <rect width="116" height="72" rx="10" fill={T} stroke={K} strokeWidth="2.5" />
              <rect x="10" y="10" width="28" height="18" rx="9" fill={C} />
              <text x="24" y="22.5" textAnchor="middle" fontFamily="monospace" fontSize="10" fontWeight="700" fill={K}>B</text>
              <rect x="46" y="34" width="54" height="8" rx="4" fill={C} />
              <rect x="46" y="48" width="38" height="8" rx="4" fill={C} opacity="0.65" />
            </g>

            {/* Right growth chart area */}
            <g transform="translate(162 58)">
              <rect width="234" height="170" rx="12" fill="#F6ECD9" stroke={K} strokeWidth="2.5" />
              {[42, 84, 126].map((y) => (
                <line key={y} x1="16" y1={y} x2="218" y2={y} stroke={K} strokeWidth="1" opacity="0.14" />
              ))}
              {/* Rising bars (abstract, zero invented metrics) */}
              {[
                [26, 118, 30, B],
                [68, 98, 50, V],
                [110, 74, 74, T],
                [152, 52, 96, O],
              ].map(([x, y, h, fill], i) => (
                <rect
                  key={i}
                  x={x as number}
                  y={y as number}
                  width="28"
                  height={h as number}
                  rx="6"
                  fill={fill as string}
                  stroke={K}
                  strokeWidth="2"
                />
              ))}
              {/* Trend arrow */}
              <path
                d="M32 108 L80 86 L124 62 L192 26"
                fill="none"
                stroke={K}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M174 26 L194 24 L190 44"
                fill="none"
                stroke={K}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>

          {/* Target bullseye badge */}
          <g transform="translate(508 248)">
            <circle cx="4" cy="4" r="40" fill={K} />
            <circle r="40" fill={C} stroke={K} strokeWidth="3" />
            <circle r="27" fill={O} stroke={K} strokeWidth="2.5" />
            <circle r="14" fill={C} stroke={K} strokeWidth="2.5" />
            <circle r="5" fill={K} />
          </g>
        </g>
      )}

      {kind === "ai" && (
        <g>
          {/* Decorative shapes */}
          <rect x="74" y="54" width="118" height="118" rx="59" fill={T} />
          <rect x="464" y="180" width="112" height="112" rx="22" fill={V} />

          {/* Layered generated creative frames */}
          <g transform="translate(152 44) rotate(-6)">
            <rect width="206" height="164" rx="14" fill={B} stroke={K} strokeWidth="3" />
            <circle cx="64" cy="64" r="24" fill={O} opacity="0.9" />
            <path d="M0 130 L74 78 L138 118 L206 66 L206 164 L0 164 Z" fill={K} opacity="0.24" />
          </g>
          <g transform="translate(222 52) rotate(3)">
            <rect x="7" y="7" width="234" height="176" rx="16" fill={K} />
            <rect width="234" height="176" rx="16" fill={C} stroke={K} strokeWidth="3" />
            <rect x="14" y="14" width="206" height="118" rx="10" fill={V} stroke={K} strokeWidth="2.5" />
            <circle cx="164" cy="52" r="22" fill={O} stroke={K} strokeWidth="2" />
            <path
              d="M14 132 L78 72 L134 114 L182 82 L220 112 L220 132 Z"
              fill={T}
              stroke={K}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect x="16" y="146" width="84" height="14" rx="7" fill={O} stroke={K} strokeWidth="2" />
            <rect x="110" y="149" width="104" height="8" rx="4" fill={K} opacity="0.24" />
          </g>

          {/* Bottom human-directed prompt bar */}
          <g transform="translate(116 256)">
            <rect x="6" y="6" width="408" height="58" rx="29" fill={K} />
            <rect width="408" height="58" rx="29" fill={C} stroke={K} strokeWidth="3" />
            {/* Prompt spark icon */}
            <path
              d="M36 16 L40 25 L49 29 L40 33 L36 42 L32 33 L23 29 L32 25 Z"
              fill={O}
              stroke={K}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect x="62" y="23" width="174" height="12" rx="6" fill={K} opacity="0.82" />
            <rect x="246" y="23" width="68" height="12" rx="6" fill={K} opacity="0.22" />
            <rect x="334" y="11" width="62" height="36" rx="18" fill={O} stroke={K} strokeWidth="2.5" />
            <path d="M358 29 L373 29 M367 23 L373 29 L367 35" stroke={K} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* 8-point orange creative spark upper-right */}
          <g transform="translate(508 82)">
            <path
              d="M0 -34 L9 -10 L33 -19 L17 2 L38 18 L12 18 L17 42 L0 24 L-17 42 L-12 18 L-38 18 L-17 2 L-33 -19 L-9 -10 Z"
              fill={O}
              stroke={K}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle r="7" fill={C} stroke={K} strokeWidth="2.5" />
          </g>
        </g>
      )}
    </svg>
  );
}
