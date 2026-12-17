const rooms=["Цяло жилище","Кухня","Баня","Дневна","Спалня","Друго"]
const audiences=[
 ["Имате жилище и мислите за ремонт","Разберете откъде да започнете и кои работи е разумно да направите заедно."],
 ["Купувате жилище и искате да знаете колко ще струва ремонтът","Включете бъдещите довършителни работи в сметката, преди да вземете решение."],
 ["Имате проект или свой екип и търсите контрол","Уточнете какво липсва в проекта и къде има смисъл от проверка на изпълнението."]
]
const journey=[
 ["Разкажете ни за ремонта","Посочете помещенията, състоянието и какво искате да промените. Снимките и бюджетът са по желание."],
 ["Уточняваме само необходимото","Ако информацията не стига, предлагаме безплатен разговор до 30 минути. Не е задължително да запазвате час."],
 ["Получавате ориентировъчна оферта","Изпращаме писмен бюджетен диапазон до 48 часа след уточняване на обхвата и получаване на нужните данни."],
 ["Вие решавате как да продължите","Можете да използвате ориентира за планиране или да поискате оглед и замер, 3D концепция, изпълнение или контрол."]
]
const services=[
 ["Бюджет с оглед и замер","Проверяваме състоянието и измерваме на място. Получавате количествено-стойностна сметка по позиции, която можете да използвате и с друг изпълнител."],
 ["Концепция и 3D визуализация","Разглеждаме разпределението, материалите и осветлението. Виждате как решенията работят заедно, преди да поръчате."],
 ["Изпълнение от Renovivo","Поемаме цялостни довършителни ремонти в София. Работим и по готов проект на вас или на вашия дизайнер."],
 ["Инвеститорски контрол","Когато имате свой екип, следим качеството и количествата по договорения обхват. Проверяваме отчетената работа и заявените плащания от ваше име."]
]
const questions=[
 ["Наистина ли е безплатно?","Да. Първият писмен ориентир и разговорът при нужда са безплатни. Огледът със замер и подробната КСС са отделна услуга."],
 ["Задължавам ли се да работя с Renovivo?","Не. Можете да използвате ориентира за планиране и сами да решите дали и с кого да продължите."],
 ["Колко точна е ориентировъчната оферта?","Даваме диапазон с описани допускания. Точна оферта се изготвя след оглед, замер и уточнени материали и обхват."],
 ["Трябва ли да имам готов проект?","Не. Можете да започнете с описание и снимки. Ако вече имате проект, ще го вземем предвид."],
 ["Работите ли с чужд проект или екип?","Да. Можем да изпълним готов проект или да предложим инвеститорски контрол на вашия екип. Това не е строителен надзор по ЗУТ."]
]
const faq={"@context":"https://schema.org","@type":"FAQPage",mainEntity:questions.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}
const arrow=<span aria-hidden="true">↗</span>
const cta=<a className="button kv-cta" href="#zayavka">Поискайте безплатна оферта {arrow}</a>
export function Konsultacia(){
 return <div className="kv">
 <section className="wrap kv-hero" aria-labelledby="kv-title"><div>
 <div className="tag">Renovivo · София</div>
 <h1 id="kv-title">Безплатна ориентировъчна <em>оферта за ремонт</em></h1>
 <p>Разкажете ни какво искате да промените. Ще получите писмен бюджетен диапазон, предложение как да решите проблема и план откъде да започнете.</p>
 {cta}<p className="kv-note">До 4 безплатни оценки седмично. Без задължение да изберете Renovivo.</p>
 </div><aside className="kv-summary" aria-label="Какво включва офертата">
 <div className="tag">Преди да започнете</div><h2>Какво ще знаете</h2>
 <ul><li>Колко да предвидите</li><li>Кое да направите първо</li><li>Какво да потвърдите на оглед</li></ul>
 <p>Подреждаме дейностите в нашата система за количествено-стойностни сметки (КСС). Така можем да подготвим първия ориентир без такса.</p>
 </aside></section>
 <section className="wrap kv-section" aria-labelledby="kv-audience"><div className="tag">За кого е</div><h2 id="kv-audience">Вземете решение <em>с бюджет пред себе си</em></h2>
 <div className="kv-grid kv-three">{audiences.map(([h,p])=><article key={h}><h3>{h}</h3><p>{p}</p></article>)}</div></section>
 <section className="wrap kv-section kv-tinted" aria-labelledby="kv-journey"><div className="tag">От запитване до решение</div><h2 id="kv-journey">Как протича</h2>
 <ol className="kv-steps">{journey.map(([h,p],i)=><li key={h}><div className="kv-step-no">{String(i+1).padStart(2,"0")}</div><div><h3>{h}</h3><p>{p}</p></div></li>)}</ol></section>
 <section className="wrap kv-section kv-two" aria-labelledby="kv-result"><div><div className="tag">Писменият резултат</div><h2 id="kv-result">Какво получавате</h2><p>Ориентировъчната оферта помага да вземете решение. Не е фиксирана договорна цена.</p></div>
 <ul className="kv-check"><li>Бюджетен диапазон в EUR и допусканията зад него</li><li>Кои работи са първи и кои могат да почакат</li><li>Какви документи, размери или проверки ще трябват</li><li>Кога е разумно да започнете според състоянието на имота и обхвата</li></ul></section>
 <section className="wrap kv-section kv-tinted" aria-labelledby="kv-market"><div className="tag">Пазарен контекст</div><h2 id="kv-market">Защо да планирате сега</h2>
 <div className="kv-grid kv-two"><article><h3>Разходи в строителството</h3><p>През второто тримесечие на 2026 г. разходите в строителството са с 9,6% по-високи спрямо същото тримесечие на 2025 г., а цените на производител на строителни материали на вътрешния пазар са с 10,0% по-високи.</p></article>
 <article><h3>Вписани продажби в София</h3><p>През третото тримесечие на 2026 г. вписаните продажби в Службата по вписванията в София са с 21,2% по-малко спрямо година по-рано.</p></article></div>
 <p><strong>Не разчитайте, че чакането само по себе си ще поевтини ремонта. По-спокойният пазар дава време да планирате проекта.</strong></p>
 <p className="kv-note">Източници: <a href="https://www.nsi.bg/announcement/indeksi-na-razhodite-v-stroitelstvoto-9686">НСИ</a> · Агенция по вписванията, <a href="https://www.registryagency.bg/media/filer_public/2026/10/01/07-09-2026.pdf">справка за 2026 г.</a> и <a href="https://www.registryagency.bg/media/filer_public/2025/10/03/07-09-2025.pdf">справка за 2025 г.</a></p></section>
 <section className="wrap kv-section" aria-labelledby="kv-services"><div className="tag">Само ако решите да продължите</div><h2 id="kv-services">Четири възможности</h2>
 <div className="kv-grid kv-two">{services.map(([h,p],i)=><article key={h}><h3>{h}</h3><p>{p}</p>{i===3&&<p className="kv-note">Това не е строителен надзор по ЗУТ. Контролираме изпълнението от името на собственика.</p>}<strong className="kv-price">Цена след консултацията</strong></article>)}</div></section>
 <section className="wrap kv-section kv-tinted kv-two kv-apply" id="zayavka" aria-labelledby="kv-form"><div><div className="tag">Безплатна оценка</div><h2 id="kv-form">Разкажете ни <em>какво планирате</em></h2><p>Не е нужен готов проект. Колкото по-ясно опишете промяната, толкова по-полезен ще е ориентирът.</p><p className="kv-note">Пробна форма: въведените данни и снимки не се изпращат и не се съхраняват от страницата.</p></div>
 <form id="kv-request" method="post" className="kv-form">
 <div className="kv-fields"><label>Име *<input name="name" autoComplete="name" required minLength={2} maxLength={70}/></label>
 <label>Телефон *<input name="phone" type="tel" autoComplete="tel" required maxLength={24} inputMode="tel"/></label></div>
 <label>Имейл<input name="email" type="email" autoComplete="email" maxLength={150}/></label>
 <fieldset><legend>Какво ремонтирате?</legend><div className="kv-options">{rooms.map(room=><label key={room}><input type="checkbox" name="room" value={room}/>{room}</label>)}</div></fieldset>
 <div className="kv-fields"><label>Площ в м²<input name="area" type="number" step="any" min="0.1" max="100000" inputMode="decimal"/></label>
 <label>Ориентировъчен бюджет в EUR<input name="budget" type="number" step="any" min="0" inputMode="decimal"/></label></div>
 <label>Състояние<select name="condition" defaultValue=""><option value="">Изберете, ако знаете</option><option>Ново строителство без довършване</option><option>Обитавано — за освежаване</option><option>Цялостна подмяна</option></select></label>
 <fieldset><legend>Имате ли проект?</legend><div className="kv-options">{["Да","Не","Частично"].map(value=><label key={value}><input type="radio" name="project" value={value}/>{value}</label>)}</div></fieldset>
 <label>Кратко описание<textarea name="description" rows={4} maxLength={1500} placeholder="Какво искате да промените?"/></label>
 <label>Снимки по желание<input name="photos" type="file" accept="image/*" multiple/></label>
 <label>Удобен ден и час за разговор при нужда<input name="time" type="text" maxLength={100}/></label>
 <div className="kv-consent"><input id="kv-consent" name="consent" type="checkbox" required/><label htmlFor="kv-consent">Съгласен/съгласна съм данните ми да се обработват за отговор на запитването. *</label></div>
 <a className="kv-privacy" href="/privacy">Политика за поверителност</a>
 <button className="button kv-cta" type="submit" disabled>Поискайте безплатна оферта {arrow}</button>
 <div id="kv-success" className="kv-success" role="status" aria-live="polite" tabIndex={-1} hidden>Пробната заявка е попълнена успешно. Нищо не е изпратено.</div>
 <noscript><p>За пробата е нужен JavaScript. Можете да се свържете с нас по телефон или имейл.</p></noscript>
 </form></section>
 <section className="wrap kv-section kv-two" aria-labelledby="kv-faq"><div><div className="tag">Преди заявката</div><h2 id="kv-faq">Чести въпроси</h2></div><div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section className="wrap kv-section kv-tinted kv-two kv-last" aria-labelledby="kv-last"><div><div className="tag">Следваща стъпка</div><h2 id="kv-last">Започнете с ориентир</h2>{cta}</div><address><a href="tel:+359893712919">+359 89 371 29 19</a><a href="mailto:office@renovivo.bg">office@renovivo.bg</a></address></section>
 </div>
}
export function KonsultaciaFaq(){
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq)}}/>
}
