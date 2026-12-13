import { Pause, Play } from "lucide-react";
import { useState } from "react";

interface MarqueeProps {
  items: string[];
  pauseLabel: string;
  playLabel: string;
}

/**
 * CSS marquee (40s linear). Pauses on hover and focus-within, has an explicit pause button
 * (WCAG 2.2.2), and is a static wrapped list under prefers-reduced-motion. The duplicated
 * group is aria-hidden so screen readers get the list once.
 */
export default function Marquee({ items, pauseLabel, playLabel }: MarqueeProps) {
  const [paused, setPaused] = useState(false);
  const group = (hidden: boolean) => (
    <ul className="rv-marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="rv-marquee-item">
          <span className="rv-marquee-dot" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="rv-marquee-wrap">
      <div className="rv-marquee" data-paused={paused}>
        <div className="rv-marquee-track">
          {group(false)}
          {group(true)}
        </div>
      </div>
      <button type="button" className="rv-marquee-toggle" onClick={() => setPaused((v) => !v)} aria-pressed={paused} aria-label={paused ? playLabel : pauseLabel}>
        {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}
