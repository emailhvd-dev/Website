import { HeroRackFocus } from "@/components/sections/HeroRackFocus";
import { WorkGrid } from "@/components/sections/WorkGrid";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { FoundersSection } from "@/components/sections/FoundersSection";
import { FeedbackSection } from "@/components/sections/FeedbackSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function HomePage() {
  return (
    <>
      <main id="main-content" className="hvd-main-sheet bg-cream">
        {/* Showpiece 1 (Hero: Rack Focus) pins on desktop and opens About via circular clip-path wipe from lens centre */}
        <HeroRackFocus />
        {/* Real client feedback & Instagram handles right before Selected Work */}
        <FeedbackSection />
        {/* Showpiece 2 (Work Grid: Hover to Focus) */}
        <WorkGrid />
        {/* Showpiece 3 (Process: The Edit Timeline) */}
        <ProcessTimeline />
        {/* Supporting sections */}
        <ServicesSection />
        <ClientsSection />
        <FoundersSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
