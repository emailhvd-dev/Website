"use client";

import { useSyncExternalStore } from "react";

function subscribeMedia(query: string, callback: () => void): () => void {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

export function useMediaQuery(query: string, serverDefault = false): boolean {
  return useSyncExternalStore(
    (onStoreChange) => subscribeMedia(query, onStoreChange),
    () => window.matchMedia(query).matches,
    () => serverDefault
  );
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}

export function useIsTouchDevice(): boolean {
  return useMediaQuery("(pointer: coarse)", false);
}

export function useFinePointer(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)", false);
}

export function useIsDesktop(): boolean {
  return useMediaQuery("(min-width: 1024px)", false);
}
