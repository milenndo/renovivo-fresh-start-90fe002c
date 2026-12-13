import { ArrowDown, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useInspectionRequest } from "@/contexts/InspectionRequestContext";
import { useParallax } from "@/components/motion/useParallax";
import { copy, pick } from "./copy";

const heroImage = "/images/home/project-living.jpg"; // 1920x1071, single existing asset (no new photos)

/** 02 / Hero — asymmetric split: text 5/12, photograph 7/12 bleeding past the grid on the right. */
export default function HeroSection() {
  const { language } = useLanguage();
  const { openModal } = useInspectionRequest();
  const en = language === "en";
  const frame = useRef<HTMLDivElement>(null);
  const shift = useRef<HTMLDivElement>(null);
  useParallax(frame, shift, 24);
  const c = copy.hero;

  return (
    <section className="rv-hero" aria-labelledby="home-hero-title">
      <div className="rv-container rv-hero-grid">
        <div className="rv-hero-text">
          <p className="rv-kicker rv-hero-in" style={{ "--rv-delay": "0ms" } as React.CSSProperties}>{pick(c.eyebrow, en)}</p>
          <h1 id="home-hero-title" className="rv-h1 rv-hero-rise mt-5">
            {pick(c.lead, en)} <em>{pick(c.accent, en)}</em>
          </h1>
          <p className="rv-lead rv-hero-in mt-6 max-w-[34rem]" style={{ "--rv-delay": "120ms" } as React.CSSProperties}>{pick(c.sub, en)}</p>
          <div className="rv-hero-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-2" style={{ "--rv-delay": "200ms" } as React.CSSProperties}>
            <button type="button" onClick={openModal} className="rv-button-primary group">
              {pick(c.primary, en)} <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
            </button>
            <Link to="/portfolio" className="rv-text-link">{pick(c.secondary, en)} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <p className="rv-hero-in mt-7 max-w-[34rem] text-sm leading-relaxed text-ink-muted" style={{ "--rv-delay": "280ms" } as React.CSSProperties}>{pick(c.micro, en)}</p>
          <a href="#projects" className="rv-hero-scroll" aria-label={pick(c.scroll, en)}><ArrowDown className="h-5 w-5" aria-hidden="true" /></a>
        </div>
        <figure className="rv-hero-figure">
          <div ref={frame} className="rv-hero-frame">
            <div ref={shift} className="rv-hero-shift">
              <img
                src={heroImage}
                alt=""
                width={1920}
                height={1071}
                decoding="async"
                {...{ fetchpriority: "high" }}
                className="rv-hero-img"
              />
            </div>
          </div>
          <figcaption className="rv-caption">{pick(c.caption, en)}</figcaption>
        </figure>
      </div>
    </section>
  );
}
