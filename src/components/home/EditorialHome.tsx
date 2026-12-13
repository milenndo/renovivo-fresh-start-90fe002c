import CalculatorSection from "./sections/CalculatorSection";
import DetailSection from "./sections/DetailSection";
import FaqSection from "./sections/FaqSection";
import FinalCtaSection from "./sections/FinalCtaSection";
import HeroSection from "./sections/HeroSection";
import ProcessSection from "./sections/ProcessSection";
import ProjectsSection from "./sections/ProjectsSection";
import QualitySection from "./sections/QualitySection";
import ServicesSection from "./sections/ServicesSection";
import TrustSection from "./sections/TrustSection";

/**
 * Homepage, direction A "Architectural studio" (docs/REDESIGN_PROPOSAL_V2.md).
 * Order follows docs/RENOVIVO_LIGHT_ARCHITECTURE_DIRECTION_V1.md §5. The header (01) and
 * footer (12) live in Layout. One section per file in ./sections.
 * Only existing local assets are used; project/hero imagery is labelled as visualisation.
 */
export default function EditorialHome() {
  return (
    <div className="rv-approved-home rv-home">
      <HeroSection />
      <TrustSection />
      <ProjectsSection />
      <ServicesSection />
      <ProcessSection />
      <CalculatorSection />
      <DetailSection />
      <QualitySection />
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
}
