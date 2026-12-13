import { useEffect, useRef, type ReactNode } from "react";
import { REDUCED_MOTION_QUERY } from "./useMediaQuery";

/** Moves its child up to 6px toward the pointer. Fine pointers only; never on touch/reduced motion. */
export default function MagneticButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  const wrap = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const box = wrap.current;
    const el = inner.current;
    if (!box || !el) return;
    const move = (event: PointerEvent) => {
      const r = box.getBoundingClientRect();
      const dx = (event.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (event.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.transform = `translate3d(${(Math.max(-1, Math.min(1, dx)) * 6).toFixed(1)}px, ${(Math.max(-1, Math.min(1, dy)) * 6).toFixed(1)}px, 0)`;
    };
    const reset = () => { el.style.transform = ""; };
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", reset);
    return () => {
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", reset);
    };
  }, []);
  return (
    <span ref={wrap} className={"rv-magnetic " + className}>
      <span ref={inner} className="rv-magnetic-inner">{children}</span>
    </span>
  );
}
