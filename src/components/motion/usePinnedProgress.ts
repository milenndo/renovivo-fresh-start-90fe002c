import { useCallback, useRef, type RefObject } from "react";
import { useIsoLayoutEffect } from "./useMediaQuery";

/**
 * Sticky "pin" driven by native scroll. The section gets height = 100vh + extra and its
 * stage is `position: sticky` (CSS). Reports progress 0..1 through the pinned distance.
 * No scroll hijack: the page keeps scrolling normally; nothing is intercepted.
 * Enabled only by callers on >= 768px without reduced motion.
 */
export function usePinnedProgress(
  sectionRef: RefObject<HTMLElement>,
  enabled: boolean,
  getExtra: () => number,
  onProgress: (progress: number) => void,
) {
  const latest = useRef({ getExtra, onProgress });
  latest.current = { getExtra, onProgress };
  const extraRef = useRef(0);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !enabled) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const extra = extraRef.current;
      const p = extra > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / extra)) : 0;
      latest.current.onProgress(p);
    };
    const measure = () => {
      extraRef.current = Math.max(0, Math.round(latest.current.getExtra()));
      section.style.height = `${window.innerHeight + extraRef.current}px`;
      update();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (raf) cancelAnimationFrame(raf);
      section.style.height = "";
      extraRef.current = 0;
    };
  }, [enabled, sectionRef]);

  /** Scroll the window so the pinned section sits at progress p (0..1). */
  const scrollToProgress = useCallback((p: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + p * extraRef.current });
  }, [sectionRef]);

  return { scrollToProgress };
}
