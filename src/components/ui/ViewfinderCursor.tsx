"use client";

import { useEffect, useRef } from "react";
import { lerp, LERP } from "@/lib/motion";
import {
  useFinePointer,
  useIsTouchDevice,
  usePrefersReducedMotion,
} from "@/lib/useMedia";

type CursorMode = "DOT" | "VIEW" | "PLAY";

export function ViewfinderCursor() {
  const reduced = usePrefersReducedMotion();
  const touch = useIsTouchDevice();
  const finePointer = useFinePointer();
  const enabled = !reduced && !touch && finePointer;
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("hvd-custom-cursor");
      return;
    }

    document.body.classList.add("hvd-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let currentMode: CursorMode = "DOT";
    let snapped = false;
    let rafId = 0;

    const setMode = (mode: CursorMode) => {
      if (currentMode === mode) return;
      currentMode = mode;
      if (rootRef.current) {
        rootRef.current.dataset.mode = mode;
      }
      if (labelRef.current) {
        labelRef.current.textContent = mode === "DOT" ? "" : mode;
      }
    };

    const syncThemeAndMode = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y);
      const cursorTarget = el?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        const val = cursorTarget.getAttribute("data-cursor");
        if (val === "PLAY") setMode("PLAY");
        else if (val === "VIEW") setMode("VIEW");
        else setMode("DOT");
      } else {
        setMode("DOT");
      }

      const themed = el?.closest("[data-header-theme]") as HTMLElement | null;
      const theme = themed?.getAttribute("data-header-theme") ?? "cream";
      if (rootRef.current && rootRef.current.dataset.theme !== theme) {
        rootRef.current.dataset.theme = theme;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!snapped) {
        currentX = targetX;
        currentY = targetY;
        snapped = true;
      }
      syncThemeAndMode(e.clientX, e.clientY);
    };

    const onScroll = () => {
      if (!snapped) return;
      syncThemeAndMode(targetX, targetY);
    };

    const onHeroSnap = (e: Event) => {
      const custom = e as CustomEvent<{
        active: boolean;
        x?: number;
        y?: number;
        label?: CursorMode;
      }>;
      if (custom.detail.active && custom.detail.label) {
        setMode(custom.detail.label);
      } else if (!custom.detail.active) {
        setMode("DOT");
      }
    };

    const onLeave = () => {
      if (rootRef.current) rootRef.current.style.opacity = "0";
    };

    const onEnter = () => {
      if (rootRef.current) rootRef.current.style.opacity = "1";
    };

    const tick = () => {
      currentX = lerp(currentX, targetX, LERP.cursor);
      currentY = lerp(currentY, targetY, LERP.cursor);
      if (rootRef.current) {
        rootRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hvd:cursor", onHeroSnap);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("hvd-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hvd:cursor", onHeroSnap);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      data-mode="DOT"
      data-theme="cream"
      aria-hidden="true"
      className="group pointer-events-none fixed top-0 left-0 z-[90] flex h-[72px] w-[72px] items-center justify-center opacity-100 transition-opacity duration-200 will-change-transform"
    >
      {/* 10 px center dot — adapts colour so it never camouflages against orange/dark sections */}
      <span className="h-[10px] w-[10px] rounded-full bg-orange transition-[transform,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[mode=PLAY]:scale-0 group-data-[mode=VIEW]:scale-0 group-data-[theme=cobalt]:ring-2 group-data-[theme=cobalt]:ring-cream/90 group-data-[theme=orange]:bg-charcoal group-data-[theme=orange]:ring-2 group-data-[theme=orange]:ring-cream/90 group-data-[theme=teal]:ring-2 group-data-[theme=teal]:ring-cream/90 group-data-[theme=violet]:ring-2 group-data-[theme=violet]:ring-cream/90" />

      {/* 72 px corner brackets over media */}
      <span className="absolute inset-0 scale-50 opacity-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[mode=PLAY]:scale-100 group-data-[mode=PLAY]:opacity-100 group-data-[mode=VIEW]:scale-100 group-data-[mode=VIEW]:opacity-100">
        <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-orange group-data-[theme=orange]:border-charcoal" />
        <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-orange group-data-[theme=orange]:border-charcoal" />
        <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-orange group-data-[theme=orange]:border-charcoal" />
        <span className="absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-orange group-data-[theme=orange]:border-charcoal" />
      </span>

      <span
        ref={labelRef}
        className="absolute bg-charcoal px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-cream opacity-0 transition-opacity duration-150 group-data-[mode=PLAY]:opacity-100 group-data-[mode=VIEW]:opacity-100"
      />
    </div>
  );
}
