import { useEffect, type RefObject } from "react";
import { REDUCED_MOTION_QUERY, WIDE_QUERY } from "./useMediaQuery";

/** Subtle vertical parallax (+-amplitude px). Off below 768px and under reduced motion. */
export function useParallax(frame: RefObject<HTMLElement>, target: RefObject<HTMLElement>, amplitude = 24) {
  useEffect(() => {
    if (!window.matchMedia(WIDE_QUERY).matches || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const box = frame.current;
    const el = target.current;
    if (!box || !el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = box.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2); // -1..1
      const y = Math.max(-1, Math.min(1, t)) * amplitude;
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      el.style.transform = "";
    };
  }, [frame, target, amplitude]);
}
