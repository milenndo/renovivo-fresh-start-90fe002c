import { CalendarDays, Phone } from "lucide-react";
import { useInspectionRequest } from "@/contexts/InspectionRequestContext";
import { useLanguage } from "@/contexts/LanguageContext";

/** Fixed mobile actions, never replaces a form submission. Graphite bar, high-contrast light button. */
const MobileActionBar = () => {
  const { openModal } = useInspectionRequest();
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <nav aria-label={en ? "Quick contact" : "Бърз контакт"} className="fixed inset-x-0 bottom-0 z-action-bar border-t border-white/15 bg-graphite px-3 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 shadow-soft md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a href="tel:+359893712919" aria-label={en ? "Call Renovivo" : "Обади се"} className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-white/10 text-white">
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
        <button type="button" onClick={openModal} className="min-h-11 flex-1 rounded-md bg-surface px-2 text-sm font-semibold text-graphite transition-colors duration-fast hover:bg-surface-warm">
          {en ? "Book a free site visit" : "Заяви безплатен оглед"}
        </button>
        <button type="button" onClick={openModal} aria-label={en ? "Schedule site visit" : "Насрочи оглед"} className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-white/10 text-white">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
};

export default MobileActionBar;
