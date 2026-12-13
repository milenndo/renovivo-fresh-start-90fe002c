import { useEffect, useRef } from "react";
import { REDUCED_MOTION_QUERY } from "./useMediaQuery";

/**
 * Round "view" label that follows the pointer (lerp 0.18) over any element carrying
 * `data-cursor-label`. Exists only for hover+fine pointers; system cursor stays visible.
 */
export default function CursorLabel({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const el = ref.current;
    if (!el) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, on = false;
    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      raf = Math.abs(tx - x) > 0.2 || Math.abs(ty - y) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const move = (event: PointerEvent) => {
      const hit = (event.target as Element | null)?.closest?.("[data-cursor-label]");
      tx = event.clientX;
      ty = event.clientY;
      if (hit) {
        if (!on) { on = true; x = tx; y = ty; el.dataset.on = "true"; }
        if (!raf) raf = requestAnimationFrame(loop);
      } else if (on) {
        on = false;
        el.dataset.on = "false";
      }
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="rv-cursor" data-on="false" aria-hidden="true">{text}</div>;
}
