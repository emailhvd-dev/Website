"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/content/projects";
import { SITE_COPY } from "@/content/site";
import {
  useIsDesktop,
  useIsTouchDevice,
  usePrefersReducedMotion,
} from "@/lib/useMedia";

gsap.registerPlugin(ScrollTrigger);

type FilterOption = "All" | ProjectCategory;

const CARD_PILL_STYLES = [
  "bg-orange text-black", // 01 — Burnt tangerine (black text per contrast rule)
  "bg-teal text-cream", // 02 — Teal
  "bg-violet text-cream", // 03 — Violet
  "bg-cobalt text-cream", // 04 — Cobalt
];

export function WorkGrid() {
  const router = useRouter();
  const isDesktop = useIsDesktop();
  const isTouch = useIsTouchDevice();
  const reduced = usePrefersReducedMotion();
  const useScrollStack = isDesktop && !isTouch && !reduced;

  const [filter, setFilter] = useState<FilterOption>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingProject, setPlayingProject] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const didDragRef = useRef(false);
  const posRef = useRef(0);
  const prevScrollProgRef = useRef(0);
  const posTweenRef = useRef<gsap.core.Tween | null>(null);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const deckCardRefs = useRef<(HTMLElement | null)[]>([]);
  const swipeTrackRef = useRef<HTMLDivElement>(null);
  const swipeCardRefs = useRef<(HTMLElement | null)[]>([]);

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const count = visibleProjects.length;
  const safeActive = Math.min(activeIndex, Math.max(0, count - 1));

  // Apply continuous card-slides-right-to-left-over-stack transforms for pos in [0, count - 1]
  const applyDeckPosition = useCallback(
    (rawPos: number) => {
      const maxPos = Math.max(0, count - 1);
      const pos = Math.max(0, Math.min(maxPos, rawPos));
      posRef.current = pos;

      for (let i = 0; i < count; i++) {
        const el = deckCardRefs.current[i];
        if (!el) continue;

        if (i === 0) {
          // Base card anchors at 0; gently tucks back as cards stack over it
          const buried = Math.max(0, Math.min(2, pos));
          const scale = 1 - buried * 0.04;
          const xPx = -buried * 14;
          const opacity = Math.max(0.55, 1 - buried * 0.16);
          el.style.transform = `translate3d(${xPx.toFixed(1)}px, 0, 0) scale(${scale.toFixed(
            3
          )})`;
          el.style.opacity = opacity.toFixed(3);
          continue;
        }

        // delta = 1 -> waiting one slot to the right (peeking gallery)
        // delta = 0 -> landed squarely on top of the stack at x=0
        // delta < 0 -> covered by later cards, neatly tucked beneath
        const delta = i - pos;

        if (delta >= 0) {
          const xPct = delta * 105;
          const rotDeg = Math.min(3.5, delta * 2.2);
          el.style.transform = `translate3d(${xPct.toFixed(2)}%, 0, 0) rotate(${rotDeg.toFixed(
            2
          )}deg)`;
          el.style.opacity = "1";
        } else {
          const buried = Math.min(2, -delta);
          const scale = 1 - buried * 0.04;
          const xPx = -buried * 14;
          const opacity = Math.max(0.55, 1 - buried * 0.16);
          el.style.transform = `translate3d(${xPx.toFixed(1)}px, 0, 0) scale(${scale.toFixed(
            3
          )})`;
          el.style.opacity = opacity.toFixed(3);
        }
      }

      const nextActive = Math.min(maxPos, Math.max(0, Math.round(pos)));
      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
    },
    [count]
  );

  const animateDeckTo = useCallback(
    (targetRaw: number, duration = 0.45) => {
      const maxPos = Math.max(0, count - 1);
      const target = Math.max(0, Math.min(maxPos, targetRaw));
      posTweenRef.current?.kill();
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
        wheelSnapTimerRef.current = null;
      }
      const proxy = { val: posRef.current };
      posTweenRef.current = gsap.to(proxy, {
        val: target,
        duration,
        ease: "power3.out",
        onUpdate: () => applyDeckPosition(proxy.val),
        onComplete: () => {
          posTweenRef.current = null;
        },
      });
    },
    [count, applyDeckPosition]
  );

  // Desktop: short pin forces ONLY the first 2 cards (Card 1 -> Card 2), then unpins straight down to #process
  useEffect(() => {
    if (!useScrollStack || !sectionRef.current) {
      stRef.current = null;
      return;
    }

    const section = sectionRef.current;
    const forcedMax = Math.min(1, Math.max(0, count - 1));
    posTweenRef.current?.kill();
    prevScrollProgRef.current = 0;
    applyDeckPosition(0);

    if (count <= 1) {
      return;
    }

    const ctx = gsap.context(() => {
      stRef.current = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=85%",
        pin: true,
        scrub: 0.4,
        refreshPriority: 2,
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          prevScrollProgRef.current = self.progress;
          applyDeckPosition(posRef.current);
        },
        onUpdate: (self) => {
          const delta = (self.progress - prevScrollProgRef.current) * forcedMax;
          prevScrollProgRef.current = self.progress;
          if (Math.abs(delta) > 0.0001) {
            posTweenRef.current?.kill();
            applyDeckPosition(posRef.current + delta);
          }
        },
      });
    }, section);

    const rafRefresh = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafRefresh);
      posTweenRef.current?.kill();
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
        wheelSnapTimerRef.current = null;
      }
      stRef.current = null;
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [useScrollStack, count, filter, applyDeckPosition]);

  // Desktop: horizontal trackpad / shift+wheel + mouse swipe drag freely browse ALL cards (0..count-1)
  useEffect(() => {
    if (!useScrollStack || count <= 1) return;
    const section = sectionRef.current;
    const deck = deckRef.current;
    if (!section || !deck) return;
    const maxPos = count - 1;

    const onWheel = (e: WheelEvent) => {
      const isHorizontal =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2;
      const isShiftWheel = e.shiftKey && Math.abs(e.deltaY) > 2;
      if (!isHorizontal && !isShiftWheel) return;

      const rect = section.getBoundingClientRect();
      if (rect.bottom < 80 || rect.top > window.innerHeight - 80) return;

      const rawDelta = isHorizontal ? e.deltaX : e.deltaY;
      if (rawDelta < 0 && posRef.current <= 0.001) return;
      if (rawDelta > 0 && posRef.current >= maxPos - 0.001) return;

      e.preventDefault();
      posTweenRef.current?.kill();
      applyDeckPosition(posRef.current + rawDelta / 300);

      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      wheelSnapTimerRef.current = window.setTimeout(() => {
        wheelSnapTimerRef.current = null;
        animateDeckTo(Math.round(posRef.current), 0.32);
      }, 140);
    };

    let activeDrag = false;
    let startX = 0;
    let startPos = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      activeDrag = true;
      didDragRef.current = false;
      startX = e.clientX;
      startPos = posRef.current;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!activeDrag) return;
      const dx = e.clientX - startX;
      if (!didDragRef.current && Math.abs(dx) < 6) return;
      didDragRef.current = true;
      posTweenRef.current?.kill();
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
        wheelSnapTimerRef.current = null;
      }
      applyDeckPosition(startPos + -dx / 340);
    };

    const endDrag = () => {
      if (!activeDrag) return;
      activeDrag = false;
      if (didDragRef.current) {
        animateDeckTo(Math.round(posRef.current), 0.38);
        window.setTimeout(() => {
          didDragRef.current = false;
        }, 0);
      }
    };

    section.addEventListener("wheel", onWheel, { passive: false });
    deck.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    return () => {
      section.removeEventListener("wheel", onWheel);
      deck.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
  }, [useScrollStack, count, filter, applyDeckPosition, animateDeckTo]);

  // Mobile/touch swipe active-index sync
  useEffect(() => {
    if (useScrollStack) return;
    const track = swipeTrackRef.current;
    if (!track) return;
    let rafId = 0;

    const sync = () => {
      const left = track.scrollLeft;
      let best = 0;
      let bestDist = Infinity;
      visibleProjects.forEach((_, idx) => {
        const el = swipeCardRefs.current[idx];
        if (!el) return;
        const d = Math.abs(el.offsetLeft - left);
        if (d < bestDist) {
          bestDist = d;
          best = idx;
        }
      });
      setActiveIndex((prev) => (prev === best ? prev : best));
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
  }, [useScrollStack, visibleProjects]);

  const jumpToCard = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(count - 1, index));

      if (useScrollStack) {
        animateDeckTo(clamped, 0.45);
        return;
      }

      setActiveIndex(clamped);
      const track = swipeTrackRef.current;
      const card = swipeCardRefs.current[clamped];
      if (track && card) {
        track.scrollTo({
          left: card.offsetLeft,
          behavior: reduced ? "auto" : "smooth",
        });
      }
    },
    [count, useScrollStack, reduced, animateDeckTo]
  );

  const handleFilterChange = (next: FilterOption) => {
    if (next === filter) return;
    posTweenRef.current?.kill();
    posRef.current = 0;
    prevScrollProgRef.current = 0;
    setFilter(next);
    setActiveIndex(0);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (swipeTrackRef.current) {
        swipeTrackRef.current.scrollTo({ left: 0, behavior: "auto" });
      }
    }, 60);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (count <= 1) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      jumpToCard(safeActive + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      jumpToCard(safeActive - 1);
    }
  };

  // Close reel modal on Escape and lock background scroll while open
  useEffect(() => {
    if (!playingProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__hvdLenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlayingProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__hvdLenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [playingProject]);

  const navigateToProject = (
    e: React.MouseEvent<HTMLElement>,
    project: Project
  ) => {
    if (didDragRef.current) {
      e.preventDefault();
      return;
    }
    if (project.driveId) {
      e.preventDefault();
      setPlayingProject(project);
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    const href = `/work/${project.slug}`;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void | Promise<void>) => {
        finished: Promise<void>;
      };
    };

    if (!reduced && typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => {
        router.push(href);
      });
    } else {
      router.push(href);
    }
  };

  const formatNum = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="work"
      data-header-theme="cream"
      aria-labelledby="work-heading"
      onKeyDown={handleKeyDown}
      className="relative flex min-h-[100svh] items-center overflow-hidden scroll-mt-[72px] bg-cream pt-[88px] pb-10 text-charcoal lg:h-[100svh] lg:min-h-[600px] lg:pt-[76px] lg:pb-6"
    >
      {/* Decorative right-edge brand color dot stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-5 hidden flex-col gap-2.5 xl:flex"
      >
        <span className="h-4 w-4 rounded-full bg-orange" />
        <span className="h-4 w-4 rounded-full bg-violet" />
        <span className="h-4 w-4 rounded-full bg-charcoal" />
        <span className="h-4 w-4 rounded-full bg-teal" />
        <span className="h-4 w-4 rounded-full bg-cobalt" />
      </div>

      <div className="hvd-container">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left column (cols 1–4): Stacked Display Title + 3D reaction sticker filling the open gap */}
          <div className="relative lg:col-span-4">
            <div className="flex items-end justify-between gap-2">
              <div>
                <p className="hvd-mono-label text-charcoal/70">
                  {SITE_COPY.work.eyebrow}
                </p>

                <h2
                  id="work-heading"
                  className="hvd-display-section mt-2 text-charcoal leading-[0.9]"
                >
                  <span className="block lg:block">
                    <span className="mr-2 inline-block lg:mr-0 lg:block">Less</span>
                    <span className="inline-block lg:block">talk.</span>
                  </span>
                  <span className="block lg:block">
                    <span
                      className="mr-2 inline-block text-orange lg:mr-0 lg:block"
                      style={{ textShadow: "3px 3px 0 #1A1A1A" }}
                    >
                      More
                    </span>
                    <span className="inline-flex items-baseline gap-2">
                      <span>work</span>
                      <span
                        aria-hidden="true"
                        className="inline-block h-[0.17em] w-[0.17em] bg-orange"
                      />
                    </span>
                  </span>
                </h2>
              </div>

              {/* 3D excited reaction sticker tucked cleanly into the open space beside the heading */}
              <div className="relative aspect-[460/700] h-[112px] shrink-0 sm:h-[135px] lg:mb-2 lg:h-[clamp(145px,24vh,210px)]">
                <Image
                  src="/3d/work-3d.webp"
                  alt="Harshvardhan reacting excitedly to HVD work"
                  fill
                  sizes="(max-width: 1024px) 100px, 150px"
                  className="object-contain object-bottom drop-shadow-[0_12px_18px_rgba(26,26,26,0.24)]"
                />
              </div>
            </div>

            <p className="mt-3 max-w-[30ch] text-base leading-snug text-charcoal/80 md:text-lg">
              A glance at the campaigns, reels and builds we’ve shaped to stand out.
            </p>

            {/* Overlapping circular thumbnail selector */}
            <div
              role="tablist"
              aria-label="Select featured project"
              className="mt-4 flex items-center"
            >
              {visibleProjects.map((project, idx) => {
                const isActive = idx === safeActive;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${project.title}`}
                    onClick={() => jumpToCard(idx)}
                    style={{ zIndex: isActive ? 20 : count - idx }}
                    className={`relative h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 bg-charcoal transition-transform duration-200 focus-visible:z-30 sm:h-10 sm:w-10 ${
                      idx > 0 ? "-ml-2" : ""
                    } ${
                      isActive
                        ? "scale-110 border-orange ring-2 ring-orange/40"
                        : "border-cream opacity-85 hover:scale-105 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={project.thumbnail}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>

            {/* 01 / 04 counter + prev/next controls */}
            <div className="mt-3.5 flex items-center gap-4">
              <p className="font-mono text-sm font-semibold tracking-[0.06em] tabular-nums">
                <span className="text-orange">{formatNum(safeActive + 1)}</span>
                <span className="text-charcoal/55">
                  {" "}
                  / {formatNum(count)}
                </span>
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpToCard(safeActive - 1)}
                  disabled={safeActive === 0}
                  aria-label="Previous project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-charcoal bg-cream font-mono text-sm text-charcoal transition-colors hover:bg-charcoal hover:text-cream disabled:opacity-35"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => jumpToCard(safeActive + 1)}
                  disabled={safeActive >= count - 1}
                  aria-label="Next project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-charcoal bg-cream font-mono text-sm text-charcoal transition-colors hover:bg-charcoal hover:text-cream disabled:opacity-35"
                >
                  →
                </button>
              </div>
            </div>

            {/* Compact category filter pills (always visible above fold!) */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="mt-4 flex flex-wrap gap-2"
            >
              {SITE_COPY.work.filters.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleFilterChange(option)}
                    className={`rounded-full border border-charcoal px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                      active
                        ? "bg-charcoal text-cream"
                        : "bg-transparent text-charcoal hover:bg-charcoal/10"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column (cols 5–12): Desktop Scroll-Driven Over-the-Stack Deck / Mobile Horizontal Swipe */}
          <div className="min-w-0 lg:col-span-8">
            {useScrollStack ? (
              <div
                ref={deckRef}
                onDragStart={(e) => e.preventDefault()}
                aria-label="Featured projects deck — scroll, drag left or right, or use arrow keys"
                className="relative h-[min(70vh,520px)] w-full cursor-grab select-none active:cursor-grabbing"
              >
                {visibleProjects.map((project, idx) => {
                  const isActive = idx === safeActive;
                  const pillStyle =
                    CARD_PILL_STYLES[idx % CARD_PILL_STYLES.length];

                  return (
                    <article
                      key={project.slug}
                      ref={(node) => {
                        deckCardRefs.current[idx] = node;
                      }}
                      onClick={() => {
                        if (didDragRef.current) return;
                        if (!isActive) {
                          jumpToCard(idx);
                        } else if (project.driveId) {
                          setPlayingProject(project);
                        }
                      }}
                      style={{
                        zIndex: idx + 1,
                        transform:
                          idx === 0
                            ? "translate3d(0, 0, 0)"
                            : `translate3d(${idx * 105}%, 0, 0) rotate(${Math.min(
                                3.5,
                                idx * 2.2
                              )}deg)`,
                        viewTransitionName: `work-${project.slug}`,
                      }}
                      className={`absolute top-0 left-0 aspect-[3/4.05] h-full overflow-hidden rounded-[22px] border-2 border-charcoal bg-charcoal shadow-[9px_9px_0_0_#1A1A1A] will-change-transform ${
                        isActive && project.driveId
                          ? "cursor-pointer"
                          : isActive
                            ? ""
                            : "cursor-pointer"
                      }`}
                    >
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        priority={idx < 3}
                        sizes="(max-width: 1440px) 32vw, 390px"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
                        draggable={false}
                      />

                      {project.driveId && isActive && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-[40%] left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-charcoal bg-orange text-black shadow-[4px_4px_0_0_#1A1A1A] transition-transform duration-200"
                        >
                          <svg viewBox="0 0 16 16" className="ml-0.5 h-6 w-6 fill-current">
                            <path d="M4 2.5l9 5.5-9 5.5V2.5z" />
                          </svg>
                        </span>
                      )}

                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-black/88 via-black/45 to-transparent transition-opacity duration-300 ${
                          isActive ? "opacity-100" : "opacity-70"
                        }`}
                      />

                      <a
                        href={`/work/${project.slug}`}
                        data-cursor={project.driveId ? "PLAY" : "VIEW"}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateToProject(e, project);
                        }}
                        className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.04em] shadow-[3px_3px_0_0_rgba(26,26,26,0.45)] transition-transform duration-200 hover:scale-105 ${pillStyle}`}
                      >
                        {project.driveId ? (
                          <svg
                            viewBox="0 0 16 16"
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0 fill-current"
                          >
                            <path d="M4 2.5l9 5.5-9 5.5V2.5z" />
                          </svg>
                        ) : (
                          <svg
                            viewBox="0 0 16 16"
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="2"
                              width="12"
                              height="12"
                              rx="3.5"
                              stroke="currentColor"
                              strokeWidth="1.6"
                            />
                            <circle
                              cx="8"
                              cy="8"
                              r="2.6"
                              stroke="currentColor"
                              strokeWidth="1.6"
                            />
                          </svg>
                        )}
                        <span>{project.driveId ? "Play Reel" : "See It Live"}</span>
                        {!project.driveId && <span aria-hidden="true">↗</span>}
                      </a>

                      <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-cream/92 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-charcoal uppercase">
                        {project.tag ?? project.category}
                      </span>

                      <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-cream">
                        <h3 className="font-display text-3xl leading-[0.95] text-cream uppercase xl:text-4xl">
                          {project.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-snug text-cream/85">
                          {project.description}
                        </p>
                        <a
                          href={`/work/${project.slug}`}
                          data-cursor={project.driveId ? "PLAY" : "VIEW"}
                          onClick={(e) => {
                            e.stopPropagation();
                            navigateToProject(e, project);
                          }}
                          className="mt-4 inline-flex items-center gap-1.5 border-b-2 border-cream pb-0.5 font-mono text-xs font-semibold tracking-[0.06em] text-cream uppercase transition-opacity hover:opacity-80"
                        >
                          <span>{project.driveId ? "Watch Reel" : "View Project"}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              /* Mobile / touch / reduced motion: full-bleed edge-to-edge swipe carousel */
              <div
                ref={swipeTrackRef}
                className="hvd-no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pt-2 pb-5 scroll-pl-5 sm:mx-0 sm:px-0 sm:scroll-pl-0 sm:gap-5"
              >
                {visibleProjects.map((project, idx) => {
                  const pillStyle =
                    CARD_PILL_STYLES[idx % CARD_PILL_STYLES.length];
                  return (
                    <article
                      key={project.slug}
                      ref={(node) => {
                        swipeCardRefs.current[idx] = node;
                      }}
                      onClick={() => {
                        if (project.driveId) setPlayingProject(project);
                      }}
                      className={`relative aspect-[3/3.85] w-[78vw] max-w-[310px] shrink-0 snap-start overflow-hidden rounded-[22px] border-2 border-charcoal bg-charcoal shadow-[7px_7px_0_0_#1A1A1A] sm:aspect-[3/4.05] sm:w-[46%] sm:max-w-none ${
                        project.driveId ? "cursor-pointer" : ""
                      }`}
                    >
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 78vw, 44vw"
                        className="object-cover"
                      />
                      {project.driveId && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-[40%] left-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-charcoal bg-orange text-black shadow-[3px_3px_0_0_#1A1A1A]"
                        >
                          <svg viewBox="0 0 16 16" className="ml-0.5 h-5 w-5 fill-current">
                            <path d="M4 2.5l9 5.5-9 5.5V2.5z" />
                          </svg>
                        </span>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/90 via-black/48 to-transparent"
                      />
                      <a
                        href={`/work/${project.slug}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateToProject(e, project);
                        }}
                        className={`absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold shadow-[3px_3px_0_0_rgba(26,26,26,0.45)] sm:top-4 sm:left-4 sm:px-3.5 sm:text-[11px] ${pillStyle}`}
                      >
                        <span>{project.driveId ? "▶ Play Reel" : "See It Live ↗"}</span>
                      </a>
                      <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full bg-cream/92 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-charcoal uppercase sm:top-4 sm:right-4">
                        {project.tag ?? project.category}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 z-10 p-4.5 text-cream sm:p-5">
                        <h3 className="font-display text-[1.75rem] leading-[0.94] text-cream uppercase sm:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-[13px] leading-snug text-cream/88 sm:line-clamp-2 sm:text-sm">
                          {project.description}
                        </p>
                        <a
                          href={`/work/${project.slug}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            navigateToProject(e, project);
                          }}
                          className="mt-3 inline-flex items-center gap-1.5 border-b-2 border-cream pb-0.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-cream uppercase sm:text-xs"
                        >
                          <span>{project.driveId ? "Watch Reel" : "View Project"}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Inline 9:16 Reel Player Modal — watch any project straight from #work */}
      {playingProject?.driveId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={playingProject.title}
          onClick={() => setPlayingProject(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[420px] flex-col overflow-hidden rounded-[22px] border-2 border-cream bg-charcoal shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-cream/20 px-4 py-3 text-cream">
              <div className="min-w-0">
                <p className="truncate font-display text-xl leading-none uppercase">
                  {playingProject.title}
                </p>
                <a
                  href={`https://drive.google.com/file/d/${playingProject.driveId}/view`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] tracking-[0.08em] text-orange uppercase hover:underline"
                >
                  Open in Drive ↗
                </a>
              </div>
              <button
                type="button"
                onClick={() => setPlayingProject(null)}
                aria-label="Close video player"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-cream font-mono text-sm font-bold text-cream hover:bg-cream hover:text-charcoal"
              >
                ×
              </button>
            </div>

            <div className="relative aspect-[9/16] max-h-[78vh] w-full bg-black">
              <iframe
                src={`https://drive.google.com/file/d/${playingProject.driveId}/preview`}
                title={playingProject.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
