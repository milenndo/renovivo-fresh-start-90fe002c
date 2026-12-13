import { useRef, type ReactNode } from "react";
import { REDUCED_MOTION_QUERY, useIsoLayoutEffect } from "./useMediaQuery";

let firstMount = true;

/**
 * 240ms fade + 8px rise of <main> on client-side navigations only. The first load (and the
 * prerendered HTML) is never animated, so there is no flash and no hidden content.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (firstMount) { firstMount = false; return; }
    if (!el || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    el.classList.add("rv-page-enter");
    const done = () => el.classList.remove("rv-page-enter");
    el.addEventListener("animationend", done, { once: true });
    return () => el.removeEventListener("animationend", done);
  }, []);
  return <main ref={ref} className="flex-grow">{children}</main>;
}
