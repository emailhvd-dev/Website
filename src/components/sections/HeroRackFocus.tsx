"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_COPY } from "@/content/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ClientAvatar } from "@/components/ui/ClientAvatar";
import { AboutSection } from "@/components/sections/AboutSection";
import { HeroSocialBackScraps } from "@/components/sections/hero/HeroPosterArt";
import { HeroReelsPhone } from "@/components/sections/hero/HeroReelsPhone";
import { lerp, LERP } from "@/lib/motion";
import {
  useIsDesktop,
  useIsTouchDevice,
  usePrefersReducedMotion,
} from "@/lib/useMedia";

gsap.registerPlugin(ScrollTrigger);

type SocialLayerId = "scraps" | "phone" | "mascot" | "badge" | "pill";

const LAYER_CONFIG: Record<SocialLayerId, { travel: number; enterMs: number; rot?: number }> = {
  scraps: { travel: 6, enterMs: 120 },
  phone: { travel: 14, enterMs: 200, rot: 2.5 },
  mascot: { travel: 24, enterMs: 300, rot: -1.5 },
  badge: { travel: 34, enterMs: 380, rot: -5 },
  pill: { travel: 30, enterMs: 420 },
};

export function HeroRackFocus() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const stageTiltRef = useRef<HTMLDivElement>(null);
  const aboutRevealRef = useRef<HTMLDivElement>(null);
  const phoneAnchorRef = useRef<HTMLDivElement>(null);
  const layerOuterRefs = useRef<Map<SocialLayerId, HTMLDivElement>>(new Map());
  const layerParallaxRefs = useRef<Map<SocialLayerId, HTMLDivElement>>(new Map());

  const isDesktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();
  const desktopInteractive = isDesktop && !reduced && !isTouch;
  const [aboutOpen, setAboutOpen] = useState(false);
  const [aboutWordProgress, setAboutWordProgress] = useState(0);
  const hasEnteredRef = useRef(false);

  // Entry animation: run ONCE so hydration/media re-renders never strand layers at opacity 0
  useEffect(() => {
    if (reduced || hasEnteredRef.current) return;
    hasEnteredRef.current = true;
    const layerMap = layerOuterRefs.current;

    const ctx = gsap.context(() => {
      (Object.keys(LAYER_CONFIG) as SocialLayerId[]).forEach((id) => {
        const el = layerMap.get(id);
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: LAYER_CONFIG[id].enterMs / 1000,
            ease: "back.out(1.2)",
            clearProps: "transform,opacity",
          }
        );
      });
    }, wrapperRef);

    return () => {
      (Object.keys(LAYER_CONFIG) as SocialLayerId[]).forEach((id) => {
        const el = layerMap.get(id);
        if (el) {
          el.style.opacity = "1";
          el.style.transform = "";
        }
      });
      ctx.revert();
    };
  }, [reduced]);

  // Mobile scroll drift up to 18 px (no pin, no tilt, no blur)
  useEffect(() => {
    if (reduced || isDesktop || !wrapperRef.current) return;
    const layerMap = layerOuterRefs.current;
    const ctx = gsap.context(() => {
      (Object.keys(LAYER_CONFIG) as SocialLayerId[]).forEach((id) => {
        const el = layerMap.get(id);
        if (!el) return;
        const factor = LAYER_CONFIG[id].travel / 38;
        gsap.to(el, {
          y: Math.round(factor * 18),
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [isDesktop, reduced]);

  // Desktop: pointer tilt (max 5 deg, perspective 1200 px, lerp 0.08) + per-layer parallax
  useEffect(() => {
    if (!desktopInteractive) return;
    const pMap = layerParallaxRefs.current;

    let targetNx = 0;
    let targetNy = 0;
    let curNx = 0;
    let curNy = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetNx = (e.clientX / window.innerWidth) * 2 - 1;
      targetNy = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onLeave = () => {
      targetNx = 0;
      targetNy = 0;
    };

    const tick = () => {
      curNx = lerp(curNx, targetNx, LERP.heroTilt);
      curNy = lerp(curNy, targetNy, LERP.heroTilt);

      if (stageTiltRef.current) {
        const resting = Math.abs(curNx) < 0.001 && Math.abs(curNy) < 0.001;
        stageTiltRef.current.style.transform = resting
          ? "none"
          : `perspective(1200px) rotateX(${(-curNy * 5).toFixed(
              3
            )}deg) rotateY(${(curNx * 5).toFixed(3)}deg)`;
      }

      (Object.keys(LAYER_CONFIG) as SocialLayerId[]).forEach((id) => {
        const node = pMap.get(id);
        if (!node) return;
        const spec = LAYER_CONFIG[id];
        const tx = curNx * spec.travel;
        const ty = curNy * spec.travel;
        const rot = spec.rot ? curNx * spec.rot : 0;
        node.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, 0) rotate(${rot.toFixed(2)}deg)`;
      });

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [desktopInteractive]);

  // Desktop scroll pin (1 extra screen):
  // 0–40%: headline moves up and fades; 30–100%: violet About opens as a circle growing from the Reels phone
  useEffect(() => {
    if (!desktopInteractive) return;

    const pinEl = pinTargetRef.current;
    const headlineEl = headlineRef.current;
    const aboutEl = aboutRevealRef.current;
    if (!pinEl || !headlineEl || !aboutEl) return;

    const getFocalCenter = () => {
      const stageRect = pinEl.getBoundingClientRect();
      const focalEl = phoneAnchorRef.current;
      if (!focalEl) {
        return {
          x: stageRect.width * 0.74,
          y: stageRect.height * 0.5,
          maxR: Math.hypot(stageRect.width, stageRect.height),
        };
      }
      const r = focalEl.getBoundingClientRect();
      const x = r.left - stageRect.left + r.width / 2;
      const y = r.top - stageRect.top + r.height / 2;
      const maxR = Math.max(
        Math.hypot(x, y),
        Math.hypot(stageRect.width - x, y),
        Math.hypot(x, stageRect.height - y),
        Math.hypot(stageRect.width - x, stageRect.height - y)
      );
      return { x, y, maxR: maxR + 24 };
    };

    const ctx = gsap.context(() => {
      let cached = getFocalCenter();
      aboutEl.style.clipPath = `circle(0px at ${cached.x}px ${cached.y}px)`;

      ScrollTrigger.create({
        trigger: pinEl,
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: true,
        refreshPriority: 3,
        invalidateOnRefresh: true,
        onRefresh: () => {
          cached = getFocalCenter();
        },
        onUpdate: (self) => {
          const p = self.progress;
          const hProg = Math.max(0, Math.min(1, p / 0.4));
          headlineEl.style.transform = `translate3d(0, ${(-hProg * 90).toFixed(
            1
          )}px, 0)`;
          headlineEl.style.opacity = `${(1 - hProg).toFixed(3)}`;

          const cProg = Math.max(0, Math.min(1, (p - 0.3) / 0.7));
          const eased = cProg * cProg * (3 - 2 * cProg);
          const radius = eased * cached.maxR;
          aboutEl.style.clipPath = `circle(${radius.toFixed(
            1
          )}px at ${cached.x.toFixed(1)}px ${cached.y.toFixed(1)}px)`;

          const headerReached =
            radius >= Math.hypot(cached.x, Math.max(0, cached.y - 76)) * 0.94;
          const nextTheme = headerReached ? "violet" : "cream";
          if (pinEl.dataset.headerTheme !== nextTheme) {
            pinEl.dataset.headerTheme = nextTheme;
            window.dispatchEvent(new Event("hvd:theme-sync"));
          }

          setAboutOpen((prev) => {
            const shouldOpen = cProg > 0.65;
            return prev === shouldOpen ? prev : shouldOpen;
          });
          setAboutWordProgress(Math.max(0, Math.min(1, (p - 0.42) / 0.54)));
        },
      });
    }, wrapperRef);

    return () => {
      pinEl.dataset.headerTheme = "cream";
      window.dispatchEvent(new Event("hvd:theme-sync"));
      ctx.revert();
    };
  }, [desktopInteractive]);

  return (
    <div ref={wrapperRef} data-hero-pin-wrap className="relative bg-cream">
      <section
        ref={pinTargetRef}
        data-header-theme="cream"
        aria-label="HVD hero"
        className="hvd-poster-grain relative flex min-h-[100svh] w-full items-center overflow-hidden bg-cream pt-[88px] pb-12 lg:pt-[72px] lg:pb-6"
      >
        <div className="hvd-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left columns 1–6: Signature Poster Headline + Subline + Pill CTAs */}
          <div
            ref={headlineRef}
            className="relative z-20 will-change-[transform,opacity] lg:col-start-1 lg:col-end-7 lg:row-start-1"
          >
            {/* Hand-drawn poster ink rays + crisp business eyebrow */}
            <div className="mb-2 flex items-center gap-3">
              <svg
                viewBox="0 0 80 56"
                aria-hidden="true"
                className="hidden h-8 w-11 shrink-0 sm:block"
                fill="none"
              >
                <path
                  d="M14 48 L6 16 M32 42 L34 8 M48 48 L68 24"
                  stroke="#D85A24"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
              <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-charcoal/80 uppercase sm:text-xs">
                Creative Studio · Jaipur · Video, Social &amp; Web
              </p>
            </div>

            <h1 className="font-display text-[clamp(48px,min(8.4vw,15.5vh),128px)] leading-[0.93] tracking-[-0.02em] text-charcoal uppercase">
              <span className="block whitespace-nowrap">{SITE_COPY.hero.line1}</span>
              <span className="relative mt-2 inline-block -rotate-[1.6deg]">
                <span
                  aria-hidden="true"
                  className="hvd-torn-strip absolute inset-0 translate-x-[6px] translate-y-[7px] bg-charcoal"
                />
                <span className="hvd-torn-strip relative block bg-orange px-4 pt-1 pb-2 text-cream sm:px-6">
                  {SITE_COPY.hero.line2}
                </span>
              </span>
            </h1>

            {/* Double violet brush underline */}
            <svg
              viewBox="0 0 420 26"
              aria-hidden="true"
              className="mt-3 h-5 w-[min(100%,340px)]"
              fill="none"
            >
              <path
                d="M8 10 C122 3, 290 3, 412 11"
                stroke="#6844B8"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M42 20 C142 15, 266 15, 378 20"
                stroke="#6844B8"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Subline on ripped cream highlight strip */}
            <div className="mt-4 inline-block -rotate-[0.6deg] border border-charcoal/15 bg-[#FFF9F0] px-4 py-2 shadow-[4px_4px_0_0_rgba(26,26,26,0.12)]">
              <p className="text-base leading-snug font-semibold text-charcoal sm:text-xl md:text-2xl">
                Video shoots. Reels. Branding.{" "}
                <span className="relative inline-block">
                  <span>Websites.</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[4px] rounded-full bg-orange"
                  />
                </span>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
              <MagneticButton
                href="/#work"
                className="border-2 border-charcoal bg-charcoal px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.08em] text-cream uppercase hover:border-orange hover:bg-orange hover:text-black sm:px-7 sm:py-3.5 sm:text-xs"
              >
                {SITE_COPY.hero.primaryCta}
              </MagneticButton>
              <MagneticButton
                href="/#contact"
                className="border-2 border-charcoal bg-cream px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.08em] text-charcoal uppercase hover:bg-charcoal hover:text-cream sm:px-7 sm:py-3.5 sm:text-xs"
              >
                {SITE_COPY.hero.secondaryCta}
              </MagneticButton>
              <a
                href={SITE_COPY.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HVD on Instagram (@user.hvd)"
                title="Instagram @user.hvd"
                className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center gap-2 rounded-full border-2 border-charcoal bg-cream font-mono text-[11px] font-semibold tracking-[0.08em] text-charcoal uppercase transition-[background-color,color,border-color,transform] duration-200 hover:border-orange hover:bg-orange hover:text-black active:scale-[0.97] sm:h-auto sm:w-auto sm:px-5 sm:py-3.5 sm:text-xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                  fill="none"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                </svg>
                <span className="hidden sm:inline">Instagram</span>
              </a>
            </div>

            {/* Trusted by + circular client avatar stack (links to #feedback) */}
            {SITE_COPY.feedback.items.length > 0 && (
              <a
                href="#feedback"
                className="group mt-5 inline-flex flex-wrap items-center gap-3 rounded-full py-1 transition-opacity hover:opacity-85 sm:mt-6"
              >
                <div className="flex items-center">
                  {SITE_COPY.feedback.items.map((client, idx) => (
                    <span
                      key={client.id}
                      style={{ zIndex: SITE_COPY.feedback.items.length - idx }}
                      className={`inline-flex transition-transform duration-200 group-hover:translate-x-[1px] ${
                        idx > 0 ? "-ml-2.5" : ""
                      }`}
                    >
                      <ClientAvatar
                        name={client.author}
                        initials={client.initials}
                        avatar={client.avatar}
                        accentClass={client.accentClass}
                        sizeClass="h-8 w-8 text-[11px] sm:h-9 sm:w-9 sm:text-xs"
                        ringClass="border-2 border-cream shadow-[0_2px_6px_rgba(26,26,26,0.18)]"
                      />
                    </span>
                  ))}
                </div>

                <div className="leading-tight">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-charcoal/70 uppercase">
                    Trusted by
                  </p>
                  <p className="font-sans text-xs font-semibold text-charcoal sm:text-sm">
                    {SITE_COPY.feedback.items.length} creators &amp; brands{" "}
                    <span aria-hidden="true" className="text-orange">
                      ↓
                    </span>
                  </p>
                </div>
              </a>
            )}
          </div>

          {/* Right columns 7–12: Tilted Reels Phone behind + Crisp 3D Harsh in front */}
          <div className="relative z-10 flex justify-center lg:col-start-7 lg:col-end-13 lg:row-start-1 lg:justify-end">
            <div
              ref={stageTiltRef}
              className="relative w-[min(100%,calc((100svh-116px)*1.06))] max-w-[640px] will-change-transform"
              style={{ aspectRatio: "640 / 590" }}
            >
              {/* Layer 1: Torn violet/teal/orange paper scraps + halftone dots */}
              <div
                ref={(node) => {
                  if (node) layerOuterRefs.current.set("scraps", node);
                  else layerOuterRefs.current.delete("scraps");
                }}
                style={{ zIndex: 1 }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) layerParallaxRefs.current.set("scraps", node);
                    else layerParallaxRefs.current.delete("scraps");
                  }}
                  className="h-full w-full will-change-transform"
                >
                  <HeroSocialBackScraps />
                </div>
              </div>

              {/* Layer 2: Interactive tilted Reels Smartphone peeking behind Harsh on the right */}
              <div
                ref={(node) => {
                  if (node) layerOuterRefs.current.set("phone", node);
                  else layerOuterRefs.current.delete("phone");
                }}
                style={{ zIndex: 2 }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) layerParallaxRefs.current.set("phone", node);
                    else layerParallaxRefs.current.delete("phone");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <div
                    ref={phoneAnchorRef}
                    className="absolute top-[2%] right-[2%] w-[42%] rotate-[4.5deg] sm:right-[4%] sm:w-[40%]"
                  >
                    <HeroReelsPhone />
                  </div>
                </div>
              </div>

              {/* Layer 3: 1stpage.png — 3D Harsh stepping forward on the left */}
              <div
                ref={(node) => {
                  if (node) layerOuterRefs.current.set("mascot", node);
                  else layerOuterRefs.current.delete("mascot");
                }}
                style={{ zIndex: 3 }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) layerParallaxRefs.current.set("mascot", node);
                    else layerParallaxRefs.current.delete("mascot");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <div className="absolute bottom-[3%] left-[-2%] aspect-[712/920] h-[93%] sm:left-[0%]">
                    <Image
                      src="/3d/hero-3d.webp"
                      alt="Harshvardhan carrying a cinema camera rig, laptop, and storyboard notes"
                      fill
                      priority
                      sizes="(max-width: 1024px) 62vw, 420px"
                      className="object-contain object-bottom drop-shadow-[0_20px_28px_rgba(26,26,26,0.3)]"
                    />
                  </div>
                </div>
              </div>

              {/* Layer 4: Matte orange Play badge peeking at top-right of the Reels phone */}
              <div
                ref={(node) => {
                  if (node) layerOuterRefs.current.set("badge", node);
                  else layerOuterRefs.current.delete("badge");
                }}
                style={{ zIndex: 4 }}
                className="pointer-events-none absolute inset-0"
              >
                <div
                  ref={(node) => {
                    if (node) layerParallaxRefs.current.set("badge", node);
                    else layerParallaxRefs.current.delete("badge");
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <div className="absolute top-[0%] right-[0%] aspect-square w-[14%] rotate-[10deg] sm:top-[1%] sm:right-[0%] sm:w-[14%]">
                    <Image
                      src="/hero/hero-play-badge.webp"
                      alt=""
                      aria-hidden="true"
                      fill
                      priority
                      sizes="110px"
                      className="object-contain drop-shadow-[0_10px_18px_rgba(26,26,26,0.3)]"
                    />
                  </div>
                </div>
              </div>

              {/* Layer 5: Confirmed @user.hvd handle pill */}
              <div
                ref={(node) => {
                  if (node) layerOuterRefs.current.set("pill", node);
                  else layerOuterRefs.current.delete("pill");
                }}
                style={{ zIndex: 5 }}
                className="pointer-events-none absolute inset-x-0 bottom-[0%] flex justify-center"
              >
                <div
                  ref={(node) => {
                    if (node) layerParallaxRefs.current.set("pill", node);
                    else layerParallaxRefs.current.delete("pill");
                  }}
                  className="pointer-events-auto will-change-transform"
                >
                  <a
                    href={SITE_COPY.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-cream px-4 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-charcoal shadow-[4px_4px_0_0_rgba(26,26,26,0.22)] transition-colors hover:bg-charcoal hover:text-cream"
                  >
                    <span className="h-2 w-2 rounded-full bg-orange" />
                    <span>@user.hvd</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop scroll transition: violet About opens as a circle growing from the Reels phone centre */}
        {desktopInteractive && (
          <div
            ref={aboutRevealRef}
            className={`absolute inset-0 z-30 flex items-center bg-violet ${
              aboutOpen ? "pointer-events-auto" : "pointer-events-none"
            }`}
            style={{ clipPath: "circle(0px at 74% 50%)" }}
          >
            <div className="w-full">
              <AboutSection
                wordRevealProgress={aboutWordProgress}
                nestedInHero
                isActive={aboutOpen}
              />
            </div>
          </div>
        )}
      </section>

      {/* Mobile, touch & reduced motion: About sits normally right below Hero */}
      {!desktopInteractive && <AboutSection />}
    </div>
  );
}
