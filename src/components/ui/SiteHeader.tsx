"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MenuOverlay } from "@/components/ui/MenuOverlay";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SITE_COPY } from "@/content/site";

type HeaderTheme = "cream" | "violet" | "teal" | "orange" | "cobalt" | "charcoal";

const THEME_CLASSES: Record<HeaderTheme, string> = {
  cream: "bg-cream text-charcoal border-charcoal/12",
  violet: "bg-violet text-cream border-cream/20",
  teal: "bg-teal text-cream border-cream/20",
  orange: "bg-orange text-black border-black/15",
  cobalt: "bg-cobalt text-cream border-cream/20",
  charcoal: "bg-charcoal text-cream border-cream/20",
};

const CTA_CLASSES: Record<HeaderTheme, string> = {
  cream: "border-charcoal bg-charcoal text-cream hover:bg-orange hover:border-orange hover:text-black",
  violet: "border-cream bg-cream text-violet hover:bg-charcoal hover:border-charcoal hover:text-cream",
  teal: "border-cream bg-cream text-teal hover:bg-orange hover:border-orange hover:text-black",
  orange: "border-black bg-black text-cream hover:bg-cream hover:border-black hover:text-black",
  cobalt: "border-cream bg-cream text-cobalt hover:bg-orange hover:border-orange hover:text-black",
  charcoal: "border-cream bg-cream text-charcoal hover:bg-orange hover:border-orange hover:text-black",
};

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<HeaderTheme>("cream");
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const sampleTheme = () => {
      setScrolled(window.scrollY > 8);
      // Sample the actual topmost visible element just beneath the 72 px header bar
      // so sticky footers underneath <main> or clipped overlays never hijack the color.
      const hit = document.elementFromPoint(window.innerWidth / 2, 76);
      const themedEl = hit?.closest("[data-header-theme]") as HTMLElement | null;
      const val = themedEl?.getAttribute("data-header-theme") as HeaderTheme | null;
      const matched: HeaderTheme = val && val in THEME_CLASSES ? val : "cream";

      setTheme((prev) => (prev === matched ? prev : matched));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(sampleTheme);
    };

    sampleTheme();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hvd:theme-sync", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hvd:theme-sync", onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[72px] border-b transition-colors duration-200 ${
          THEME_CLASSES[theme]
        } ${scrolled ? "border-b" : "border-transparent"}`}
      >
        <div className="hvd-container flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="HVD home"
            className="inline-flex shrink-0 items-center transition-opacity hover:opacity-75"
          >
            <Image
              src="/hvd-logo-black.png"
              alt="HVD"
              width={960}
              height={379}
              priority
              className={`h-[26px] w-auto object-contain transition-[filter] duration-200 sm:h-[28px] ${
                theme === "cream" || theme === "orange"
                  ? "brightness-0"
                  : "brightness-0 invert"
              }`}
            />
          </Link>

          {/* Desktop navigation (all 4 links + pill Start a project button) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {SITE_COPY.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-xs font-medium tracking-[0.08em] uppercase underline-offset-4 transition-opacity hover:underline hover:opacity-80"
              >
                {link.label}
              </Link>
            ))}
            <MagneticButton
              href="/#contact"
              className={`rounded-full border-2 px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] uppercase ${CTA_CLASSES[theme]}`}
            >
              Start a project
            </MagneticButton>
          </nav>

          {/* Menu button below 1024 px only */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="hvd-menu-overlay"
            aria-label="Open navigation menu"
            className="inline-flex items-center gap-2 rounded-full border-2 border-current px-4 py-2 font-mono text-xs font-semibold tracking-[0.08em] uppercase transition-opacity hover:opacity-75 lg:hidden"
          >
            <span>Menu</span>
            <span className="flex flex-col gap-[3px]" aria-hidden="true">
              <span className="block h-[2px] w-3.5 bg-current" />
              <span className="block h-[2px] w-3.5 bg-current" />
            </span>
          </button>
        </div>
      </header>

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        returnFocusRef={triggerRef}
      />
    </>
  );
}
