import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Menu, Phone } from "lucide-react";
import Wordmark from "@/components/Wordmark";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useLanguage } from "@/contexts/LanguageContext";
import { useInspectionRequest } from "@/contexts/InspectionRequestContext";

const links = [
  { bg: "Начало", en: "Home", path: "/" },
  { bg: "Услуги", en: "Services", path: "/services" },
  { bg: "Проекти", en: "Projects", path: "/portfolio" },
  { bg: "Процес", en: "Process", path: "/#process" },
  { bg: "За нас", en: "About", path: "/about" },
  { bg: "Контакти", en: "Contact", path: "/contact" },
];

/**
 * Sticky header. Hides when scrolling down past 80px and returns on scroll up (or whenever
 * focus is inside it); a hairline appears after 8px. Mobile menu is a Radix dialog
 * (focus trap, Esc to close). All navigation items are real links in the HTML.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();
  const { openModal } = useInspectionRequest();
  const en = language === "en";

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = header.current;
      if (!el) return;
      const y = window.scrollY;
      el.dataset.scrolled = String(y > 8);
      const goingDown = y > last + 4;
      const goingUp = y < last - 4;
      if (goingDown && y > 80 && !el.contains(document.activeElement)) el.dataset.hidden = "true";
      else if (goingUp || y <= 80) el.dataset.hidden = "false";
      if (goingDown || goingUp) last = y;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const reveal = () => { if (header.current) header.current.dataset.hidden = "false"; };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    header.current?.addEventListener("focusin", reveal);
    const node = header.current;
    return () => {
      window.removeEventListener("scroll", onScroll);
      node?.removeEventListener("focusin", reveal);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const onNav = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    setMenuOpen(false);
    if (!path.startsWith("/#")) return;
    event.preventDefault();
    const id = path.substring(2);
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/");
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 180);
    }
    window.history.replaceState(null, "", path);
  };

  return (
    <header ref={header} data-hidden="false" data-scrolled="false" className="rv-header">
      <div className="rv-container flex h-16 items-center gap-3 xl:gap-6">
        <Link to="/" onClick={() => setMenuOpen(false)} className="mr-auto inline-flex min-h-11 shrink-0 items-center xl:mr-0" aria-label="RENOVIVO — начало">
          <Wordmark className="!w-[170px] sm:!w-[190px] xl:!w-[200px]" />
        </Link>
        <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label={en ? "Main navigation" : "Главна навигация"}>
          {links.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link key={link.path} to={link.path} onClick={(event) => onNav(event, link.path)} aria-current={active ? "page" : undefined} className="rv-nav-link group">
                {en ? link.en : link.bg}
                <span className={"rv-nav-line " + (active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>
        <a href="tel:+359893712919" className="hidden min-h-11 shrink-0 items-center gap-2 whitespace-nowrap px-2 text-sm font-semibold text-graphite xl:inline-flex" aria-label={en ? "Call Renovivo" : "Обадете се на Renovivo"}>
          <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> +359 89 371 29 19
        </a>
        <span className="hidden shrink-0 xl:block">
          <button type="button" onClick={openModal} className="rv-button-primary !min-h-11 !px-5">
            {en ? "Book a visit" : "Заяви оглед"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </span>
        <a href="tel:+359893712919" className="rv-icon-button xl:hidden" aria-label={en ? "Call Renovivo" : "Обади се на Renovivo"}>
          <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </a>
        <button type="button" onClick={() => setMenuOpen(true)} aria-haspopup="dialog" aria-expanded={menuOpen} className="rv-icon-button xl:hidden" aria-label={en ? "Open navigation menu" : "Отвори менюто"}>
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="right" className="!w-full !max-w-none gap-0 border-0 bg-canvas p-0 xl:hidden">
          <SheetTitle className="sr-only">{en ? "Navigation menu" : "Навигационно меню"}</SheetTitle>
          <SheetDescription className="sr-only">{en ? "Site pages and contact actions" : "Страници на сайта и бързи действия"}</SheetDescription>
          <nav id="renovivo-navigation" aria-label={en ? "Mobile navigation" : "Мобилна навигация"} className="rv-container flex h-full flex-col overflow-y-auto pb-8 pt-20">
            {links.map((link) => (
              <Link key={link.path} to={link.path} onClick={(event) => onNav(event, link.path)} className="rv-mobile-link">{en ? link.en : link.bg}</Link>
            ))}
            <button type="button" onClick={() => setLanguage(en ? "bg" : "en")} className="mt-2 min-h-11 self-start text-sm font-medium text-graphite underline underline-offset-4">{en ? "Български" : "English"}</button>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <button type="button" onClick={() => { setMenuOpen(false); openModal(); }} className="rv-button-primary w-full">{en ? "Book a free visit" : "Заяви безплатен оглед"}</button>
              <a href="tel:+359893712919" className="rv-text-link self-start"><Phone className="h-4 w-4" aria-hidden="true" /> +359 89 371 29 19</a>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
