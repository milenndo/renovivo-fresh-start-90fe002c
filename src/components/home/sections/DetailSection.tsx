import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BeforeAfter from "@/components/BeforeAfterSlider";
import Reveal from "@/components/motion/Reveal";
import SectionMarker from "@/components/motion/SectionMarker";
import { useLanguage } from "@/contexts/LanguageContext";
import { copy, pick } from "./copy";
import { homeConfig } from "./homeConfig";

const craftDetail = "/images/home/craft.webp"; // 1920x1047

/** 08 / Details matter — text 4/12 + photograph 8/12. The interactive before/after replaces the photo only when real pairs are configured. */
export default function DetailSection() {
  const { language } = useLanguage();
  const en = language === "en";
  const c = copy.detail;
  const pair = homeConfig.showBeforeAfter ? homeConfig.beforeAfter[0] : undefined;
  return (
    <section id="approach" className="rv-section" aria-labelledby="detail-title">
      <div className="rv-container rv-split rv-split--detail">
        <Reveal className="rv-split-side">
          <SectionMarker number="08" label={pick(c.eyebrow, en)} />
          <h2 id="detail-title" className="rv-h2 mt-5">{pick(c.h2a, en)} <em>{pick(c.h2b, en)}</em></h2>
          <p className="rv-body mt-5 max-w-[26rem] text-ink-muted">{pick(c.text, en)}</p>
          <Link to="/about" className="rv-text-link mt-4">{pick(c.cta, en)} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Reveal>
        <Reveal index={1} className="min-w-0">
          {pair ? (
            <BeforeAfter
              beforeImage={pair.before}
              afterImage={pair.after}
              beforeAlt={pick(pair.beforeAlt, en)}
              afterAlt={pick(pair.afterAlt, en)}
              beforeLabel={pick(c.before, en)}
              afterLabel={pick(c.after, en)}
            />
          ) : (
            <div className="rv-detail-photo">
              <img src={craftDetail} alt={pick(c.alt, en)} width={1920} height={1047} loading="lazy" decoding="async" />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
