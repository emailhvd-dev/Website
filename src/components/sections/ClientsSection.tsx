import Image from "next/image";
import { SITE_COPY } from "@/content/site";

// Brief Section 6: "Two logo rows; hidden until logos are approved"
// Slow opposite drift; pauses on hover and focus.
export function ClientsSection() {
  const { showClients, row1, row2 } = SITE_COPY.clients;

  if (!showClients || (row1.length === 0 && row2.length === 0)) {
    return null;
  }

  return (
    <section
      id="clients"
      aria-label="Clients"
      className="hvd-marquee-wrap overflow-hidden border-y-2 border-charcoal bg-cream py-14"
    >
      <p className="hvd-mono-label mb-8 text-center text-charcoal/70">
        Selected Clients
      </p>

      {row1.length > 0 && (
        <div className="mb-6 flex overflow-hidden">
          <div className="hvd-marquee-track hvd-marquee-left flex shrink-0 items-center gap-14 pr-14">
            {[...row1, ...row1].map((logo, idx) => (
              <div
                key={`r1-${logo.name}-${idx}`}
                className="relative flex h-12 w-32 shrink-0 items-center justify-center"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  sizes="128px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {row2.length > 0 && (
        <div className="flex overflow-hidden">
          <div className="hvd-marquee-track hvd-marquee-right flex shrink-0 items-center gap-14 pr-14">
            {[...row2, ...row2].map((logo, idx) => (
              <div
                key={`r2-${logo.name}-${idx}`}
                className="relative flex h-12 w-32 shrink-0 items-center justify-center"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  sizes="128px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
