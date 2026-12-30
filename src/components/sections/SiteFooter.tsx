import Link from "next/link";
import Image from "next/image";
import { SITE_COPY } from "@/content/site";

export function SiteFooter() {
  return (
    <footer
      data-header-theme="charcoal"
      className="hvd-footer-under on-dark bg-charcoal pt-16 pb-10 text-cream md:pt-24"
    >
      <div className="hvd-container">
        <div className="grid grid-cols-1 gap-10 border-b border-cream/20 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-xs tracking-[0.08em] text-cream/65 uppercase">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_COPY.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/90 underline-offset-4 transition-colors hover:text-cream hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs tracking-[0.08em] text-cream/65 uppercase">
              Services
            </p>
            <ul className="mt-4 space-y-2 text-sm text-cream/85">
              {SITE_COPY.services.items.slice(0, 4).map((s) => (
                <li key={s.number}>{s.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs tracking-[0.08em] text-cream/65 uppercase">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/90">
              <li>{SITE_COPY.contact.location}</li>
              <li>
                <a
                  href={`mailto:${SITE_COPY.contact.email}`}
                  className="underline underline-offset-4 hover:opacity-80"
                >
                  {SITE_COPY.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_COPY.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:opacity-80"
                >
                  Instagram {SITE_COPY.contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs tracking-[0.08em] text-cream/65 uppercase">
              Legal
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="text-cream/90 underline-offset-4 transition-colors hover:text-cream hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 items-end gap-8 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Image
              src="/hvd-logo-black.png"
              alt="HVD"
              width={960}
              height={379}
              className="h-auto w-full max-w-[700px] select-none object-contain brightness-0 invert opacity-95"
            />
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.08em] text-cream/65 uppercase">
              <span>© {new Date().getFullYear()} HVD</span>
              <span>{SITE_COPY.contact.location}</span>
            </div>
          </div>

          {/* Right open footer space filled boldly with Good Ideas 3D sticker */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative aspect-[734/820] w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px]">
              <Image
                src="/3d/footer-3d-ideas.webp"
                alt="Good ideas can happen anywhere — Harshvardhan with a laptop"
                fill
                sizes="(max-width: 1024px) 380px, 460px"
                className="object-contain object-bottom drop-shadow-[0_20px_32px_rgba(0,0,0,0.5)]"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
