import { ArrowRight, Phone } from "lucide-react";
import MagneticButton from "@/components/motion/MagneticButton";
import Reveal from "@/components/motion/Reveal";
import SectionMarker from "@/components/motion/SectionMarker";
import { useLanguage } from "@/contexts/LanguageContext";
import { useInspectionRequest } from "@/contexts/InspectionRequestContext";
import { copy, pick } from "./copy";

/** 11 / Final CTA — large type, one primary action, phone as secondary. */
export default function FinalCtaSection() {
  const { language } = useLanguage();
  const { openModal } = useInspectionRequest();
  const en = language === "en";
  const c = copy.cta;
  return (
    <section className="rv-section rv-surface-warm rv-final" aria-labelledby="final-cta-title">
      <Reveal className="rv-container rv-final-inner">
        <SectionMarker number="11" label={pick(c.eyebrow, en)} />
        <h2 id="final-cta-title" className="rv-h2 rv-h2--xl mt-6">{pick(c.h2, en)}</h2>
        <p className="rv-body mt-6 max-w-[36rem] text-ink-muted">{pick(c.text, en)}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <MagneticButton>
            <button type="button" onClick={openModal} className="rv-button-primary rv-button-lg group">
              {pick(c.primary, en)} <ArrowRight className="h-5 w-5 transition-transform duration-fast group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
            </button>
          </MagneticButton>
          <a href="tel:+359893712919" className="rv-text-link">
            <Phone className="h-4 w-4" aria-hidden="true" /> {pick(c.call, en)} +359 89 371 29 19
          </a>
        </div>
      </Reveal>
    </section>
  );
}
