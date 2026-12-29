"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __hvdLenis?: Lenis | null;
  }
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const touch = isTouchDevice();

    // Native scroll on touch devices and reduced motion (brief Section 4)
    if (reduced || touch) {
      window.__hvdLenis = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
    });

    window.__hvdLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Handle hash anchor clicks smoothly without trapping scroll
    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"], a[href^="/#"]') as
        | HTMLAnchorElement
        | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;
      if (href.startsWith("/#") && window.location.pathname !== "/") return;
      const hash = href.slice(hashIndex);
      if (hash === "#") return;
      const el = document.querySelector(hash) as HTMLElement | null;
      if (!el) return;
      event.preventDefault();

      // On desktop, #about opens at the end of the pinned hero circle-wipe
      const pinWrap = el.closest("[data-hero-pin-wrap]") as HTMLElement | null;
      if (hash === "#about" && pinWrap && window.matchMedia("(min-width: 1024px)").matches) {
        const rect = pinWrap.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const targetY = Math.max(0, top + pinWrap.offsetHeight - window.innerHeight);
        lenis.scrollTo(targetY);
      } else {
        const scrollTarget =
          el.parentElement?.classList.contains("pin-spacer")
            ? el.parentElement
            : el;
        lenis.scrollTo(scrollTarget, { offset: 0 });
      }
      window.history.pushState(null, "", hash);
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      window.__hvdLenis = null;
    };
  }, []);

  return <>{children}</>;
}
