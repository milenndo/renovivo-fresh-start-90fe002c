/**
 * Homepage copy for the redesigned sections (BG default, EN second).
 * - Strings marked (existing) were already on the page and are unchanged.
 * - Strings marked (V1 §5) are the approved copy from docs/RENOVIVO_LIGHT_ARCHITECTURE_DIRECTION_V1.md, verbatim in BG.
 * - EN translations of (V1 §5) copy are new and need content-agent review.
 * - Strings marked (new) are neutral UI/accessibility labels.
 */
export type L = { bg: string; en: string };
export const pick = (l: L, en: boolean) => (en ? l.en : l.bg);
const l = (bg: string, en: string): L => ({ bg, en });

export const copy = {
  hero: {
    eyebrow: l("ЦЯЛОСТНИ РЕМОНТИ В СОФИЯ", "COMPLETE RENOVATIONS IN SOFIA"), // existing
    lead: l("Пространства, завършени с внимание", "Spaces finished with attention"), // existing
    accent: l("към всеки детайл.", "to every detail."), // existing
    sub: l("Ремонт от А до Я — с ясен план, контрол на качеството и прецизно изпълнение.", "From A to Z — a clear plan, controlled quality and precise execution."), // existing
    primary: l("Заяви безплатен оглед", "Book a free visit"), // existing
    secondary: l("Разгледай проектите", "View projects"), // existing
    micro: l("Един отговорен ръководител · Подробна оферта · Договорен обхват и срокове", "One accountable lead · Detailed quotation · Agreed scope and deadlines"), // V1 §5
    caption: l("Проектна визуализация", "Design visualisation"), // new (invariant 3)
    scroll: l("Към услугите", "Scroll to services"), // existing
  },
  trust: {
    label: l("Ремонтът е по-спокоен, когато процесът е ясен.", "A renovation is calmer when the process is clear."), // V1 §5
    items: [
      l("Един отговорен ръководител", "One accountable lead"),
      l("Количествено-стойностна оферта", "Itemised quotation (bill of quantities)"),
      l("Условия и срокове по договор", "Terms and deadlines set by contract"),
      l("Проследяване на изпълнението", "Progress tracking"),
      l("Гаранция съгласно договора", "Warranty as set out in the contract"),
    ],
    aria: l("Нашите ангажименти", "Our commitments"), // existing
    pause: l("Спри движението", "Pause scrolling text"), // new
    play: l("Пусни движението", "Resume scrolling text"), // new
  },
  projects: {
    eyebrow: l("АПАРТАМЕНТНИ ПРОЕКТИ", "APARTMENT PROJECTS"), // existing
    h2a: l("Обмислени пространства.", "Thoughtful spaces."), // existing
    h2b: l("Дом със свой характер.", "A home of your own."), // existing
    text: l(
      "От дневната до най-малкия детайл. Апартаментни интериори, които съчетават удобство, внимателно подбрани материали и практично разпределение.",
      "From the living room to the smallest detail. Explore apartment interiors that bring together everyday comfort, considered materials and practical layouts.",
    ), // existing
    note: l("Показаните проекти са проектни визуализации, не завършени обекти.", "The projects shown are design visualisations, not completed properties."), // new (invariant 3)
    cta: l("Разгледай проектите", "View the projects"), // existing
    badge: l("Проектна визуализация", "Design visualisation"), // new
    apartment: l("АПАРТАМЕНТ", "APARTMENT"), // existing
    rail: l("Апартаментни проекти — плъзни или използвай стрелките", "Apartment projects — swipe or use the controls"), // existing
    prev: l("Предишен проект", "Previous project"), // existing
    next: l("Следващ проект", "Next project"), // existing
    cursor: l("Виж", "View"), // new
  },
  services: {
    eyebrow: l("КАКВО ИЗПЪЛНЯВАМЕ", "OUR SERVICES"), // existing
    h2a: l("Един партньор", "One partner"), // existing
    h2b: l("за целия ремонт.", "for the whole renovation."), // existing
    text: l(
      "Организираме и изпълняваме ремонтните дейности като един последователен процес — с ясна отговорност и внимание към крайния резултат.",
      "One coordinated process and one responsible team — from the first plan to the finished result.",
    ), // existing
    cta: l("Виж всички услуги", "All services"), // existing
    items: [
      { bg: "Цялостен ремонт на апартамент", en: "Complete apartment renovation", d: l("Обновяване на жилища с координирани строителни, инсталационни и довършителни дейности.", "Renovating homes through coordinated construction, services and finishing work.") }, // name existing, desc V1 §5
      { bg: "Довършителни работи", en: "Interior finishing works", d: l("Превръщаме жилище по БДС в готово пространство, съобразено с начина ви на живот.", "We turn a shell-and-core (BDS) home into a finished space suited to the way you live.") },
      { bg: "Ремонт на къща", en: "House renovation", d: l("Планиране и изпълнение на комплексни ремонтни работи по индивидуалния проект.", "Planning and delivery of complex renovation work to the individual project.") },
      { bg: "Бани и специализирани решения", en: "Bathrooms and specialist finishes", d: l("Точни детайли, подходящи материали и устойчиво изпълнение в помещения с високи изисквания.", "Precise details, suitable materials and durable execution in demanding rooms.") },
    ],
  },
  process: {
    eyebrow: l("НАШИЯТ ПОДХОД", "OUR APPROACH"), // V1 §5
    h2: l("Добре организираният ремонт започва преди първия работен ден.", "A well-organised renovation begins before the first working day."), // V1 §5
    steps: [
      { n: l("Оглед", "Site visit"), d: l("Запознаваме се с обекта, нуждите и техническите ограничения.", "We get to know the property, your needs and the technical constraints.") },
      { n: l("Оферта", "Quote"), d: l("Уточняваме обхват, количества, материали, цена и срокове.", "We agree scope, quantities, materials, price and timelines.") },
      { n: l("Изпълнение", "Execution"), d: l("Координираме работите и комуникираме напредъка.", "We coordinate the work and keep you informed of progress.") },
      { n: l("Предаване", "Handover"), d: l("Преглеждаме крайния резултат и предаваме завършения обект.", "We review the final result and hand over the completed property.") },
    ],
    step: l("Стъпка", "Step"), // V1 §5
    cta: l("Обсъди своя проект", "Discuss your project"), // V1 §5
    nav: l("Стъпки на процеса", "Process steps"), // new
  },
  calc: {
    eyebrow: l("ПЛАНИРАНЕ НА БЮДЖЕТА", "PLAN YOUR BUDGET"), // existing
    h2a: l("Започнете с ориентир.", "Begin with an estimate."), // existing
    h2b: l("Продължете с точна оферта.", "Continue with a precise quote."), // existing
    text: l(
      "Посочете типа проект, площта и желаното ниво на завършване. Калкулаторът дава предварителен диапазон, който уточняваме след оглед и избор на материали.",
      "Choose the project type, the area and the desired finishing level. The calculator gives a preliminary range that we confirm after a visit and material selection.",
    ), // V1 §5
    under: l("Резултатът е информативен и не представлява договорна оферта.", "The result is indicative and is not a contractual quotation."), // V1 §5
  },
  detail: {
    eyebrow: l("ДЕТАЙЛЪТ ИМА ЗНАЧЕНИЕ", "DETAILS MATTER"), // existing
    h2a: l("Красивият интериор започва с работа,", "Beautiful interiors begin with"), // existing (split)
    h2b: l("която не се вижда.", "work you never see."), // existing (split)
    text: l(
      "Правилната подготовка, точните равнини и вниманието към детайла определят качеството дълго след финалната снимка.",
      "Precise preparation, correct levels and attention to every joint make the quality last.",
    ), // existing
    cta: l("Научи повече за подхода ни", "Learn more about our approach"), // existing
    alt: l("Детайл от интериорно покритие", "Close-up of a finishing detail"), // existing
    before: l("Преди", "Before"), // new
    after: l("След", "After"), // new
  },
  quality: {
    eyebrow: l("ДОВЕРИЕ В ПРАКТИКАТА", "TRUST IN PRACTICE"), // V1 §5
    h2: l("Как контролираме качеството", "How we control quality"), // owner-named section
    items: [
      l("Един отговорен ръководител координира договорените дейности.", "One accountable lead coordinates the agreed work."),
      l("Подробна оферта и предварително съгласуване на промените по обхвата.", "A detailed quotation, with changes to scope agreed in advance."),
      l("Подготовка на основата, точни равнини и правилни преходи.", "Careful preparation of the base, correct levels and proper transitions."),
      l("Проследяване на напредъка онлайн чрез Metra.", "Online progress tracking through Metra."),
      l("Преглед на крайния резултат при предаването на обекта.", "A review of the final result at handover."),
      l("Условията и срокът на гаранцията се описват в договора.", "The terms and duration of the warranty are set out in the contract."),
    ], // composed only from approved V1 §5 / existing Metra sentences
  },
  faq: {
    h2: l("Често задавани въпроси", "Frequently asked questions"), // V1 §5
    items: [
      { q: l("Колко струва цялостният ремонт?", "How much does a complete renovation cost?"), a: l("Зависи от състоянието на имота, площта, обхвата и избраните материали. Първоначалният диапазон се уточнява след оглед и подробна оферта.", "It depends on the condition of the property, its area, the scope and the materials chosen. An initial range is confirmed after a visit and a detailed quotation.") },
      { q: l("Може ли да поемете цялостната организация?", "Can you take on the whole organisation?"), a: l("Да, Renovivo координира договорените дейности с един отговорен ръководител.", "Yes. Renovivo coordinates the agreed work through one accountable lead.") },
      { q: l("Как се следи бюджетът?", "How is the budget monitored?"), a: l("Чрез подробна оферта и предварително съгласуване на промените по обхвата.", "Through a detailed quotation and by agreeing any change of scope in advance.") },
      { q: l("Каква гаранция предоставяте?", "What warranty do you provide?"), a: l("Условията и срокът на гаранцията се описват в договора. На сайта е посочена двугодишна гаранция за извършените работи.", "The terms and duration of the warranty are set out in the contract. The website states a two-year warranty for the work carried out.") },
    ],
  },
  cta: {
    eyebrow: l("ВАШИЯТ СЛЕДВАЩ ПРОЕКТ", "YOUR NEXT PROJECT"), // V1 §5
    h2: l("Нека започнем с ясен план.", "Let's begin with a clear plan."), // V1 §5
    text: l(
      "Разкажете ни за имота и идеята си. Ще обсъдим възможностите, ще организираме оглед и ще подготвим конкретна оферта.",
      "Tell us about the property and your idea. We will discuss the options, arrange a visit and prepare a concrete quotation.",
    ), // V1 §5
    primary: l("Заяви безплатен оглед", "Book a free visit"), // V1 §5
    call: l("Обади се:", "Call:"), // V1 §5
  },
} as const;
