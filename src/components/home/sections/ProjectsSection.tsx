import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import CursorLabel from "@/components/motion/CursorLabel";
import HorizontalRail from "@/components/motion/HorizontalRail";
import SectionMarker from "@/components/motion/SectionMarker";
import { portfolioProjects, localText as tr } from "@/data/portfolioProjects";
import { useLanguage } from "@/contexts/LanguageContext";
import { copy, pick } from "./copy";

// Card proportions vary for rhythm; every image is the existing 623px project visualisation.
const ratios = [1.3, 1.1, 1.45, 1.2, 1.35];

/** 04 / Projects — pinned horizontal rail (desktop) / native snap carousel (mobile). Honest "visualisation" labelling. */
export default function ProjectsSection() {
  const { language } = useLanguage();
  const en = language === "en";
  const c = copy.projects;
  return (
    <>
      <HorizontalRail
        id="projects"
        labelledBy="projects-title"
        railLabel={pick(c.rail, en)}
        prevLabel={pick(c.prev, en)}
        nextLabel={pick(c.next, en)}
        className="rv-surface-warm"
        intro={
          <>
            <SectionMarker number="04" label={pick(c.eyebrow, en)} />
            <h2 id="projects-title" className="rv-h2 mt-5">{pick(c.h2a, en)} <em>{pick(c.h2b, en)}</em></h2>
            <p className="rv-body mt-5 max-w-[26rem] text-ink-muted">{pick(c.text, en)}</p>
            <p className="mt-3 max-w-[26rem] text-sm leading-relaxed text-ink-muted">{pick(c.note, en)}</p>
            <Link to="/portfolio" className="rv-text-link mt-4">{pick(c.cta, en)} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </>
        }
      >
        {portfolioProjects.map((project, index) => (
          <Link
            key={project.id}
            to={`/portfolio/${project.id}`}
            data-rail-card
            data-cursor-label
            className="rv-rail-card group"
            style={{ "--ratio": ratios[index % ratios.length] } as React.CSSProperties}
          >
            <img
              src={project.rooms[0].image}
              alt={tr(project.rooms[0].alt, language)}
              width={623}
              height={435}
              loading="lazy"
              decoding="async"
              className="rv-rail-img"
            />
            <span className="rv-rail-shade" aria-hidden="true" />
            <span className="rv-badge">{pick(c.badge, en)}</span>
            <span className="rv-rail-caption">
              <span>
                <span className="block text-xs font-semibold tracking-[.14em] text-white">{project.number} / {pick(c.apartment, en)}</span>
                <span className="mt-1 block text-xl font-semibold leading-tight text-white md:text-2xl">{tr(project.shortTitle, language)}</span>
                <span className="mt-1 block text-sm text-white">{tr(project.typology, language)}</span>
              </span>
              <ArrowUpRight className="h-6 w-6 shrink-0 text-white" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </HorizontalRail>
      <CursorLabel text={pick(c.cursor, en)} />
    </>
  );
}
