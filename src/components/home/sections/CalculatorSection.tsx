import Reveal from "@/components/motion/Reveal";
import SectionMarker from "@/components/motion/SectionMarker";
import { useLanguage } from "@/contexts/LanguageContext";
import { copy, pick } from "./copy";

/** 07 / Calculator — the four-step calculator lives on /budget; the site shows no prices. */
export default function CalculatorSection() {
  const { language } = useLanguage();
  const en = language === "en";
  const c = copy.calc;
  return (
    <section className="rv-section rv-surface-warm" aria-labelledby="calc-title">
      <div className="rv-container rv-split rv-split--calc">
        <Reveal className="rv-split-side">
          <SectionMarker number="07" label={pick(c.eyebrow, en)} />
          <h2 id="calc-title" className="rv-h2 mt-5">{pick(c.h2a, en)} <em>{pick(c.h2b, en)}</em></h2>
          <p className="rv-body mt-5 max-w-[26rem] text-ink-muted">{pick(c.text, en)}</p>
        </Reveal>
        <Reveal index={1} className="rv-calc-card min-w-0">
          <p className="rv-body text-ink-muted">{pick(c.under, en)}</p>
          <a href="/budget" className="rv-text-link mt-5">{pick(c.cta, en)}</a>
        </Reveal>
      </div>
    </section>
  );
}
