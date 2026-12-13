import Reveal from "@/components/motion/Reveal";
import SectionMarker from "@/components/motion/SectionMarker";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "@/contexts/LanguageContext";
import { copy, pick } from "./copy";

/** 10 / FAQ — Radix accordion. Answers are force-mounted so they exist in the prerendered HTML. */
export default function FaqSection() {
  const { language } = useLanguage();
  const en = language === "en";
  const c = copy.faq;
  return (
    <section id="faq" className="rv-section" aria-labelledby="faq-title">
      <div className="rv-container rv-split rv-split--faq">
        <Reveal className="rv-split-side">
          <SectionMarker number="10" label="FAQ" />
          <h2 id="faq-title" className="rv-h2 mt-5">{pick(c.h2, en)}</h2>
        </Reveal>
        <Reveal index={1} className="min-w-0">
          <Accordion type="single" collapsible className="rv-faq">
            {c.items.map((item, index) => (
              <AccordionItem key={index} value={`faq-${index}`} className="rv-faq-item">
                <AccordionTrigger className="rv-faq-trigger">{pick(item.q, en)}</AccordionTrigger>
                <AccordionContent forceMount className="rv-faq-answer">{pick(item.a, en)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
