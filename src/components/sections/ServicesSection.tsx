"use client";

import { useState } from "react";
import Image from "next/image";
import { SITE_COPY } from "@/content/site";
import { ServiceArt } from "@/components/sections/services/ServiceArt";
import { usePrefersReducedMotion } from "@/lib/useMedia";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const reduced = usePrefersReducedMotion();

  const items = SITE_COPY.services.items;
  const activeService = items[activeIndex];

  const handleDesktopKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(items.length - 1);
    }
  };

  return (
    <section
      id="services"
      data-header-theme="cream"
      aria-labelledby="services-heading"
      className="relative flex min-h-[100svh] items-center scroll-mt-[72px] bg-cream pt-[92px] pb-12 text-charcoal lg:pt-[80px] lg:pb-6"
    >
      <div className="hvd-container flex flex-col gap-4 lg:gap-5">
        {/* Compact single-band heading using shared .hvd-display-section scale */}
        <div className="flex flex-col gap-2 border-b-2 border-charcoal pb-3">
          <p className="hvd-mono-label text-charcoal/75">
            {SITE_COPY.services.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="hvd-display-section text-charcoal"
          >
            {SITE_COPY.services.heading}
          </h2>
        </div>

        {/* Desktop (lg+): ALL 8 numbered rows + open borderless preview fit in ONE view */}
        <div className="hidden items-start gap-6 lg:grid lg:grid-cols-12 xl:gap-8">
          <div
            role="tablist"
            aria-label="HVD services"
            aria-orientation="vertical"
            onKeyDown={handleDesktopKeyDown}
            className="self-start divide-y divide-charcoal/20 border-b-2 border-charcoal lg:col-span-7"
          >
            {items.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.number}
                  id={`service-tab-${service.number}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="service-preview-panel"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex h-[clamp(44px,6.8vh,56px)] w-full items-center justify-between gap-4 px-3 text-left transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] xl:px-4 ${
                    isActive
                      ? "bg-violet text-cream"
                      : "bg-transparent text-charcoal hover:bg-violet hover:text-cream"
                  }`}
                >
                  <div className="flex min-w-0 items-baseline gap-4 xl:gap-6">
                    <span
                      className={`shrink-0 font-mono text-xs font-semibold tracking-[0.08em] tabular-nums ${
                        isActive ? "text-cream/85" : "text-charcoal/60"
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="truncate font-display text-[clamp(1.35rem,min(2.2vw,3.4vh),2rem)] leading-none tracking-[-0.01em] uppercase">
                      {service.title}
                    </span>
                  </div>

                  {/* Still circle — arrow/plus cue shifts subtly when active */}
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current font-mono text-xs transition-transform duration-200 ${
                      isActive ? "translate-x-0.5 bg-cream text-violet" : ""
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right open editorial preview (zero card box, sits directly on cream) */}
          <div
            id="service-preview-panel"
            role="tabpanel"
            aria-labelledby={`service-tab-${activeService.number}`}
            aria-live="polite"
            className="flex flex-col gap-2.5 lg:col-span-5"
          >
            <div>
              <div className="relative aspect-[16/9] max-h-[255px] w-full overflow-hidden rounded-xl bg-charcoal/5">
                <div
                  key={activeService.number}
                  className={`absolute inset-0 ${reduced ? "" : "hvd-page-enter"}`}
                >
                  {activeService.artKey ? (
                    <ServiceArt kind={activeService.artKey} />
                  ) : (
                    <Image
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      fill
                      sizes="(max-width: 1440px) 36vw, 520px"
                      className="object-cover object-center"
                    />
                  )}
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between border-b border-charcoal/15 pb-1.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-charcoal/60 uppercase tabular-nums">
                <span>Service {activeService.number}</span>
                <span>
                  {activeService.number} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-2 font-display text-[clamp(1.75rem,2.4vw,2.3rem)] leading-[0.95] tracking-[-0.01em] text-violet uppercase">
                {activeService.title}
              </h3>
              <p className="mt-1.5 max-w-[38ch] text-sm leading-snug font-medium text-charcoal/85 xl:text-base">
                {activeService.description}
              </p>

              <ul className="mt-2.5 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 xl:gap-x-4">
                {activeService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-mono text-[11px] leading-snug text-charcoal/85 xl:text-xs"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-charcoal px-6 py-2 font-mono text-xs font-semibold tracking-[0.08em] text-cream uppercase transition-colors hover:border-orange hover:bg-orange hover:text-black"
              >
                <span>Enquire</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile / tablet (< lg): tactile neo-brutalist card accordion with image-first open layout */}
        <ul className="space-y-3 lg:hidden">
          {items.map((service, idx) => {
            const isOpen = mobileOpenIndex === idx;
            const panelId = `service-panel-${service.number}`;
            const btnId = `service-trigger-${service.number}`;

            return (
              <li
                key={service.number}
                className={`overflow-hidden rounded-[18px] border-2 border-charcoal transition-all duration-200 ${
                  isOpen
                    ? "bg-violet text-cream shadow-[6px_6px_0_0_#1A1A1A]"
                    : "bg-[#FFF9F0] text-charcoal shadow-[3px_3px_0_0_#1A1A1A]"
                }`}
              >
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setMobileOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[64px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`shrink-0 font-mono text-xs font-semibold tracking-[0.08em] tabular-nums ${
                        isOpen ? "text-cream/85" : "text-orange"
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="font-display text-[1.28rem] leading-[1.02] tracking-[-0.01em] uppercase sm:text-3xl">
                      {service.title}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-current ${
                      isOpen ? "bg-cream text-violet" : ""
                    }`}
                  >
                    <span
                      className={`inline-block font-mono text-base font-bold leading-none transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      +
                    </span>
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  data-open={isOpen ? "true" : "false"}
                  className="hvd-accordion-body"
                >
                  <div className="hvd-accordion-inner">
                    <div className="flex flex-col gap-4 border-t-2 border-charcoal/25 px-4 pt-3.5 pb-4 sm:grid sm:grid-cols-12 sm:items-center">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border-2 border-charcoal bg-cream/10 sm:order-2 sm:col-span-5">
                        {service.artKey ? (
                          <ServiceArt kind={service.artKey} />
                        ) : (
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 92vw, 35vw"
                            className="object-cover"
                          />
                        )}
                      </div>

                      <div className="space-y-3 sm:order-1 sm:col-span-7">
                        <p className="text-sm leading-snug font-medium text-cream/95">
                          {service.description}
                        </p>
                        <ul className="space-y-1.5">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 font-mono text-[11px] text-cream/90"
                            >
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <a
                          href="#contact"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-charcoal bg-cream px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-charcoal uppercase shadow-[3px_3px_0_0_#1A1A1A] sm:w-auto"
                        >
                          <span>Enquire</span>
                          <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
