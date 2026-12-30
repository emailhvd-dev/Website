"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_COPY } from "@/content/site";
import { TIMING } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/useMedia";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

export function MenuOverlay({
  open,
  onClose,
  returnFocusRef,
}: MenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!open) return;
    const returnTarget = returnFocusRef.current;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__hvdLenis?.stop();

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 80);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusable = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.__hvdLenis?.start();
      returnTarget?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  const panelBaseStyle = (index: number): React.CSSProperties => {
    if (reduced) {
      return {
        transition: `opacity ${TIMING.reducedFadeMs}ms ease`,
        opacity: open ? 1 : 0,
        transform: "translate3d(0, 0, 0)",
      };
    }
    return {
      transition: `transform ${TIMING.menuPanelMs}ms cubic-bezier(0.76, 0, 0.24, 1) ${
        open ? index * TIMING.menuStaggerMs : (2 - index) * 50
      }ms, opacity 250ms ease`,
      transform: open ? "translate3d(0, 0, 0)" : "translate3d(0, -105vh, 0)",
    };
  };

  return (
    <div
      ref={overlayRef}
      id="hvd-menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
      aria-hidden={!open}
      className={`fixed inset-0 z-[80] grid grid-cols-1 overflow-hidden transition-[visibility] md:grid-cols-3 ${
        open
          ? "pointer-events-auto visible delay-0 duration-0"
          : "pointer-events-none invisible delay-[700ms] duration-0"
      }`}
    >
      {/* Top close bar inside dialog */}
      <div
        className={`absolute inset-x-0 top-0 z-20 flex h-[72px] items-center justify-between px-5 transition-opacity duration-300 md:px-10 ${
          open ? "opacity-100 delay-200" : "opacity-0"
        }`}
      >
        <Image
          src="/hvd-logo-black.png"
          alt="HVD"
          width={960}
          height={379}
          className="h-[26px] w-auto object-contain brightness-0 invert sm:h-[28px]"
        />
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          tabIndex={open ? 0 : -1}
          aria-label="Close navigation menu"
          className="inline-flex items-center gap-2 rounded-full border-2 border-cream bg-charcoal px-4 py-2 font-mono text-xs font-medium tracking-[0.1em] text-cream uppercase transition-colors hover:bg-cream hover:text-charcoal"
        >
          <span>Close</span>
          <span aria-hidden="true">×</span>
        </button>
      </div>

      {/* Panel 1 — Orange */}
      <div
        style={panelBaseStyle(0)}
        className="flex flex-col justify-end bg-orange px-6 pt-20 pb-8 md:px-10 md:pb-16"
      >
        <p className="font-display text-4xl leading-[0.95] text-cream uppercase md:text-6xl">
          Let’s make some noise.
        </p>
        <div className="mt-6">
          <Link
            href="/#contact"
            tabIndex={open ? 0 : -1}
            onClick={onClose}
            className="inline-flex items-center rounded-full border-2 border-black bg-black px-5 py-3 font-mono text-xs font-semibold tracking-[0.1em] text-cream uppercase transition-colors hover:bg-cream hover:text-black"
          >
            Start a project →
          </Link>
        </div>
      </div>

      {/* Panel 2 — Violet (Primary Navigation) */}
      <div
        style={panelBaseStyle(1)}
        className="flex flex-col justify-center bg-violet px-6 py-8 text-cream md:px-10"
      >
        <nav aria-label="Mobile menu">
          <ul className="space-y-2 md:space-y-3">
            {SITE_COPY.navLinks.map((link, idx) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  onClick={onClose}
                  className="inline-flex items-baseline gap-4 font-display text-4xl leading-none text-cream uppercase transition-transform duration-200 hover:translate-x-2 md:text-6xl"
                >
                  <span className="font-mono text-xs font-normal tracking-[0.08em] text-cream/75">
                    0{idx + 1}
                  </span>
                  <span>{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Panel 3 — Teal (Confirmed studio details only) */}
      <div
        style={panelBaseStyle(2)}
        className="flex flex-col justify-end bg-teal px-6 py-8 text-cream md:px-10 md:pb-16"
      >
        <div className="space-y-2 text-sm text-cream">
          <p className="font-medium">{SITE_COPY.contact.location}</p>
          <p>
            <a
              href={`mailto:${SITE_COPY.contact.email}`}
              tabIndex={open ? 0 : -1}
              className="inline-block font-mono text-xs tracking-[0.04em] underline underline-offset-4 hover:opacity-80"
            >
              {SITE_COPY.contact.email}
            </a>
          </p>
          <p>
            <a
              href={SITE_COPY.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="inline-block font-mono text-xs tracking-[0.06em] underline underline-offset-4 hover:opacity-80"
            >
              Instagram {SITE_COPY.contact.instagramHandle}
            </a>
          </p>
        </div>
        <div className="mt-6 border-t border-cream/25 pt-4">
          <Link
            href="/privacy"
            tabIndex={open ? 0 : -1}
            onClick={onClose}
            className="font-mono text-xs tracking-[0.08em] text-cream underline underline-offset-4 hover:opacity-80"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
}
