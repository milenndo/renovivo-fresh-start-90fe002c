import { Check } from "lucide-react";
import Metra from "@/components/home/Metra";
import Reveal from "@/components/motion/Reveal";
import SectionMarker from "@/components/motion/SectionMarker";
import { useLanguage } from "@/contexts/LanguageContext";
import { copy, pick } from "./copy";

/** 09 / Trust in practice — no testimonials: a quality-control checklist built from approved copy, then the Metra portal block. */
export default function QualitySection() {
  const { language } = useLanguage();
  const en = language === "en";
  const c = copy.quality;
  return (
    <section className="rv-section rv-surface-warm" aria-labelledby="quality-title">
      <div className="rv-container rv-split">
        <Reveal className="rv-split-side">
          <SectionMarker number="09" label={pick(c.eyebrow, en)} />
          <h2 id="quality-title" className="rv-h2 mt-5">{pick(c.h2, en)}</h2>
        </Reveal>
        <div>
          <ul className="rv-checklist">
            {c.items.map((item, index) => (
              <Reveal as="li" key={index} index={index} className="rv-check">
                <span className="rv-check-icon" aria-hidden="true"><Check className="h-4 w-4" /></span>
                <span>{pick(item, en)}</span>
              </Reveal>
            ))}
          </ul>
          <Metra />
        </div>
      </div>
    </section>
  );
}
