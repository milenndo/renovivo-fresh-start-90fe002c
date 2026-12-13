import Marquee from "@/components/motion/Marquee";
import { useLanguage } from "@/contexts/LanguageContext";
import { copy, pick } from "./copy";

/** 03 / Trust strip — label + marquee of the five approved commitments. No numbers or ratings. */
export default function TrustSection() {
  const { language } = useLanguage();
  const en = language === "en";
  const c = copy.trust;
  return (
    <section aria-label={pick(c.aria, en)} className="rv-trust">
      <div className="rv-container rv-trust-grid">
        <p className="rv-trust-label">{pick(c.label, en)}</p>
        <Marquee items={c.items.map((item) => pick(item, en))} pauseLabel={pick(c.pause, en)} playLabel={pick(c.play, en)} />
      </div>
    </section>
  );
}
