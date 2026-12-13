import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, type FocusEvent, type ReactNode } from "react";
import { REDUCED_MOTION_QUERY, useMotionEnabled } from "./useMediaQuery";
import { usePinnedProgress } from "./usePinnedProgress";

interface HorizontalRailProps {
  id?: string;
  labelledBy: string;
  /** left column: marker, heading, text, CTA */
  intro: ReactNode;
  /** `<li>`-less cards; each must carry data-rail-card and be focusable (links) */
  children: ReactNode;
  railLabel: string;
  prevLabel: string;
  nextLabel: string;
  className?: string;
}

/**
 * Horizontal project rail.
 *  - >= 768px, no reduced motion: section is pinned (sticky stage); vertical scroll drives translateX.
 *    Page scroll is never intercepted, so there is no scroll trap. Keyboard focus on an off-screen
 *    card scrolls the window to the matching position.
 *  - Otherwise (mobile, reduced motion, before hydration/no JS): native overflow-x scroll with
 *    scroll-snap, a focusable scroll region and previous/next buttons.
 */
export default function HorizontalRail({ id, labelledBy, intro, children, railLabel, prevLabel, nextLabel, className = "" }: HorizontalRailProps) {
  const pinned = useMotionEnabled();
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const maxX = useRef(0);

  const { scrollToProgress } = usePinnedProgress(
    section,
    pinned,
    () => {
      const t = track.current;
      const v = viewport.current;
      const last = t?.lastElementChild as HTMLElement | null;
      if (!t || !v || !last) return 0;
      maxX.current = Math.max(0, last.offsetLeft + last.offsetWidth - v.clientWidth);
      return maxX.current;
    },
    (p) => {
      if (track.current) track.current.style.transform = `translate3d(${-(p * maxX.current).toFixed(1)}px, 0, 0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    },
  );

  // Pinned mode: keyboard focus on a card that is outside the visible window moves the page.
  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (!pinned || maxX.current <= 0) return;
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-rail-card]");
    const v = viewport.current;
    if (!card || !v) return;
    const current = -(new DOMMatrixReadOnly(getComputedStyle(track.current!).transform).m41);
    const left = card.offsetLeft;
    const right = left + card.offsetWidth;
    if (left >= current && right <= current + v.clientWidth) return;
    const target = Math.min(maxX.current, Math.max(0, left - 24));
    scrollToProgress(target / maxX.current);
  };

  const nativeScroll = (dir: -1 | 1) => {
    const v = viewport.current;
    const first = track.current?.firstElementChild as HTMLElement | null;
    if (!v || !first) return;
    v.scrollBy({ left: dir * (first.offsetWidth + 16), behavior: window.matchMedia(REDUCED_MOTION_QUERY).matches ? "auto" : "smooth" });
  };

  return (
    <section ref={section} id={id} aria-labelledby={labelledBy} data-pin={pinned} className={"rv-rail " + className}>
      <div className="rv-rail-stage">
        <div className="rv-container rv-rail-grid">
          <div className="rv-rail-intro">{intro}</div>
          <div className="rv-rail-col">
            <div
              ref={viewport}
              className="rv-rail-viewport"
              {...(pinned ? {} : { tabIndex: 0, role: "region", "aria-label": railLabel })}
            >
              <div ref={track} className="rv-rail-track" onFocusCapture={onFocus}>
                {children}
              </div>
            </div>
            <div className="rv-rail-controls">
              <span className="rv-rail-progress" aria-hidden="true"><span ref={bar} className="rv-rail-progress-bar" /></span>
              <span className="rv-rail-buttons">
                <button type="button" className="rv-round-button" onClick={() => nativeScroll(-1)} aria-label={prevLabel}><ChevronLeft className="h-5 w-5" /></button>
                <button type="button" className="rv-round-button" onClick={() => nativeScroll(1)} aria-label={nextLabel}><ChevronRight className="h-5 w-5" /></button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
