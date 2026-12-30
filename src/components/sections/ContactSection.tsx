"use client";

import { useState } from "react";
import { SITE_COPY } from "@/content/site";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { prefersReducedMotion } from "@/lib/motion";

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  color: string;
  size: number;
}

const CONFETTI_COLORS = ["#FFF3E2", "#6844B8", "#167D68", "#2859B8", "#1A1A1A"];

export function ContactSection() {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [contact, setContact] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [hasCelebrated, setHasCelebrated] = useState(false);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const fireConfettiOnce = () => {
    if (hasCelebrated || prefersReducedMotion()) return;
    setHasCelebrated(true);
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.45;
    const pieces: ConfettiPiece[] = Array.from({ length: 42 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 42 + (Math.random() - 0.5) * 0.4;
      const dist = 120 + Math.random() * 260;
      return {
        id: idx,
        x: originX,
        y: originY,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist + 140,
        rot: (Math.random() - 0.5) * 720,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        size: 6 + Math.random() * 6,
      };
    });
    setConfetti(pieces);
    window.setTimeout(() => setConfetti([]), 1400);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          brand,
          contact,
          services: selectedServices,
          budget,
          message,
          website: honeypot,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
      } else {
        setSuccess(
          data.message ?? "Enquiry received. We will reply with next steps soon."
        );
        setName("");
        setBrand("");
        setContact("");
        setSelectedServices([]);
        setBudget("");
        setMessage("");
        setHoneypot("");
        fireConfettiOnce();
      }
    } catch {
      setError("Network error while sending your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      data-header-theme="orange"
      aria-labelledby="contact-heading"
      className="hvd-section relative bg-orange text-black"
    >
      <div className="hvd-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-semibold tracking-[0.08em] text-black uppercase">
            {SITE_COPY.contact.eyebrow}
          </p>
          <TextReveal
            as="h2"
            className="hvd-display-section mt-3 text-cream"
          >
            {SITE_COPY.contact.heading}
          </TextReveal>
          <p className="mt-6 max-w-md text-base leading-relaxed font-medium text-black md:text-lg">
            {SITE_COPY.contact.subline}
          </p>

          {/* Confirmed contact details only */}
          <div className="mt-10 space-y-3 border-t-2 border-black pt-6 font-mono text-xs font-semibold text-black">
            <p>{SITE_COPY.contact.location}</p>
            <p>
              <a
                href={`mailto:${SITE_COPY.contact.email}`}
                className="text-sm font-bold underline underline-offset-4 transition-opacity hover:opacity-75"
              >
                {SITE_COPY.contact.email}
              </a>
            </p>
            <p>
              <a
                href={SITE_COPY.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-opacity hover:opacity-75"
              >
                Instagram {SITE_COPY.contact.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-2xl border-2 border-black bg-orange p-6 md:p-9 lg:col-span-7"
        >
          {/* Honeypot field for bots (protection kept active server-side) */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="hvd-website">Website</label>
            <input
              id="hvd-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <fieldset>
            <legend className="font-mono text-xs font-semibold tracking-[0.08em] text-black uppercase">
              Services needed
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {SITE_COPY.services.items.map((service) => {
                const active = selectedServices.includes(service.title);
                return (
                  <button
                    key={service.number}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleService(service.title)}
                    className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2 font-mono text-xs font-semibold transition-all duration-150 ${
                      active
                        ? "-translate-y-0.5 border-charcoal bg-charcoal text-cream shadow-[3px_3px_0_0_rgba(0,0,0,0.45)]"
                        : "border-black bg-transparent text-black hover:bg-cream hover:text-black"
                    }`}
                  >
                    {active && <span aria-hidden="true">✓</span>}
                    <span>{service.title}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-mono text-xs font-semibold tracking-[0.08em] text-black uppercase">
              Estimated budget
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {SITE_COPY.contact.budgets.map((option) => {
                const active = budget === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setBudget(active ? "" : option)}
                    className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2 font-mono text-xs font-semibold transition-all duration-150 ${
                      active
                        ? "-translate-y-0.5 border-charcoal bg-charcoal text-cream shadow-[3px_3px_0_0_rgba(0,0,0,0.45)]"
                        : "border-black bg-transparent text-black hover:bg-cream hover:text-black"
                    }`}
                  >
                    {active && <span aria-hidden="true">✓</span>}
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-name"
                className="block font-mono text-xs font-semibold tracking-[0.08em] text-black uppercase"
              >
                Your name *
              </label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-2 w-full rounded-xl border-2 border-black bg-cream px-4 py-3 text-base text-black placeholder:text-black/45"
              />
            </div>
            <div>
              <label
                htmlFor="enquiry-brand"
                className="block font-mono text-xs font-semibold tracking-[0.08em] text-black uppercase"
              >
                Brand / company
              </label>
              <input
                id="enquiry-brand"
                name="brand"
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="Company or brand name"
                className="mt-2 w-full rounded-xl border-2 border-black bg-cream px-4 py-3 text-base text-black placeholder:text-black/45"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-contact"
              className="block font-mono text-xs font-semibold tracking-[0.08em] text-black uppercase"
            >
              Email or WhatsApp *
            </label>
            <input
              id="enquiry-contact"
              name="contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="you@brand.com or +91 98765 43210"
              className="mt-2 w-full rounded-xl border-2 border-black bg-cream px-4 py-3 text-base text-black placeholder:text-black/45"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-message"
              className="block font-mono text-xs font-semibold tracking-[0.08em] text-black uppercase"
            >
              Project brief *
            </label>
            <textarea
              id="enquiry-message"
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Timeline, goals, links, or whatever is on your mind..."
              className="mt-2 w-full resize-y rounded-xl border-2 border-black bg-cream px-4 py-3 text-base text-black placeholder:text-black/45"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border-2 border-black bg-cream px-4 py-3 font-mono text-xs font-semibold text-black"
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="rounded-xl border-2 border-charcoal bg-charcoal px-4 py-3 font-mono text-xs font-semibold text-cream"
            >
              {success}
            </p>
          )}

          <div className="pt-1">
            <MagneticButton
              type="submit"
              disabled={submitting}
              className="border-2 border-charcoal bg-charcoal px-8 py-4 font-mono text-xs font-semibold tracking-[0.1em] text-cream uppercase hover:bg-cream hover:border-black hover:text-black disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send enquiry →"}
            </MagneticButton>
          </div>
        </form>
      </div>

      {confetti.map((piece) => (
        <span
          key={piece.id}
          aria-hidden="true"
          className="hvd-confetti-piece"
          style={
            {
              left: `${piece.x}px`,
              top: `${piece.y}px`,
              width: `${piece.size}px`,
              height: `${piece.size * 0.6}px`,
              backgroundColor: piece.color,
              "--dx": `${piece.dx}px`,
              "--dy": `${piece.dy}px`,
              "--rot": `${piece.rot}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </section>
  );
}
