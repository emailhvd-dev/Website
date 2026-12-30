import Link from "next/link";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SITE_COPY } from "@/content/site";

// TODO: Replace copy below with HVD's approved final legal privacy policy text before launch.
export default function PrivacyPage() {
  return (
    <>
      <main
        id="main-content"
        data-header-theme="cream"
        className="hvd-main-sheet min-h-[75vh] bg-cream pt-[120px] pb-24 text-charcoal"
      >
        <div className="hvd-container max-w-3xl">
          <Link
            href="/"
            className="font-mono text-xs font-semibold tracking-[0.08em] text-charcoal uppercase underline underline-offset-4 hover:text-orange"
          >
            ← Back to HVD
          </Link>
          <p className="hvd-mono-label mt-10 text-charcoal/70">Legal</p>
          <h1 className="hvd-display-section mt-3 text-charcoal">
            Privacy Policy
          </h1>
          <div className="mt-8 space-y-5 border-t-2 border-charcoal pt-8 text-base leading-relaxed text-charcoal/85">
            <p>
              Information submitted through the HVD enquiry form — including your
              name, brand or company, email address or WhatsApp number, selected
              services, budget range and project brief — is used solely to reply
              to your enquiry.
            </p>
            <p>
              For privacy requests, email{" "}
              <a
                href={`mailto:${SITE_COPY.contact.email}`}
                className="underline underline-offset-4 hover:text-orange"
              >
                {SITE_COPY.contact.email}
              </a>{" "}
              or contact HVD via Instagram{" "}
              <a
                href={SITE_COPY.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-orange"
              >
                {SITE_COPY.contact.instagramHandle}
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
