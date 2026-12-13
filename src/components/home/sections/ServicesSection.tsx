import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "@/components/motion/Reveal";
import SectionMarker from "@/components/motion/SectionMarker";
import { useLanguage } from "@/contexts/LanguageContext";
import { copy, pick } from "./copy";

const cards = [
  { image: "/images/services/apartment-renovation.webp", path: "/services/apartment-renovation", number: "01", span: "lg:col-span-7" },
  { image: "/images/services/finishing-works.webp", path: "/services/finishing-works", number: "02", span: "lg:col-span-5" },
  { image: "/images/services/house-renovation.webp", path: "/services/house-renovation", number: "03", span: "lg:col-span-5" },
  { image: "/images/services/bathroom-waterproofing.webp", path: "/services/bathroom", number: "04", span: "lg:col-span-7" },
] as const;

/** 05 / Services — sticky left column, asymmetric 7/5 · 5/7 card grid. Service images are technical illustrations. */
export default function ServicesSection() {
  const { language } = useLanguage();
  const en = language === "en";
  const c = copy.services;
  return (
    <section id="services" className="rv-section" aria-labelledby="services-title">
      <div className="rv-container rv-split">
        <Reveal className="rv-split-side">
          <SectionMarker number="05" label={pick(c.eyebrow, en)} />
          <h2 id="services-title" className="rv-h2 mt-5">{pick(c.h2a, en)} <em>{pick(c.h2b, en)}</em></h2>
          <p className="rv-body mt-5 max-w-[26rem] text-ink-muted">{pick(c.text, en)}</p>
          <Link to="/services" className="rv-text-link mt-4">{pick(c.cta, en)} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Reveal>
        <div className="rv-services-grid">
          {cards.map((card, index) => {
            const item = c.items[index];
            return (
              <Reveal key={card.number} index={index} className={card.span + " rv-service-wrap"}>
                <Link to={card.path} className="rv-svc group">
                  <span className="rv-svc-media">
                    <img src={card.image} alt="" width={1536} height={1024} loading="lazy" decoding="async" className="rv-svc-img" />
                  </span>
                  <span className="rv-svc-body">
                    <span className="rv-svc-num">{card.number}</span>
                    <span className="rv-svc-title">{en ? item.en : item.bg}</span>
                    <span className="rv-svc-desc">{pick(item.d, en)}</span>
                    <span className="rv-svc-line" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="rv-svc-arrow h-5 w-5" aria-hidden="true" />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
