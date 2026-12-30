"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_COPY } from "@/content/site";
import { ClientAvatar } from "@/components/ui/ClientAvatar";
import { EASE_MAIN_GSAP, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function FeedbackSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const swipeTrackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const hasToggledRef = useRef(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [showMore, setShowMore] = useState(false);

  const items = SITE_COPY.feedback.items;
  const INITIAL_COUNT = 8;
  const primaryItems = items.slice(0, INITIAL_COUNT);
  const extraItems = items.slice(INITIAL_COUNT);
  const mobileItems = showMore ? items : primaryItems;

  useEffect(() => {
    if (items.length === 0) return;
    const el = listRef.current;
    if (!el || prefersReducedMotion()) return;
    const bubbles = el.querySelectorAll<HTMLElement>("[data-bubble]");
    if (bubbles.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bubbles,
        { opacity: 0, y: 20, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: EASE_MAIN_GSAP,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [items.length]);

  // Tactile staggered pop-in + full ScrollTrigger/Lenis re-sync whenever Feedback expands or collapses
  useEffect(() => {
    if (!hasToggledRef.current) return;

    const syncLayout = () => {
      window.__hvdLenis?.resize();
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("hvd:theme-sync"));
    };

    const rafId = window.requestAnimationFrame(syncLayout);
    const timerId = window.setTimeout(syncLayout, 140);

    let tween: gsap.core.Tween | null = null;
    if (showMore && moreRef.current && !prefersReducedMotion()) {
      const cards =
        moreRef.current.querySelectorAll<HTMLElement>("[data-more-bubble]");
      if (cards.length > 0) {
        tween = gsap.fromTo(
          cards,
          { opacity: 0, y: 28, rotate: -1.5, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.075,
            ease: "back.out(1.25)",
            clearProps: "transform,opacity",
          }
        );
      }
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      tween?.kill();
    };
  }, [showMore]);

  useEffect(() => {
    const track = swipeTrackRef.current;
    if (!track) return;
    let rafId = 0;

    const sync = () => {
      const left = track.scrollLeft;
      let best = 0;
      let bestDist = Infinity;
      mobileItems.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;
        const d = Math.abs(el.offsetLeft - left);
        if (d < bestDist) {
          bestDist = d;
          best = idx;
        }
      });
      setActiveIdx((prev) => (prev === best ? prev : best));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(sync);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", onScroll);
    };
  }, [mobileItems]);

  if (items.length === 0) {
    return null;
  }

  const jumpTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(mobileItems.length - 1, idx));
    setActiveIdx(clamped);
    const track = swipeTrackRef.current;
    const card = cardRefs.current[clamped];
    if (track && card) {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  };

  const handleToggleMore = (isMobile = false) => {
    hasToggledRef.current = true;
    if (!showMore) {
      setShowMore(true);
      if (isMobile) {
        window.requestAnimationFrame(() => {
          window.setTimeout(() => jumpTo(INITIAL_COUNT), 60);
        });
      }
    } else {
      setShowMore(false);
      if (isMobile) {
        setActiveIdx(0);
        swipeTrackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
      }
      const feedbackEl = document.getElementById("feedback");
      if (feedbackEl) {
        if (window.__hvdLenis && !prefersReducedMotion()) {
          window.__hvdLenis.scrollTo(feedbackEl, { offset: 0 });
        } else {
          feedbackEl.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "start",
          });
        }
      }
    }
  };

  const renderCard = (
    item: (typeof items)[number],
    extraProps?: Record<string, string>
  ) => (
    <article
      key={item.id}
      {...extraProps}
      className="group flex flex-col justify-between rounded-[20px] border-2 border-charcoal bg-cream p-5 text-charcoal shadow-[6px_6px_0_0_#1A1A1A] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
    >
      <div>
        <a
          href={item.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex max-w-full items-center gap-3 transition-opacity hover:opacity-80"
        >
          <ClientAvatar
            name={item.author}
            initials={item.initials}
            avatar={item.avatar}
            accentClass={item.accentClass}
            sizeClass="h-10 w-10 text-xs"
          />
          <div className="min-w-0">
            <p className="truncate font-mono text-xs font-bold tracking-[0.02em] text-charcoal">
              {item.author}
            </p>
            <p className="truncate font-mono text-[10px] tracking-[0.06em] text-charcoal/60 uppercase">
              {item.company ? item.company : "Instagram ↗"}
            </p>
          </div>
        </a>

        <p className="mt-4 text-[13.5px] leading-relaxed font-medium text-charcoal/90">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <a
        href={item.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 self-start border-b border-charcoal/40 pb-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-charcoal/75 uppercase transition-colors hover:border-orange hover:text-orange"
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="h-3 w-3 shrink-0"
          fill="none"
        >
          <rect
            x="2"
            y="2"
            width="12"
            height="12"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="8"
            cy="8"
            r="2.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        <span>View Profile</span>
        <span aria-hidden="true">↗</span>
      </a>
    </article>
  );

  return (
    <section
      id="feedback"
      data-header-theme="teal"
      aria-labelledby="feedback-heading"
      className="hvd-poster-grain on-dark relative overflow-hidden scroll-mt-[72px] bg-teal pt-[92px] pb-14 text-cream lg:pt-[92px] lg:pb-16"
    >
      <div className="hvd-container">
        {/* Heading + interactive Instagram client avatar strip + 3D pointing sticker */}
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="hvd-mono-label text-cream/85">
              {SITE_COPY.feedback.eyebrow}
            </p>
            <h2
              id="feedback-heading"
              className="hvd-display-section mt-2 text-cream"
            >
              {SITE_COPY.feedback.heading}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center">
                {primaryItems.map((client, idx) => (
                  <a
                    key={client.id}
                    href={client.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${client.author} on Instagram`}
                    style={{ zIndex: primaryItems.length - idx }}
                    className={`relative inline-flex transition-transform duration-200 hover:z-30 hover:-translate-y-1 ${
                      idx > 0 ? "-ml-2" : ""
                    }`}
                  >
                    <ClientAvatar
                      name={client.author}
                      initials={client.initials}
                      avatar={client.avatar}
                      accentClass={client.accentClass}
                      sizeClass="h-9 w-9 text-xs"
                      ringClass="border-2 border-cream shadow-[0_3px_8px_rgba(26,26,26,0.28)]"
                    />
                  </a>
                ))}
                {extraItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleToggleMore(false)}
                    aria-label="Show more client reviews"
                    className="relative z-0 -ml-2 inline-flex h-9 cursor-pointer items-center justify-center rounded-full border-2 border-cream bg-charcoal px-3 font-mono text-[10px] font-bold tracking-[0.04em] text-cream uppercase shadow-[0_3px_8px_rgba(26,26,26,0.28)] transition-transform hover:-translate-y-1"
                  >
                    More
                  </button>
                )}
              </div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-cream/85 uppercase">
                Trusted by 200+ creators
              </span>
            </div>
          </div>

          {/* 3D sticker grinning and pointing straight down at the review cards */}
          <div className="relative z-10 mx-auto -mb-6 aspect-[507/760] h-[250px] shrink-0 sm:h-[280px] lg:mx-0 lg:mr-2 lg:-mb-12 lg:h-[clamp(260px,38vh,350px)]">
            <Image
              src="/3d/feedback-3d.webp"
              alt="Harshvardhan pointing down to client reviews"
              fill
              sizes="(max-width: 1024px) 200px, 250px"
              className="object-contain object-bottom drop-shadow-[0_16px_26px_rgba(26,26,26,0.36)]"
            />
          </div>
        </div>

        {/* Desktop & tablet (md+): crisp 4×2 grid for first 8 clients */}
        <div
          ref={listRef}
          className="mt-8 hidden gap-4 md:grid md:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5"
        >
          {primaryItems.map((item) => renderCard(item, { "data-bubble": "" }))}
        </div>

        {/* Desktop & tablet: expandable 4×2 bonus reel of extra client reviews */}
        {extraItems.length > 0 && showMore && (
          <div
            ref={moreRef}
            className="mt-5 hidden gap-4 border-t-2 border-dashed border-cream/35 pt-6 md:grid md:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          >
            {extraItems.map((item) =>
              renderCard(item, { "data-more-bubble": "" })
            )}
          </div>
        )}

        {/* Clean Load More button (desktop & tablet) */}
        {extraItems.length > 0 && (
          <div className="mt-8 hidden justify-center md:flex">
            <button
              type="button"
              onClick={() => handleToggleMore(false)}
              aria-expanded={showMore}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-charcoal px-7 py-3 font-mono text-xs font-bold tracking-[0.08em] uppercase shadow-[4px_4px_0_0_#1A1A1A] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0 ${
                showMore
                  ? "bg-charcoal text-cream"
                  : "bg-orange text-black"
              }`}
            >
              <span>{showMore ? "Show less" : "Many more"}</span>
              <span aria-hidden="true">{showMore ? "↑" : "↓"}</span>
            </button>
          </div>
        )}

        {/* Mobile (< md): full-bleed horizontal swipe carousel with load more trigger */}
        <div className="mt-6 md:hidden">
          <div className="mb-3 flex items-center justify-between gap-2">
            {extraItems.length > 0 ? (
              <button
                type="button"
                onClick={() => handleToggleMore(true)}
                aria-expanded={showMore}
                className="inline-flex h-9 items-center gap-1 rounded-full border-2 border-charcoal bg-orange px-3.5 font-mono text-[10px] font-bold tracking-[0.06em] text-black uppercase shadow-[2px_2px_0_0_#1A1A1A]"
              >
                <span>{showMore ? "Show Less ↑" : "Many More ↓"}</span>
              </button>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => jumpTo(activeIdx - 1)}
                disabled={activeIdx === 0}
                aria-label="Previous client review"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-cream bg-teal font-mono text-sm text-cream disabled:opacity-40"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => jumpTo(activeIdx + 1)}
                disabled={activeIdx >= mobileItems.length - 1}
                aria-label="Next client review"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-cream bg-cream font-mono text-sm text-teal disabled:opacity-40"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={swipeTrackRef}
            className="hvd-no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 scroll-pl-5"
          >
            {mobileItems.map((item, idx) => (
              <article
                key={item.id}
                ref={(node) => {
                  cardRefs.current[idx] = node;
                }}
                className="flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col justify-between rounded-[20px] border-2 border-charcoal bg-cream p-5 text-charcoal shadow-[6px_6px_0_0_#1A1A1A]"
              >
                <div>
                  <a
                    href={item.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center gap-3"
                  >
                    <ClientAvatar
                      name={item.author}
                      initials={item.initials}
                      avatar={item.avatar}
                      accentClass={item.accentClass}
                      sizeClass="h-10 w-10 text-xs"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-mono text-xs font-bold text-charcoal">
                        {item.author}
                      </p>
                      <p className="truncate font-mono text-[10px] tracking-[0.06em] text-charcoal/60 uppercase">
                        {item.company ? item.company : "Instagram ↗"}
                      </p>
                    </div>
                  </a>

                  <p className="mt-4 text-[13.5px] leading-relaxed font-medium text-charcoal/90">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 self-start border-b border-charcoal/40 pb-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-charcoal/75 uppercase"
                >
                  <span>View Profile ↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
