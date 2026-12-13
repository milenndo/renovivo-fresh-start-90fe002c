import { useLanguage } from "@/contexts/LanguageContext";

/** Client-portal note, shown inside section 09. Copy unchanged; layout is a bordered panel. */
export default function Metra() {
  const { language } = useLanguage();

  return (
    <section aria-labelledby="metra-title" className="rv-metra">
      <h3 id="metra-title" className="rv-h3">
        {language === "en"
          ? "See what’s happening with your renovation. Every day."
          : "Виждате какво се случва с ремонта ви. Всеки ден."}
      </h3>
      <p className="rv-body mt-4 max-w-[40rem] text-ink-muted">
        {language === "en"
          ? "With Metra, Renovivo’s client portal, you can track your renovation progress online. Whether you’re at work, in another city, or abroad, you can check what’s happening on site."
          : "С Metra, клиентския портал на Renovivo, следите напредъка на обекта си онлайн. Дори когато сте на работа, в друг град или в чужбина, можете да проверите какво се случва с ремонта ви."}
      </p>
    </section>
  );
}
