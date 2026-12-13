import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  /** intrinsic image size, reserves space (no layout shift) */
  width?: number;
  height?: number;
}

/**
 * Accessible before/after comparison. The handle is a WAI-ARIA slider: arrows move 5%,
 * Home/End jump to the ends. Pointer drag works for mouse, touch and pen; vertical page
 * scroll is preserved (touch-action: pan-y). Both photographs have text alternatives.
 * Currently not rendered on the homepage: see home/sections/homeConfig.ts (real photos only).
 */
export const BeforeAfterSlider = ({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
  beforeLabel = "Преди",
  afterLabel = "След",
  width = 1600,
  height = 1000,
}: BeforeAfterProps) => {
  const [position, setPosition] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const labelId = useId();

  const moveTo = (clientX: number) => {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPosition(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
  };
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    moveTo(event.clientX);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => { if (dragging.current) moveTo(event.clientX); };
  const onPointerUp = () => { dragging.current = false; };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 5;
    const next = event.key === "ArrowLeft" || event.key === "ArrowDown" ? position - step : event.key === "ArrowRight" || event.key === "ArrowUp" ? position + step : event.key === "Home" ? 0 : event.key === "End" ? 100 : null;
    if (next === null) return;
    event.preventDefault();
    setPosition(Math.max(0, Math.min(100, next)));
  };

  return (
    <div
      ref={frame}
      className="rv-ba"
      style={{ aspectRatio: `${width} / ${height}`, ["--pos" as string]: `${position}%` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <img src={afterImage} alt={afterAlt} width={width} height={height} loading="lazy" decoding="async" draggable={false} className="rv-ba-img" />
      <img src={beforeImage} alt={beforeAlt} width={width} height={height} loading="lazy" decoding="async" draggable={false} className="rv-ba-img rv-ba-before" />
      <span className="rv-ba-label rv-ba-label--before" aria-hidden="true">{beforeLabel}</span>
      <span className="rv-ba-label rv-ba-label--after" aria-hidden="true">{afterLabel}</span>
      <span id={labelId} className="sr-only">{beforeLabel} / {afterLabel}</span>
      <div
        role="slider"
        tabIndex={0}
        aria-labelledby={labelId}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${beforeLabel}: ${Math.round(position)}%`}
        onKeyDown={onKeyDown}
        className="rv-ba-handle"
      >
        <span className="rv-ba-knob" aria-hidden="true">‹ ›</span>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
