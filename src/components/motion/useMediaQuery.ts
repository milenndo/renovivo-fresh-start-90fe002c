import { useEffect, useLayoutEffect, useState } from "react";

/** useLayoutEffect on the client, useEffect during SSR/prerender (avoids the SSR warning). */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const WIDE_QUERY = "(min-width: 768px)";

/**
 * Client-only media query. Always `false` during render on the server and on the
 * first client render, then the real value is applied before the first paint.
 * Never read window/document from render itself.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useIsoLayoutEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setMatches(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [query]);
  return matches;
}

export const useReducedMotion = () => useMediaQuery(REDUCED_MOTION_QUERY);

/** Pinned/scrubbed/parallax motion is allowed only on >= 768px and without reduced-motion. */
export function useMotionEnabled(): boolean {
  const wide = useMediaQuery(WIDE_QUERY);
  const reduced = useReducedMotion();
  return wide && !reduced;
}
