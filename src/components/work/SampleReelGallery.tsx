"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { ProjectSample } from "@/content/projects";

interface SampleReelGalleryProps {
  samples: ProjectSample[];
}

export function SampleReelGallery({ samples }: SampleReelGalleryProps) {
  const [active, setActive] = useState<ProjectSample | null>(null);

  useEffect(() => {
    if (!active) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  if (samples.length === 0) return null;

  return (
    <section className="mt-14 border-t-2 border-charcoal pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="hvd-mono-label text-charcoal/70">Sample Reels</p>
          <h2 className="mt-1 font-display text-3xl leading-[0.95] text-charcoal uppercase sm:text-5xl">
            Watch the work in motion.
          </h2>
        </div>
        <span className="font-mono text-xs font-semibold tracking-[0.08em] text-charcoal/60 uppercase tabular-nums">
          {String(samples.length).padStart(2, "0")} clips
        </span>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {samples.map((sample) => (
          <button
            key={sample.id}
            type="button"
            data-cursor="PLAY"
            onClick={() => setActive(sample)}
            className="group relative aspect-[9/16] w-full overflow-hidden rounded-[20px] border-2 border-charcoal bg-charcoal text-left shadow-[6px_6px_0_0_#1A1A1A] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
          >
            <Image
              src={sample.thumb}
              alt={sample.title}
              fill
              sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 23vw"
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
            />
            <span className="absolute top-3 left-3 rounded-full border border-charcoal bg-cream px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.08em] text-charcoal uppercase">
              {sample.tag}
            </span>
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-charcoal bg-orange text-black shadow-[3px_3px_0_0_#1A1A1A] transition-transform duration-200 group-hover:scale-110"
            >
              <svg viewBox="0 0 16 16" className="ml-0.5 h-5 w-5 fill-current">
                <path d="M4 2.5l9 5.5-9 5.5V2.5z" />
              </svg>
            </span>
            <div className="absolute inset-x-0 bottom-0 p-3.5 text-cream">
              <p className="font-display text-lg leading-[0.95] uppercase sm:text-xl">
                {sample.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[420px] flex-col overflow-hidden rounded-[22px] border-2 border-cream bg-charcoal shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          >
            <div className="flex items-center justify-between border-b border-cream/20 px-4 py-3 text-cream">
              <div className="min-w-0">
                <p className="truncate font-display text-xl leading-none uppercase">
                  {active.title}
                </p>
                <a
                  href={`https://drive.google.com/file/d/${active.driveId}/view`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] tracking-[0.08em] text-orange uppercase hover:underline"
                >
                  Open in Drive ↗
                </a>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close video player"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-cream font-mono text-sm font-bold text-cream hover:bg-cream hover:text-charcoal"
              >
                ×
              </button>
            </div>

            <div className="relative aspect-[9/16] max-h-[78vh] w-full bg-black">
              <iframe
                src={`https://drive.google.com/file/d/${active.driveId}/preview`}
                title={active.title}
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
