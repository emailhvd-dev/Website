// Shared motion constants governed by HVD motion brief (Sections 3, 4, 5, 6)

export const EASE_MAIN_CSS = "cubic-bezier(0.16, 1, 0.3, 1)";
export const EASE_WIPE_CSS = "cubic-bezier(0.76, 0, 0.24, 1)";
export const EASE_MAIN_GSAP = "expo.out"; // Matches cubic-bezier(0.16, 1, 0.3, 1) feel cleanly
export const EASE_WIPE_GSAP = "power4.inOut"; // Matches cubic-bezier(0.76, 0, 0.24, 1) wipe

export const TIMING = {
  microMs: 200, // 150–250 ms
  revealMs: 700, // 600–900 ms
  revealStaggerMs: 90,
  reducedFadeMs: 200,
  transitionMs: 850, // 700–1000 ms
  menuPanelMs: 600,
  menuStaggerMs: 80,
  magneticSpringMs: 400,
  heroEntryDurationMs: 700,
  heroFocusMs: 350,
  workFlipMs: 500,
  workSiblingFocusMs: 300,
  processWipeMs: 400,
  feedbackStaggerMs: 150,
} as const;

export const LERP = {
  cursor: 0.15,
  heroTilt: 0.08,
} as const;

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
    window.matchMedia("(pointer: coarse)").matches
  );
}
