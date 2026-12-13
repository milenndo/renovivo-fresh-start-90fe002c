import { createElement, useRef, type CSSProperties, type ReactNode } from "react";
import { REDUCED_MOTION_QUERY, useIsoLayoutEffect } from "./useMediaQuery";

/**
 * One-shot scroll reveal. The server/prerender HTML is always in its FINAL state:
 * the hidden start state (`.js-reveal`) is added on the client only, before first paint,
 * and only for elements that are below the fold. Reduced motion = never hidden.
 */
let observer: IntersectionObserver | null = null;
const getObserver = () => {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer?.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
  }
  return observer;
};

interface RevealProps {
  as?: string;
  /** stagger index; 60ms per step, capped at 6 */
  index?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  [key: string]: unknown;
}

export default function Reveal({ as = "div", index = 0, className, style, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // already in/above view
    el.classList.add("js-reveal");
    const io = getObserver();
    io.observe(el);
    return () => {
      io.unobserve(el);
      el.classList.remove("js-reveal", "is-in");
    };
  }, []);
  const delay = Math.min(index, 6) * 60;
  return createElement(
    as,
    { ref, className, style: { ...style, ["--rv-delay" as string]: `${delay}ms` }, ...rest },
    children,
  );
}
