import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import SectionMarker from "@/components/motion/SectionMarker";
import { REDUCED_MOTION_QUERY, useMotionEnabled } from "@/components/motion/useMediaQuery";
import { usePinnedProgress } from "@/components/motion/usePinnedProgress";
import { useLanguage } from "@/contexts/LanguageContext";
import { useInspectionRequest } from "@/contexts/InspectionRequestContext";
import { copy, pick } from "./copy";

/**
 * 06 / Process timeline.
 *  - >= 768px without reduced motion: sticky stage, scroll progress fills the line and moves the active step.
 *  - Otherwise: vertical timeline whose line fills as it scrolls into view (static, fully drawn with reduced motion).
 * All four steps and their text are always in the DOM and visible (prerender/SEO safe).
 */
export default function ProcessSection() {
  const { language } = useLanguage();
  const { openModal } = useInspectionRequest();
  const en = language === "en";
  const c = copy.process;
  const pinned = useMotionEnabled();
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const nodes = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false); // false = fully drawn static state (SSR / reduced motion)

  const setFill = (p: number) => list.current?.style.setProperty("--p", p.toFixed(3));

  const { scrollToProgress } = usePinnedProgress(
    section,
    pinned,
    () => window.innerHeight * 1.2,
    (p) => {
      setStarted(true);
      setFill(p);
      setActive(Math.min(c.steps.length - 1, Math.floor(p * c.steps.length)));
    },
  );

  // Unpinned: fill the vertical line while the list travels through the viewport.
  useEffect(() => {
    if (pinned) return;
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) { setFill(1); setStarted(false); return; }
    const el = list.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height));
      setFill(p);
      setActive(Math.min(c.steps.length - 1, Math.floor(p * c.steps.length)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    setStarted(true);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pinned, c.steps.length]);

  const goTo = (index: number) => {
    if (pinned) scrollToProgress((index + 0.5) / c.steps.length);
    else nodes.current[index]?.closest("li")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setActive(index);
  };
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = event.key === "ArrowRight" || event.key === "ArrowDown" ? index + 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? index - 1 : event.key === "Home" ? 0 : event.key === "End" ? c.steps.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    const target = Math.min(c.steps.length - 1, Math.max(0, next));
    nodes.current[target]?.focus();
    goTo(target);
  };

  return (
    <section ref={section} id="process" data-pin={pinned} data-started={started} aria-labelledby="process-title" className="rv-process">
      <div className="rv-process-stage">
        <div className="rv-container rv-process-grid">
          <div className="rv-process-intro">
            <SectionMarker number="06" label={pick(c.eyebrow, en)} />
            <h2 id="process-title" className="rv-h2 mt-5">{pick(c.h2, en)}</h2>
            <button type="button" onClick={openModal} className="rv-button-primary group mt-8">
              {pick(c.cta, en)} <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
            </button>
          </div>
          <ol ref={list} className="rv-steps" aria-label={pick(c.nav, en)}>
            {c.steps.map((step, index) => (
              <li key={index} className="rv-step" data-state={!started ? "done" : index < active ? "done" : index === active ? "active" : "todo"}>
                <button
                  type="button"
                  ref={(node) => { nodes.current[index] = node; }}
                  className="rv-step-node"
                  aria-current={started && index === active ? "step" : undefined}
                  aria-label={`${pick(c.step, en)} 0${index + 1} · ${pick(step.n, en)}`}
                  onClick={() => goTo(index)}
                  onKeyDown={(event) => onKey(event, index)}
                >
                  <span aria-hidden="true">0{index + 1}</span>
                </button>
                <div className="rv-step-body">
                  <p className="rv-step-kicker">{pick(c.step, en)} 0{index + 1}</p>
                  <h3 className="rv-step-title">{pick(step.n, en)}</h3>
                  <p className="rv-step-text">{pick(step.d, en)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
