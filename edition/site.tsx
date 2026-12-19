import {renderToStaticMarkup} from "react-dom/server"
import type {ReactNode} from "react"
import {portfolioProjects as existing} from "../src/data/portfolioProjects"
import {renovationPosts2026} from "../src/data/blog-posts-2026"
import {getPlanningRenovationPost,getMicrocementPost} from "../src/data/blog-posts-local"
import BlogContent from "../src/components/BlogContent"
import {chapters,steps,questions} from "./content"

import {Seo,Trail} from "./seo"
import {Scope,Details} from "./scope"
import {additions,Studio,Visit,Portal} from "./studio"
import {homes} from "./homes.js"
import {Cover,Build,Collection,Offers,Residence} from "./collection"
import {Coatings,CoatingDetail,isCoating} from "./coatings"
const projects=existing
const link=(slug="")=>"/"+slug
const nav=[["services/interior-design","Проектиране"],["services","Ремонти"],["portfolio","Интериори"],["model","3D разходка"],["metra","Metra"],["budget","Бюджет"],["investitori","За инвеститори"]]
type Post={slug:string,title:string,excerpt:string,content:string,category:string,image_url:string,created_at?:string,updated_at?:string,meta_title?:string|null,meta_description?:string|null,sources?:string[][]}
const researchArticles:Post[]=[
  {
    "slug": "ravninnost-i-finish",
    "title": "Равна стена не означава само гладка шпакловка",
    "excerpt": "Геометрията, финишът и осветлението са три отделни решения. Уточнете ги преди подготовката на стената.",
    "category": "Строителна прецизност",
    "image_url": "/images/services/drywall-details.webp",
    "content": "## Гладкостта не е равнинност\nЕдна стена може да е гладка на допир и въпреки това да има отклонения от равнината. Проверката с прав мастар и измерване на просвета оценява геометрията; вертикалността се проверява отделно. Дължината на измервателната база, местата за проверка и допустимите отклонения трябва да са определени предварително.\n## Какво означава Q4\nСтепените Q1–Q4 описват обработката на повърхността на гипсовите плоскости. Q4 включва обработка на цялата повърхност, но сама по себе си не гарантира определена геометрична равнинност или липса на сенки при всякакво осветление. При планирано странично осветление условията за визуална оценка се уточняват още при проектирането.\n## Защо цената е различна\nПовишените изисквания към геометрията и финиша могат да наложат допълнителна подготовка, технологично време и проверки. Затова се описват и остойностяват отделно в офертата. Стандартното изпълнение също трябва да отговаря на договорените технически критерии.",
    "sources": [["IGG — Merkblatt 2, повърхностни качества","https://www.gips.de/fileadmin/user_upload/download/merkblaetter/gipsplatten_und_gipsfaserplatten/IGG-Merkblaetter_Aktuell/IGG_MB2_Oberflaechen_-_Stand_2017_-_Adressenaenderung_2025.pdf"],["DIN 18202 — геометрични допуски","https://www.dinmedia.de/en/standard/din-18202/307314612"]],
    "created_at": "2026-12-19T00:00:00+02:00",
    "updated_at": "2026-12-19T00:00:00+02:00"
  },
  {
    "slug": "parket-i-granitogres-prehod",
    "title": "Двата пода се срещат още на чертежа",
    "excerpt": "Преходът между паркет и гранитогрес започва с височините на слоевете, а не с избора на лайсна.",
    "category": "Материали и детайли",
    "image_url": "/edition/oak.webp",
    "content": "## Нивото е сбор от слоеве\nДебелината на видимото покритие е само част от общата височина. Замазката, подготовката, лепилото или подложката и самата настилка трябва да бъдат разгледани заедно. При затворена врата позицията на прехода може да се съобрази с крилото.\n## Движението на дървото\nПаркетът реагира на условията на средата. Необходимите фуги зависят от продукта, размера на полето и начина на монтаж. Следват се инструкциите на производителя; конструктивните фуги не се премахват само заради външния вид.\n## Избор преди изпълнение\nПреходът, нивата, вратите и необходимите отстояния се съгласуват преди подготовката на пода. Индивидуалните детайли с повишени изисквания се оценяват според сложността и ресурсите.",
    "sources": [
      [
        "Kährs — технически въпроси за настилки",
        "https://www.kahrs.com/global/b2b/faq/faq-floor"
      ],
      [
        "HARO — полагане чрез лепене",
        "https://www.haro.com/en/products/parquet/installation/boden-verkleben/"
      ]
    ],
    "created_at": "2026-12-19T00:00:00+02:00",
    "updated_at": "2026-12-19T00:00:00+02:00"
  },
  {
    "slug": "zvukoizolacia-na-zhilishte",
    "title": "Тишината не се измерва с почукване по стената",
    "excerpt": "Коравината на една облицовка и звукоизолацията между две помещения са различни характеристики.",
    "category": "Акустика",
    "image_url": "/images/services/drywall-attic.webp",
    "content": "## Цялата конструкция има значение\nЗвукоизолацията зависи от състава на стената, връзките, преминаванията на инсталации и обходните пътища през съседни конструкции. Масата на една плоскост или звукът при почукване не са достатъчни за оценка.\n## Лаборатория и реален обект\nПоказателят на изпитана система не представлява автоматично постигнат резултат в жилището. При необходимост от доказване на конкретна акустична характеристика се предвижда измерване на място от компетентен специалист.\n## Проектиране според предназначението\nИзискванията за спалня, работно помещение и дневна до общ коридор могат да се различават. Повишената акустична защита се проектира и остойностява според конкретните условия.",
    "sources": [
      [
        "ISO 12354-1 — оценка на акустичните характеристики",
        "https://www.iso.org/standard/70242.html"
      ],
      [
        "ISO 16283-1 — измервания на място",
        "https://www.iso.org/standard/55997.html"
      ]
    ],
    "created_at": "2026-12-19T00:00:00+02:00",
    "updated_at": "2026-12-19T00:00:00+02:00"
  },
  {
    "slug": "kompaktno-zhilishte-sahranenie",
    "title": "Квадратните метри, които не се виждат",
    "excerpt": "В малкото жилище маршрутът от входа, съхранението и отварянето на мебелите определят усещането за пространство.",
    "category": "Интериор и функция",
    "image_url": "/studio/56-0.webp",
    "content": "## Започнете от ежедневието\nКъде остават обувките, чантите, прахосмукачката и багажът? Къде преминава човек, когато вратата на шкафа е отворена? Отговорите са по-важни от визуалното запълване на свободните стени.\n## Мебелите организират пространството\nНепрекъсната зона за съхранение може да освободи останалата част от жилището. Това е проектантска възможност, а не универсално правило. Проверяват се проходите, светлината, достъпът за обслужване и инсталациите. Промените по прегради и мокри зони изискват отделна техническа и нормативна проверка.\n## Разгледайте концепцията\nВ колекцията на Renovivo има проектна концепция за апартамент от 56 м². Тя показва един възможен подход към организиране на компактно жилище, а не документиран завършен обект.",
    "sources": [],
    "created_at": "2026-12-19T00:00:00+02:00",
    "updated_at": "2026-12-19T00:00:00+02:00"
  }
];
const articles:Post[]=[...researchArticles,
 {title:"Как да сравните две оферти за ремонт",slug:"sravnenie-na-oferti",image_url:"/images/home/budget.jpg",category:"Бюджет",excerpt:"Еднаквите квадратни метри не означават еднаква работа. Ето как да проверите какво стои зад крайната сума.",content:`## Първо сравнете обхвата
Отворете двете оферти на една и съща стая. При боядисването например проверете дали са включени защитата на дограмата, отстраняването на старото покритие, поправките по основата и почистването. Празното поле означава въпрос към изпълнителя.
## Отделете количеството от единичната цена
Две различни суми за една стена могат да идват от начина на измерване. Поискайте квадратурата и уточнете как се отчитат отворите и откосите. После сравнете цената за една и съща подготовка и един и същ материал.
## Проверете доставките
За всяка по-голяма покупка запишете кой я избира, поръчва, транспортира и приема. Ако в едната оферта материалът е включен, а в другата го купувате вие, добавете този разход преди сравнението. Сравнявайте сумите на една и съща база за ДДС.
## Уговорете как се променя цената
Попитайте как ще разберете за скрит проблем след демонтажа. Поискайте снимка, описание, цена и отражение върху срока. Запазете писменото решение заедно с първата оферта.`},
 {title:"Какво остава зад готовата стена",slug:"dosie-na-remonta",image_url:"/images/services/drywall-attic.webp",category:"Контрол",excerpt:"Снимките преди затваряне на стените са полезни и години след предаването на ключа.",content:`## Общ кадър преди детайла
Снимка само на тръба трудно се свързва с конкретна стена след ремонта. Затова първо показваме цялата стена с постоянен ориентир като врата или прозорец. След това идват близките кадри на връзките.
## Подреждане по помещения
Към снимката добавяме помещение, етап и описание на видимото. Така при теч можете да насочите специалиста към конкретната зона. Снимките са ориентир и не заменят проверката на място.
## Промените остават при вас
Когато проектното положение на кухненски извод се промени, важна е последната изпълнена позиция. Запазете снимката и писменото решение до съответния чертеж.
## При следваща промяна на дома
За новия собственик е полезно да знае какво е сменено и къде има достъп за обслужване. При предаване на копия отделете личните данни от техническата документация.`},
 ...renovationPosts2026,
 {...getPlanningRenovationPost("bg"),image_url:"/edition/M3.webp"},
 {...getMicrocementPost("bg"),image_url:"/edition/M1.webp"}
]
const num=(n:number)=>String(n+1).padStart(2,"0")
const arrow=<svg className="arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
const more=(url:string,text:string,cls="more")=><a className={cls} href={link(url)}>{text}{arrow}</a>
const logo=<a className="logo" href={link()} aria-label="Renovivo, начало"><img src="/brand/renovivo-icon-dark.svg" width="43" height="45" alt=""/>RENOVIVO</a>
const phone=<a href="tel:+359893712919">+359 89 371 29 19</a>
const mail=<a href="mailto:office@renovivo.bg">office@renovivo.bg</a>
const tag=(text:string)=><span className="tag">{text}</span>
function photo(src:string,alt:string,cls=""){
 return <figure className={cls}><img loading="lazy" decoding="async" src={src} alt={alt}/><figcaption>Проектен пример</figcaption></figure>
}
function Header({path}:{path:string}){
 return <><a href="#main" className="skip">Към съдържанието</a><header>{logo}
 <nav id="nav" aria-label="Навигация">{nav.map(([url,label])=><a key={url} aria-current={(path===url||(path.startsWith("portfolio/")&&url==="portfolio"))?"page":undefined} href={link(url)}>{label}</a>)}<a href="/konsultacia">Безплатна оферта</a><a className="mobile" href="/about">За нас</a><a className="mobile" href="/blog">Журнал</a><a className="mobile" href={link("contact")}>Контакт</a></nav>
 {more("contact","Заявете оглед","outline")}
 <button className="mobile menu" aria-controls="nav" aria-expanded="false" aria-label="Меню"><span/><span/></button></header></>
}
function Footer({path}:{path:string}){
 return <>{path!=="contact"&&<section className="closing"><div>{tag("Първа среща")}<h2>Площ, план, <em>състояние.</em></h2><p>Опишете имота и целта на ремонта. Оттам започва конкретното задание.</p></div>{more("contact","Заявете оглед","button")}</section>}
 <footer><div>{logo}<p>Интериорно проектиране и цялостни ремонти в София</p></div>
 <div>{phone}{mail}<span>Понеделник – петък<br/>08:00 – 18:00</span></div>
 <div>{nav.map(([u,t])=><a key={u} href={link(u)}>{t}</a>)}</div>
 <div>{more("about","За нас")}{more("blog","Журнал")}{more("services/specialized-coatings","Специализирани покрития")}{more("contact","Контакти")}</div>
 <aside>© Renovivo <a href={link("privacy")}>Поверителност</a><a href="#top">Нагоре ↑</a></aside></footer></>
}
function Process({full=false}={}){
 return <section className="split process" id="process">
 {photo(steps[0][3],steps[0][0],"portrait")}
 <div>{tag("Как работим")}<h2>От първия оглед<br/><em>до ключа.</em></h2>
 {steps.map(([title,text,result,src],i)=><details key={title} open={i===0} data-photo={src}><summary><small>{num(i)}</small>{title}</summary><p>{text}</p><p><strong>{result}</strong></p></details>)}
 <p>Подбираме качествени съвместими системи — от грундове, шпакловки, лепила и хидроизолация до инженерно дърво, паркет с рисунък, гранитогрес, естествен камък и устойчиви интериорни бои. Класът и конкретните продукти се уточняват по проект и бюджет; цветът и финишът се одобряват с мостри.</p>{!full&&more("services","Какво включва ремонтът")}</div></section>
}
function Interiors({all=false}){
 return <><Collection all={all}/>{all&&<div className="wrap rv-archive"><details><summary>Още пет разпределения на апартаменти</summary>{projects.map(p=><p key={p.id}><a href={link("portfolio/"+p.id)}>{p.title.bg} ↗</a></p>)}</details></div>}</>
}
function FAQ(){
 return <section className="split faq">{tag("Чести въпроси")}<div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
}
function Budget(){
 return <section className="split budget" id="estimator"><div>{tag("Цена на ремонта")}<h2>Първи ориентир<br/><em>за бюджета.</em></h2><p>Въведете площта и изберете ниво. Сумата включва ориентировъчни разходи за труд и материали, без ДДС.</p>
 <p>След оглед измерваме действителните количества и подготвяме индивидуална оферта по позиции.</p><p>Обхватът и нивото на прецизност са различни характеристики. Повишените изисквания за равнинност, акустика и индивидуални детайли се уточняват и остойностяват отделно.</p></div>
 <div className="calc"><label htmlFor="area">Площ на жилището в м²</label><input id="area" type="number" inputMode="decimal" min="1" max="100000" step="any" defaultValue="80" required/>
 <fieldset><legend>Ниво на изпълнение</legend>{[["База","100–300 €/м²"],["До ключ","301–500 €/м²"],["Премиум","от 500 €/м²"]].map(([label,price],i)=><label key={label}><input type="radio" name="level" value={i} defaultChecked={i===1}/>{label}<span>{price}</span></label>)}</fieldset>
 <p id="levelHint">За цялостно изпълнение до готови за ползване помещения.</p>
 <p><small>Публикуваните диапазони са предварителни ориентири, не оферта. Не включват автоматично мебели, уреди, климатизация или индивидуални специализирани детайли. Потвърждаваме обхвата и цената след оглед.</small></p><small>Ориентировъчна стойност без ДДС</small><output aria-live="polite">24 080 – 40 000 €</output>
 {more("contact","Обсъдете бюджета","button")}</div></section>
}

function FlipCalculator(){
 const groups=[
 {title:"01 / Покупка и продажба",fields:[["purchase","Покупна цена (€)",130000,0,100000000,1000],["sale","Очаквана крайна продажна цена (€)",205000,0,100000000,1000],["buyFees","Разходи по покупката (%)",4,0,30,0.1],["sellFees","Комисиона и разходи по продажбата (%, с ДДС, ако се начислява)",3.6,0,30,0.1]]},
 {title:"02 / Ремонт и обзавеждане",fields:[["area","Реална площ за ремонт (м²)",65,1,10000,1],["works","СМР с материали (€/м²)",320,0,10000,10],["furniture","Кухня и мебели (€)",12000,0,10000000,100],["appliances","Уреди и осветителни тела (€)",3000,0,10000000,100],["design","Проектиране и координация (€)",1500,0,10000000,100],["reserve","Резерв върху ремонт и обзавеждане (%)",10,0,100,1]]},
 {title:"03 / Срок, финансиране и данъци",fields:[["months","Месеци до продажбата или първия наем",5,0,120,1],["monthly","Месечни разходи за имота (€)",250,0,1000000,10],["finance","Лихви и банкови такси до реализацията (€)",0,0,10000000,100],["other","Други разходи (€)",1500,0,10000000,100],["credit","Потвърден данъчен кредит при облагаема продажба (€)",0,0,100000000,100]]}
 , {title:"04 / Доход от наем",fields:[["rent","Месечен наем без ДДС, ако се начислява (€)",850,0,10000000,10],["vacancy","Месеци без наем годишно",1,0,12,0.5],["operating","Годишни разходи на собственика (€)",900,0,10000000,50],["management","Управление (% от събрания наем)",5,0,100,1],["annualFinance","Годишни лихви и банкови такси след отдаване (€)",0,0,10000000,50],["baseRent","Наем при по-скромно завършване (€)",650,0,10000000,10],["upgradeCost","Допълнителна инвестиция спрямо по-скромното завършване (€)",10000,0,10000000,100],["extraOperating","Допълнителна годишна поддръжка спрямо него (€)",200,0,10000000,50]]}
 ] as const;
 return <section className="wrap" id="flip-calculator">
 <style>{"\n#flip-calculator{background:var(--sand);padding-block:clamp(36px,6vw,90px)}\n#flip-calculator .flip-intro{max-width:76ch;margin-bottom:32px}\n#flip-calculator .flip-layout{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,4vw,70px);align-items:start}\n#flip-calculator fieldset{border:0;border-top:1px solid var(--line);margin:0 0 24px;padding:18px 0 0;min-width:0}\n#flip-calculator legend{font-size:14px;font-weight:600;padding-right:12px}\n#flip-calculator .flip-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}\n#flip-calculator label{display:flex;flex-direction:column;gap:6px;font-size:13px;line-height:1.4}\n#flip-calculator input{width:100%;min-width:0;box-sizing:border-box;font:inherit;color:var(--ink);background:var(--paper);border:1px solid var(--line);padding:11px 9px;border-radius:0;font-size:16px}\n#flip-calculator .flip-presets{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}\n#flip-calculator button{font:inherit;font-size:13px;padding:8px 12px;border:1px solid var(--line);background:var(--paper);color:var(--ink);cursor:pointer}\n#flip-calculator .flip-summary{border-top:1px solid var(--line);padding-top:18px}\n#flip-calculator .flip-metric{display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid var(--line);padding:12px 0;font-size:14px}\n#flip-calculator .flip-metric strong{white-space:nowrap;font-variant-numeric:tabular-nums}\n#flip-calculator .flip-total{font-size:clamp(30px,4vw,54px);line-height:1.15;margin:6px 0 20px;font-variant-numeric:tabular-nums}\n#flip-calculator table{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}\n#flip-calculator th,#flip-calculator td{text-align:right;border-bottom:1px solid var(--line);padding:12px 5px}\n#flip-calculator th:first-child{text-align:left}\n#flip-calculator .flip-note{font-size:12px;line-height:1.65;max-width:80ch}\n#flip-calculator .flip-table{overflow-x:auto;margin:22px 0}\n@media(max-width:850px){#flip-calculator .flip-layout{grid-template-columns:1fr}}\n@media(max-width:380px){#flip-calculator .flip-fields{grid-template-columns:1fr}}\n"}</style>
 <div className="flip-intro"><div className="tag">Инвестиционна сметка / Продажба и наем</div><h2>Преди да купите.<br/><em>Проверете числата.</em></h2><p>Сравнете препродажба след ремонт (Fix &amp; Flip) с дългосрочно отдаване (Buy-to-Let). Изберете интериор и ниво на изпълнение, след което настройте бюджета и приходите според конкретния имот.</p><p>Началните числа са примерен сценарий, не оферта или оценка на имота. Въвеждайте крайните платими суми с ДДС, когато е начислен. Разходите по покупката и продажбата включват всички приложими такси и комисиони. Началната комисиона при продажба е 3,6% (3% + 20% ДДС); променете я според договора с брокера.</p></div>
 <div className="flip-layout"><form aria-label="Данни за инвестицията"><fieldset><legend>Интериорна посока</legend><label>Концепция<select name="concept" defaultValue="warm"><option value="warm">Топъл минимализъм — дъб, меки тонове, текстил</option><option value="urban">Градски контраст — графит, дърво, ясни линии</option><option value="natural">Естествена материалност — минерални тонове и паркет</option></select></label><p className="flip-note" data-concept-note>Топъл минимализъм: съгласувана цветова гама, вградени мебели и функционално осветление.</p><p className="flip-note">Концепцията не определя автоматично цената. <a href="/portfolio">Разгледайте проектните концепции на Renovivo.</a></p></fieldset><fieldset><legend>Ниво на завършване — примерни бюджети</legend><div className="flip-presets"><button type="button" data-finish="practical">Практично</button><button type="button" data-finish="design">Дизайнерско</button><button type="button" data-finish="precision">Повишена прецизност</button></div><p data-finish-note className="flip-note">Дизайнерско: индивидуална кухня и мебели, естествен паркет, вградена санитария и съгласувано осветление. Изберете ниво, за да попълните примерни разходи според площта, след това ги редактирайте. Това не е оферта.</p><p className="flip-note">При всички нива: приложимите технически изисквания, безопасност и надеждност не се намаляват. Старо строителство и скрити дефекти изискват отделна оценка.</p></fieldset>{groups.map(g=><fieldset key={g.title}><legend>{g.title}</legend><div className="flip-fields">{g.fields.map(([name,label,value,min,max,step])=><label key={name}>{label}<input name={name} type="number" inputMode="decimal" min={min} max={max} step="any" defaultValue={value} required/></label>)}</div>{g.title.startsWith("02")&&<><div className="flip-presets"><button type="button" data-flip-preset="320">Пример за СМР · 320 €/м²</button><button type="button" data-flip-preset="420">По-голям обхват СМР · 420 €/м²</button></div><p className="flip-note">Примерни настройки за планиране, не утвърдени тарифи. СМР включват труда, строителните материали и довършването на баня, настилки и стени. Мебели, уреди и осветителни тела са отделно. Проверете конкретните количества, обхват и оферта. Декоративният ефект не оправдава намаляване на техническите изисквания.</p></>}</fieldset>)}<button type="reset">Възстановете примерните стойности</button></form>
 <div className="flip-summary"><p data-flip-error hidden role="alert">Попълнете всички полета с валидни неотрицателни стойности.</p><div data-flip-results aria-live="polite"><div className="tag">Общи разходи преди уреждане на ДДС</div><div className="flip-total" data-flip="total">186 360 €</div>
 {[["works","Строителни и довършителни работи","20 800 €"],["finish","Ремонт, мебели, уреди и проектиране","37 300 €"],["reserve","Резерв","3 730 €"],["unit","Завършване с мебели, уреди и резерв / м²","631 €"]].map(([key,label,initial])=><div className="flip-metric" key={key}><span>{label}</span><strong data-flip={key}>{initial}</strong></div>)}
 <h3>Препродажба / Fix &amp; Flip</h3><div className="flip-table"><table><thead><tr><th scope="col">Резултат</th><th scope="col">Без начислен ДДС при продажба</th><th scope="col">С 20% ДДС в продажната цена</th></tr></thead><tbody><tr><th scope="row">ДДС по продажбата</th><td>0 €</td><td data-flip="vat">34 167 €</td></tr><tr><th scope="row">Потвърден данъчен кредит</th><td>0 €</td><td data-flip="credit">0 €</td></tr><tr><th scope="row">Резултат преди данък върху дохода/печалбата</th><td><strong data-flip="profit0">18 640 €</strong></td><td><strong data-flip="profit1">-15 527 €</strong></td></tr><tr><th scope="row">ROI върху общите разходи*</th><td data-flip="roi0">10 %</td><td data-flip="roi1">-8,3 %</td></tr><tr><th scope="row">Цена на продажба за нулев резултат</th><td data-flip="break0">185 664 €</td><td data-flip="break1">224 473 €</td></tr><tr><th scope="row">Резултат при продажна цена −10%</th><td data-flip="down0">-1122 €</td><td data-flip="down1">-31 872 €</td></tr></tbody></table></div>
 <p className="flip-note">* ROI = резултат / въведени общи разходи преди уреждане на ДДС. Не е доходност върху собствен капитал при кредит. Лихвите се въвеждат отделно; главницата не е втори разход за покупка. Данъчен кредит се въвежда само след потвърждение от счетоводител; не се начислява автоматично върху всяка покупка. Сценариите не определят приложимия режим и не включват данък върху дохода/печалбата, индивидуални данъчни корекции или гаранция за продажна цена.</p><h3>Дългосрочен наем / Buy-to-Let</h3><p className="flip-note">При придобиване и завършване за отдаване не включваме комисиона за бъдеща продажба. Въвеждайте разходите и наема според конкретния данъчен режим; не начисляваме автоматично данъчен кредит при отдаване.</p>{[["rentBase","Инвестиция до първи наем","178 980 €"],["annualRent","Очакван събран наем годишно","9 350 €"],["noi","Оперативен доход преди данък и финансиране","7 983 €"],["netYield","Годишна оперативна доходност","4,5 %"],["afterFinance","Доход след въведените годишни лихви, преди данък и погасяване на главница","7 983 €"],["rentDown","Оперативен доход при наем −10%","7 094 €"],["increment","Допълнителен годишен оперативен доход спрямо по-скромния интериор","1 890 €"],["payback","Срок за възстановяване на допълнителната инвестиция","5,3 г."]].map(([key,label,initial])=><div className="flip-metric" key={key}><span>{label}</span><strong data-flip={key}>{initial}</strong></div>)}<p className="flip-note">Доходността е оперативният доход / общата инвестиция до първи наем. Сравнението на нивата приема еднаква заетост и процент за управление; допълнителната поддръжка е отделен вход. Не е прогноза за поскъпване, данъчна сметка или доходност върху собствен капитал.</p><h3>Офертни наеми: София</h3><p className="flip-note">Примери от публично индексирани обяви към 19.12.2026 г., не средни пазарни стойности и не сключени сделки. Наличността и условията на офертите се проверяват при оценка. Площ, състояние, сграда и местоположение се различават; бюджетите на чуждите ремонти са неизвестни.</p><div className="flip-table"><table><thead><tr><th>Примерна оферта</th><th>Наем / месец</th></tr></thead><tbody>{[["Младост 4, 70 м², двустаен","600 €","https://www.imot.bg/obiava-2c179723634268456-dava-pod-naem-dvustaen-apartament-grad-sofiya-mladost-4"],["Симеоново, 65 м²","700 €","https://www.imot.bg/obiava-2c179672985252673-dava-pod-naem-dvustaen-apartament-grad-sofiya-simeonovo"],["Младост 4, 68 м², ново обзавеждане","817 €","https://uniqueestates.imot.bg/obiava-2c179544390269992-dava-pod-naem-dvustaen-apartament-grad-sofiya-mladost-4"],["Лозенец, 79 м², дизайнерски проект","1 050 €","https://imoti.info/obiava/49836711-dava-pod-naem-2-staen-grad-sofiya-lozenec"]].map(([label,price,url])=><tr key={url}><th scope="row"><a href={url}>{label}</a></th><td>{price}</td></tr>)}</tbody></table></div><p className="flip-note">За индивидуална оценка сравняваме жилища от сходен микрорайон, площ, тип строителство и обзавеждане. Въведете очаквания наем ръчно след сравнение; не изчисляваме автоматична пазарна оценка от тази малка извадка. Нивата и калкулациите не са гарантирани наеми или утвърдени тарифи.</p>{more("konsultacia","Оценка на конкретен имот","button")}</div></div></div>
 <script dangerouslySetInnerHTML={{__html:"\nfunction flipModel(v){\n const works=v.area*v.works;\n const finish=works+v.furniture+v.appliances+v.design;\n const reserve=finish*v.reserve/100;\n const base=v.purchase*(1+v.buyFees/100)+finish+reserve+v.other+v.months*v.monthly+v.finance;\n const feeRate=v.sellFees/100;\n const total=base+v.sale*feeRate;\n const scenario=(taxed,price=v.sale)=>{\n  const vat=taxed?price/6:0;\n  const credit=taxed?v.credit:0;\n  const costs=base+price*feeRate;\n  const profit=price-costs-vat+credit;\n  const factor=1-feeRate-(taxed?1/6:0);\n  return {vat,credit,profit,roi:costs>0?100*profit/costs:null,breakEven:factor>0?Math.max(0,(base-credit)/factor):null};\n };\n const paidMonths=12-v.vacancy;\n const annualRent=v.rent*paidMonths;\n const noi=annualRent*(1-v.management/100)-v.operating;\n const increment=(v.rent-v.baseRent)*paidMonths*(1-v.management/100)-v.extraOperating;\n return {works,finish,reserve,base,total,noVat:scenario(false),vat:scenario(true),downNoVat:scenario(false,v.sale*.9),downVat:scenario(true,v.sale*.9),rentBase:base,annualRent,noi,netYield:base>0?100*noi/base:null,afterFinance:noi-v.annualFinance,rentDown:annualRent*.9*(1-v.management/100)-v.operating,increment,payback:increment>0?v.upgradeCost/increment:null};\n}\n\n(function(){\n const root=document.getElementById('flip-calculator');if(!root)return;\n const form=root.querySelector('form');\n const euro=new Intl.NumberFormat('bg-BG',{style:'currency',currency:'EUR',maximumFractionDigits:0});\n const pct=new Intl.NumberFormat('bg-BG',{maximumFractionDigits:1});\n function draw(){\n  const v={};\n  for(const input of form.querySelectorAll('input')){\n   if(!input.checkValidity()||input.value===''){root.querySelector('[data-flip-error]').hidden=false;root.querySelector('[data-flip-results]').hidden=true;return;}\n   v[input.name]=Number(input.value);\n  }\n  root.querySelector('[data-flip-error]').hidden=true;root.querySelector('[data-flip-results]').hidden=false;\n  const r=flipModel(v);\n  const fields={works:r.works,finish:r.finish,reserve:r.reserve,total:r.total,unit:(r.finish+r.reserve)/v.area,vat:r.vat.vat,credit:r.vat.credit,profit0:r.noVat.profit,profit1:r.vat.profit,roi0:r.noVat.roi,roi1:r.vat.roi,break0:r.noVat.breakEven,break1:r.vat.breakEven,down0:r.downNoVat.profit,down1:r.downVat.profit,rentBase:r.rentBase,annualRent:r.annualRent,noi:r.noi,netYield:r.netYield,afterFinance:r.afterFinance,rentDown:r.rentDown,increment:r.increment,payback:r.payback};\n  for(const key of Object.keys(fields)){\n   const el=root.querySelector('[data-flip=\"'+key+'\"]');if(!el)continue;\n   el.textContent=fields[key]===null?'—':(key.startsWith('roi')||key==='netYield')?pct.format(fields[key])+' %':key==='payback'?pct.format(fields[key])+' г.':euro.format(fields[key]);\n  }\n }\n form.addEventListener('input',draw);form.addEventListener('change',draw);form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('reset',()=>setTimeout(draw,0));\n root.querySelectorAll('[data-flip-preset]').forEach(b=>b.addEventListener('click',()=>{form.elements.works.value=b.dataset.flipPreset;draw();}));\n const concepts={warm:'Топъл минимализъм: съгласувана цветова гама, вградени мебели и функционално осветление.',urban:'Градски контраст: ясни линии, контрастни акценти и устойчиви повърхности.',natural:'Естествена материалност: дърво, спокойни минерални тонове и балансирани текстури.'};\n const presets={practical:{works:270,furniture:9000,appliances:2400,design:1000,desc:'Практично: надеждни материали, функционална кухня и мебели по размер, естествен паркет и вградени решения в банята.'},design:{works:320,furniture:12000,appliances:3000,design:1500,desc:'Дизайнерско: индивидуални мебели, съгласуван паркет и гранитогрес, вградена санитария, функционално и акцентно осветление.'},precision:{works:460,furniture:17000,appliances:4500,design:2200,desc:'Повишена прецизност: по-строги договорени критерии за финиша и индивидуални детайли. Допълнителни ресурси и индивидуално остойностяване.'}};\n const notes=()=>{root.querySelector('[data-concept-note]').textContent=concepts[form.elements.concept.value];};\n form.elements.concept.addEventListener('change',notes);\n root.querySelectorAll('[data-finish]').forEach(b=>b.addEventListener('click',()=>{const p=presets[b.dataset.finish],area=Number(form.elements.area.value);if(!form.elements.area.checkValidity()||area<=0){draw();return;}form.elements.works.value=p.works;for(const key of ['furniture','appliances','design'])form.elements[key].value=Math.round(p[key]*area/65/50)*50;root.querySelector('[data-finish-note]').textContent=p.desc+' Примерни стойности за текущата площ; редактирайте според офертите.';draw();}));\n form.addEventListener('reset',()=>setTimeout(()=>{notes();root.querySelector('[data-finish-note]').textContent=presets.design.desc+' Примерни стойности, не оферта.';},0));\n draw();\n})();\n"}}/>
 </section>
}

function Journal({all=false,posts=articles}){
 return <section className="wrap">{!all&&<div className="heading"><h2>Журнал</h2>{more("blog","Всички статии")}</div>}
 <div className="stories">{posts.slice(0,all?undefined:3).map(post=><a key={post.slug} href={link("blog/"+post.slug)}>{photo(post.image_url,post.title)}<small>{post.category}</small><h3>{post.title}</h3>{all&&<p>{post.excerpt}</p>}</a>)}</div></section>
}
function Wall(){
 const info=[
  ["Основа","Бетонът остава скрит. Запазваме снимка на стената преди работата по нея."],
  ["Конструкция","По снимките на профилите и усилванията виждате къде са предвидени опорите за мебели."],
  ["Трасета","Снимаме кабелите спрямо видими ориентири, преди да затворим обшивката."],
  ["Обшивка","Отбелязваме разположението на плоскостите и отворите за осветление."],
  ["Финиш","В досието остават избраните покрития и снимка на завършения детайл."]
 ]
 return <section className="assembly" aria-label="Интерактивен модел на стена">
 <div className="cut">
 <div className="space" role="img" aria-label="Схематичен триизмерен разрез на стена с ламперия и осветително тяло">
 <div className="axis">
 <div className="leaf basewall">{Array.from({length:6},(_,i)=><i key={i}/>)}</div>
 <div className="leaf frame">{[0,1,2,3].map(i=><i key={i}/>)}<b/></div>
 <div className="leaf conduit"><svg viewBox="0 0 200 300" width="100%" height="100%" fill="none" stroke="#ad591f" strokeWidth="4"><path d="M56 0V52 Q56 59 64 59H130 Q138 59 138 67V119M56 52V218 Q56 226 64 226H88V241"/><circle cx="138" cy="119" r="8" fill="#533722"/><circle cx="88" cy="241" r="7" fill="#533722"/></svg></div>
 <div className="leaf gypsum"><i/><b/></div>
 <div className="leaf oakwall"><div className="lamp"/><div className="outlet"/></div>
 </div></div>
 <div className="range"><label htmlFor="spread">Сглобете</label><input id="spread" aria-label="Разстояние между слоевете" type="range" min="0" max="100" defaultValue="87"/><label htmlFor="spread">Разгънете</label></div>
 </div>
 <div className="story">{tag("Досие на ремонта   /   3D")}<h2>Какво остава<br/><em>зад стената?</em></h2>
 <p>Плъзнете модела или изберете слой, за да видите какво документираме на обекта.</p>
 <div className="pick">{info.map(([t],i)=><button key={t} aria-pressed={i===2} data-layer={i}>{t}</button>)}</div>
 <div aria-live="polite">{info.map(([t,d],i)=><p key={t} hidden={i!==2}>{d}</p>)}</div>
 <small>Примерен детайл</small>
 </div></section>
}
function Home({posts}:{posts:Post[]}){
 return <><Cover/><Build/><Offers/><section className="wrap"><div className="heading"><div className="tag">Инвестиционни имоти</div><h2>Ремонт с конкретна <em>цел.</em></h2><p>Собствен дом, последваща продажба или отдаване под наем — различни задачи, различни решения за разпределение, материали и бюджет.</p>{more("investitori","Подход към инвестиционния имот","button")}</div></section><Interiors/><Studio/><Portal/><Process/><Budget/><FAQ/><Journal posts={posts}/></>
}
function Lounge(){
 const scenes=[
  ["Renovivo   /   До ключ","Цялостни ремонти","в София.","Проектираме интериора. Изпълняваме ремонта. Следите всеки етап в Metra.","","Разгледайте в 3D","sofia"],
  ["01  /  Интериор","Дневна","с трапезария.","В тези 54 м² оставяме погледа към камината свободен. Диванът е вляво, а до прозорците има място за шестима.","portfolio","Разгледайте интериорите","sofia"],
  ["02  /  Оглед и оферта","Откъде","започваме.","Измерваме стаята и проверяваме състоянието на стените и пода. Получавате оферта с количества и цени за всяка дейност.","budget","Изчислете бюджет","M4"],
  ["03  /  Инсталации","Какво остава","скрито?","Преди да затворим стените, сверяваме ключовете, контактите и осветлението с мебелния план. Снимките на трасетата остават в Metra.","metra","Вижте примерен отчет","sofia"],
  ["04  /  Повърхности","От стените","до пода.","Затваряме конструкцията, подготвяме стените и полагаме настилката. Съгласуваме как се срещат материалите при всеки праг.","services/specialized-coatings","Изберете покритие","M3"],
  ["05  /  Обзавеждане","Светлина","на място.","Пенделът следва оста на масата. Луните осветяват библиотеката и картината. Вечер скритата светлина очертава тавана.","services","Как работим","sofia"],
  ["06  /  Metra","Досие","на ремонта.","След предаването запазвате снимките на скритите работи. Години по-късно ще знаете къде минават трасетата.","metra","Отворете досието","M2"],
  ["Renovivo   /   София","Да започнем","с оглед.","Разкажете ни за жилището, площта и какво искате да промените.","contact","Заявете оглед","sofia"]
 ]
 return <><div id="tour" aria-label="Ремонтът на една дневна">
 <div className="viewport">
 <picture><source media="(max-aspect-ratio: 4/5)" srcSet="/edition/sofia-sm.webp"/><img id="lead" width="1536" height="1024" alt="Просторна дневна с открита гледка към камината, диван вляво и трапезария вдясно" src="/edition/sofia.webp" {...{fetchpriority:"high"}}/></picture>
 <canvas aria-hidden="true"/>
 <div className="veil"/><div className="caption" aria-hidden="true"/>
 {scenes.map(([label,title,em,body,url,cta,photo],i)=>{
  const Heading=i?"h2":"h1"
  return <section className={i===0||i===7?"take cover":"take"} key={i} data-photo-id={photo}>
  <div className="cue">{label}</div><Heading>{title}{" "}<br/><em>{em}</em></Heading><p>{body}</p>
  {[1,3,5].includes(i)?<button className="more" data-plan={i===1?"furniture":i===3?"all":"light"} aria-haspopup="dialog">{i===1?"Вижте плана":i===3?"План на инсталациите":"План на осветлението"}{arrow}</button>:i?more(url,cta):<button className="enter" data-to="1"><span>{arrow}</span><b>{cta}</b></button>}
  </section>
 })}
 <div className="track">
 <div className="guide"><span>Проектен модел</span><button className="reset" type="button" aria-label="Върнете началния ъгъл на камерата">↔ Плъзнете за завъртане</button></div>
 <div className="steps" aria-label="Етапи на ремонта">{scenes.map(([label,t,e],i)=><button key={i} data-to={i} aria-label={t+" "+e} title={t+" "+e}><i/></button>)}</div>
 <div className="pad"><button data-prev="" aria-label="Предишен етап">{arrow}</button><button data-next="" aria-label="Следващ етап">{arrow}</button></div>
 </div>
 <div className="keyline">Основа · Профили · Трасета · Плоскости · Покрития · Под</div>
 </div>
 <dialog id="drawing" data-lenis-prevent="" aria-labelledby="planTitle">
  <article><div className="sheetHead"><div><div className="cue">Дневна · 54 м²</div><h2 id="planTitle">План на помещението</h2></div>
  <button type="button" className="dismiss" aria-label="Затваряне">×</button></div>
  <div className="layers">{[["furniture","Мебели"],["light","Осветление"],["power","Контакти и мрежа"],["all","Всички"]].map(([key,title])=><button type="button" data-view={key} key={key}>{title}</button>)}</div>
  <svg viewBox="-5.05 -3.94 10.55 7.24" role="img" aria-label="План на дневната отгоре" />
  <p aria-live="polite"/><small>Идейна схема — не служи за монтаж.</small></article>
 </dialog></div>
 <section className="intro" id="intro">{tag("Renovivo  /  София")}<h2>От първия план<br/><em>до готовия дом.</em></h2><p>Разработваме <a href="/services/interior-design">цялостен интериорен проект</a> с планове и детайли за изпълнение. Поемаме <a href="/services/apartment-renovation">основния ремонт на апартаменти</a>, <a href="/services/house-renovation">ремонта на къщи</a> и <a href="/services/finishing-works">довършването на нови жилища</a> в София. Един ръководител съгласува проекта, майсторите и доставките. От <a href="/services/bathroom">ремонта на банята</a> до последния монтаж знаете какво влиза в <a href="/budget">цената за изпълнение до ключ</a>.</p></section>
 <Visit/></>
}
function Head({k,title,text}:{k:string,title:string,text:string}){
 return <section className="head">{tag(k)}<h1>{title}</h1><p>{text}</p></section>
}
function Directory({start=0,end=chapters.findIndex(c=>c[0]==="microcement")}){
 return <section className="wrap directory"><h2>Работи <em>по проекта</em></h2>
 {chapters.slice(start,end).map(([id,t,s],i)=><a href={link("services/"+id)} key={id}><small>{num(i)}</small><img loading="lazy" src={s} alt=""/><h3>{t}</h3>{arrow}</a>)}</section>
}
function Contact(){
 return <section className="split contact"><div>{tag("Контакти   /   София")}<h1>Да започнем<br/><em>с оглед.</em></h1>
 <p>Разкажете ни за жилището и какво искате да промените. Ще обсъдим обхвата и удобно време за среща на място.</p>
 {phone}{mail}<p>Понеделник – петък<br/>08:00 – 18:00</p></div>
 <form id="request" method="post"><label>Име<input name="person" autoComplete="name" minLength={2} required maxLength={70}/></label>
 <label>Телефон или имейл<input name="reply" required maxLength={100}/></label>
 <label>Квартал или населено място<input name="place" minLength={3} required maxLength={80}/></label>
 <label>Какво планирате?<textarea name="plan" rows={4} maxLength={550} placeholder="Площ, състояние, желан старт и въпроси…" required/></label>
 <p>Използваме данните, за да отговорим на запитването ви. <a href="/privacy">Поверителност</a></p>
 <div id="captcha"/><p role="status" id="status" aria-live="polite"/>
 <button className="button" type="submit" id="send" disabled>Изпратете запитване {arrow}</button>
 <button className="more" type="button" id="email">Подгответе имейл {arrow}</button>
 <noscript>За оглед пишете на {mail} или се обадете на {phone}.</noscript>
 <div id="draft" hidden><label>Чернова до office@renovivo.bg<textarea readOnly rows={7}/></label><div className="bar"><a className="more">Отворете пощата {arrow}</a><button type="button" id="copy">Копирайте текста</button></div><p role="status"/></div></form></section>
}
function Project({p}:{p:typeof projects[number]}){
 return <><Head k={"Интериор "+p.number+" / "+p.area.bg} title={p.title.bg} text={p.intro.bg+" Авторска проектна концепция, не реализиран обект."}/>
 <section className="wrap rooms">{p.rooms.map((r,i)=><div key={r.id}><button className="expand" aria-label={"Разгледайте на цял екран · "+r.label.bg}><img src={r.image} alt={r.alt.bg} loading="lazy"/><span>Проектна концепция</span>{arrow}</button><div><small>{num(i)}{"area" in r?"  /  "+r.area:""}</small><h2>{r.label.bg}</h2><p>{i?r.intro.bg:p.story.bg}</p>{(i>0||"size" in p)&&<p>{r.approach.bg}</p>}</div></div>)}
 <dialog closedby="any" aria-label="Галерия"><button id="close" aria-label="Затваряне">×</button><img src={p.rooms[0].image} alt=""/><div className="bar"><button id="prev" aria-label="Предишен кадър">{arrow}</button><span aria-live="polite"/><button id="next" aria-label="Следващ кадър">{arrow}</button></div></dialog><h3>Материали и цветове</h3><p>{p.materials.map(m=>m.bg).join(" · ")}</p>{"size" in p&&<p className="related"><a href={"/budget?area="+p.size+"#estimator"}>Бюджет за {p.size} м² ↗︎</a>{p.size===56&&<a href="/metra">Вижте примерния отчет в Metra ↗︎</a>}</p>}{more("portfolio","Всички интериори")}</section></>
}
function feature(k:string,title:string,src:string,a:string,b:string,url:string,cta:string){
 return <section className="split feature">{photo(src,title,"portrait")}<div>{tag(k)}<h2>{title}</h2><p>{a}</p><p>{b}</p>{more(url,cta)}</div></section>
}
export function renderEdition(cms:Post[]=[]){
 const posts=[...researchArticles,...cms.filter(item=>!articles.some(a=>a.slug===item.slug)),...articles.filter(a=>!researchArticles.some(r=>r.slug===a.slug))]
 const pages=new Map<string,string>()
 const add=(slug:string,title:string,desc:string,content:ReactNode)=>{
  const post=posts.find(p=>slug==="blog/"+p.slug)
  const selected=homes.find(h=>slug==="portfolio/apartment-"+h.area)
  const image=selected?"/gallery/"+selected.id+"-0.webp":post?.image_url||chapters.find(c=>slug==="services/"+c[0])?.[2]||projects.find(p=>slug==="portfolio/"+p.id)?.rooms.find(r=>r.id==="living")?.image
  const body=<html lang="bg"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
   <Seo slug={slug} title={post?.meta_title?.replace(/ *\| *Renovivo$/i,"")||title} description={post?.meta_description||desc} photo={image} created_at={post?.created_at} updated_at={post?.updated_at}/>
   {slug==="contact"&&<script type="module" src="/edition/inquiry.js"/>}

   <link rel="icon" href="/brand/renovivo-icon-dark.svg"/><link rel="preload" href="/edition/normal-cyrillic.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
   <link rel="stylesheet" href="/edition/site.css"/><script defer src="/edition/site.js"/><link rel="stylesheet" href="/edition/collection.css"/>
   {(!slug||slug==="model")&&<><link rel="stylesheet" href="/edition/explore.css"/><script type="module" src="/edition/explore.js"/></>}
   {slug==="metra"&&<><link rel="stylesheet" href="/edition/portal.css"/><script type="module" src="/edition/portal.js"/></>}
   {slug==="dnevna"&&<><link rel="stylesheet" href="/edition/tour.css"/><script type="module" src="/edition/tour.js"/></>}</head>
   <body id="top" className={slug&&slug!=="dnevna"?"inner":"home"}><Header path={slug}/><main id="main">{slug&&slug!=="dnevna"&&slug!=="model"&&<Trail slug={slug} title={title}/>}{content}</main><Footer path={slug}/></body></html>
  pages.set(slug,"<!doctype html>"+renderToStaticMarkup(body))
 }
 const page=(slug:string,k:string,t:string,d:string,body:ReactNode)=>add(slug,t,d,<><Head k={k} title={t} text={d}/>{body}</>)
 add("","Цялостни ремонти в София – апартаменти и къщи до ключ","Renovivo проектира интериори и изпълнява цялостни ремонти на апартаменти и къщи в София. 3D разходка, оферта по позиции и проследяване в Metra.",<Home posts={posts}/>)
 page("services","Как работим","Какво включва ремонтът до ключ","От огледа и количествената сметка до инсталациите, настилките и предаването на жилището. Вижте как уточняваме обхвата и следим работата.",<><Offers/><Scope/><Process full/><Directory/><Coatings compact/>{feature("Документация","Преди да затворим стените","/images/services/drywall-details.webp","Координираме трасетата с местата на бъдещите мебели. Пазим снимките на скритите работи по помещения.","При сложна геометрия обсъждаме дали е необходимо и пространствено заснемане.","3d-scanning","Заснемане на обекта")}<FAQ/></>)
 page("budget","Планиране","Цени за цялостен ремонт в София","Изчислете ориентировъчна цена за ремонт с труд и материали според площта и нивото на изпълнение. Вижте пример за апартамент от 80 м².",<><Budget/><section className="prose scope"><h2>Пример за апартамент от 80 м²</h2><p>При ниво „До ключ“ и диапазон 301–500 €/м² бюджетът за 80 м² е от 24 080 до 40 000 € без ДДС. Две бани, подмяна на стари инсталации и сложни детайли по таваните променят количествата и цената.</p><p>Преди да сравнявате сумите, проверете кои демонтажи, доставки и монтажи влизат в <a href="/services">обхвата на ремонта</a>. Уточнете отделно мебелите по поръчка и уредите. Калкулаторът не определя договорна цена.</p></section>{feature("Оферта","От квадратни метри към точни количества","/edition/M4.webp","В две жилища с еднаква площ може да има различен брой бани, отвори и стени за подготовка. Затова цената на квадратен метър служи за първоначално планиране.","В количествено-стойностната сметка виждате дейност, мерна единица, количество и цена. Сравнете и кои доставки остават за вас.","blog/sravnenie-na-oferti","Как да сравните офертите")}<FAQ/></>)
 page("portfolio","Интериори","Интериори на апартаменти и къщи","Осем жилища от 56 до 310 м² с интерактивен план, 3D разходка и примерен бюджет. Вижте как разпределението променя ежедневието.",<><Interiors all/><Visit/></>)
 add("dnevna","Дневна с камина и трапезария · 54 м²","3D разрез на дневна с план на мебелите, инсталациите и осветлението.",<Lounge/>)
 add("model","3D модели на апартаменти и къщи","Изберете жилище, отворете плана и влезте в стаите. Разгледайте как се променя всяко пространство при дневно и вечерно осветление.",<><h1 className="rv-hidden">Виртуална 3D разходка из осем жилища</h1><div id="explore" data-home="01"/><div className="wrap rv-links"><a className="more" href="/razhodka">Още виртуални разходки ↗</a><a className="more" href="/dnevna">План на дневна от 54 м² ↗</a></div></>)
 homes.forEach((h,i)=>add("portfolio/apartment-"+h.area,h.title+" · "+h.area+" м²",h.intro,<Residence index={i}/>))
 projects.forEach(p=>add("portfolio/"+p.id,p.title.bg,p.intro.bg,<Project p={p}/>))
 page("about","За Renovivo","Проектиране и изпълнение с обща отговорност","Работим в София и околните населени места. Renovivo отговаря за договорения обхват на проекта, изпълнението и контрола от първото измерване до предаването.",<>
 {feature("На обекта","Детайлите се решават навреме","/edition/oak.webp","Когато решим как ще се отваря един шкаф, знаем и къде да поставим ключа до него. Именно тези малки зависимости са причината да координираме всички етапи заедно.","Вашият ръководител събира въпросите от екипите и ги обсъжда с вас, докато изборът още е възможен.","services","Организация на ремонта")}<Portal/><FAQ/></>)
 page("metra","Проследяване","Metra и досието на ремонта","По време на ремонта виждате промените. След него разполагате с историята на работата зад видимите повърхности.",<><div id="clientDemo"/><Portal full/><Wall/>{feature("В досието","Къде минават тръбите?","/edition/M1.webp","Преди облицовката снимаме трасетата спрямо разпознаваеми ориентири. След време отваряте съответното помещение и можете да покажете на специалист какво е останало отдолу.","При продажба снимките и описанията показват какво точно сте променили в жилището.","blog/dosie-na-remonta","Какво документираме")}</>)
 page("3d-scanning","Преди ремонта","3D заснемане на жилища преди ремонт","Пространственото заснемане помага при скосени тавани, сложни ниши и мебели по мярка.",feature("Измерване","Размерите в контекст","/images/services/drywall-attic.webp","Уточняваме кои зони изискват допълнителна проверка и в какъв вид ще са нужни данните за проекта.","Преди поръчка на мебели сверяваме размерите отново спрямо готовите стени и нивата на пода.","services/interior-design","Разпределение и интериор"))
 page("services/specialized-coatings","Услуги","Специализирани декоративни покрития","Микроцимент, терацо, каменен килим, смолни подове и декоративни мазилки. Сравнете приложенията, предимствата и ограниченията преди избор.",<Coatings/>)
 page("razhodka","Виртуална разходка","Разгледайте жилището в 3D","Изберете помещение, поемете по готов маршрут или се движете свободно между стаите.",<><Visit full/><div className="wrap rv-links"><a className="button" href="/model">Осем жилища в 3D ↗</a><a className="more" href="/dnevna">Дневна 54 м² · Вижте етапите ↗</a></div></>)
 chapters.forEach(([id,t,s,d,a,b],i)=>id==="interior-design"?page("services/"+id,"Проектиране",t,d,<><Studio full/><Visit/><Interiors/><Portal/></>):isCoating(id)?page("services/"+id,"Специализирани покрития",t,d,<CoatingDetail id={id}/>):page("services/"+id,"Част от ремонта",t,d,<>{feature("На огледа","Какво уточняваме",s,a,b,"services","Всички етапи")}<Details id={id}/><section className="wrap next">{more("services/"+chapters[(i+1)%chapters.length][0], "Следва · "+chapters[(i+1)%chapters.length][1])}</section></>))
 page("investitori","Инвестиционни имоти","Жилище за продажба или за отдаване","Архитектурни решения, ремонт и управление на изпълнението според предназначението на имота.",<><section className="wrap"><div className="heading"><h2>Две различни <em>задачи.</em></h2></div><div className="prose"><h3>Fix &amp; Flip — подготовка за последваща продажба</h3><p>Оценяваме състоянието, възможностите на разпределението и необходимия обхват. Подбираме решения според целевия купувач, планирания бюджет и срок. Не обещаваме продажна цена или доходност.</p><p>Инвестиционно оптимизиран интериор: индивидуално проектирани мебели, качествена санитария с вградени решения, естествен паркет, съгласувано осветление и финиш, съобразени с целевия купувач. Не се намаляват изискванията за техническа надеждност. <a href="#flip-calculator">Проверете инвестиционната сметка.</a></p><h3>Buy to Let — подготовка за отдаване под наем</h3><p>Приоритет са функционалността, устойчивите материали, обслужването на инсталациите и разходите за поддръжка. Обзавеждането се съобразява с предполагаемия начин на обитаване.</p><h3>Оценка преди покупката</h3><p>План, снимки, състояние, достъпни документи и инвестиционна цел са основата за предварителна оценка. Скритите дефекти и ограниченията се уточняват при оглед и необходимите проверки. Данъчният режим се проверява със счетоводител преди сделката и авансовите плащания.</p><h3>ДДС при инвестиционни сделки от 2027 г.</h3><p>От 1 януари 2027 г. чл. 97г от ЗДДС въвежда специално основание за регистрация при определени облагаеми доставки на нови сгради, части от тях и недвижими имоти. При приложимост заявлението се подава най-късно седем дни преди данъкът да стане изискуем. Обичайното упражняване на правото на собственост от физически лица не попада автоматично в този режим. Проверете конкретната сделка с данъчен специалист, включително преди авансово плащане.</p><p><a href="https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=248036">Източник: Държавен вестник, § 25 и § 106 от ЗИД на ЗДДС</a>. Информация към 19.12.2026 г.</p><h3>Инвеститорски контрол при собствен изпълнител</h3><p>Ако вече разполагате с проект или изпълнител, Renovivo може да поеме договорен технически контрол от ваше име: проверка на количества, сравнение на оферти, документиране на изпълнението, проверка преди междинни плащания и предаване. Обхватът, честотата на посещенията и цената се уточняват индивидуално. Услугата не замества нормативно изисквания строителен или авторски надзор. Когато Renovivo е изпълнител, контролът на собствената ни работа не се представя като независим.</p><h3>Една отговорност за договорения резултат</h3><p>Renovivo координира проектантските решения, изпълнението и контрола в рамките на договорения обхват. Нивото на завършеност и критериите за приемане се определят предварително.</p>{more("contact","Заявете оценка на имота","button")}</div></section><FlipCalculator/></>);
  page("blog","Журнал","Журнал за интериор, строителство и материали","Проектантски решения, технически критерии и практически насоки за жилището.",<Journal all posts={posts}/>)
 posts.forEach((post)=>page("blog/"+post.slug,"Журнал / "+post.category,post.title,post.excerpt,<article>{photo(post.image_url,post.title)}<div className="prose"><BlogContent content={post.content}/>{post.sources?.length?<section aria-label="Технически източници"><h2>Технически източници</h2><ul>{post.sources.map(([label,url])=><li key={url}><a href={url}>{label}</a></li>)}</ul></section>:null}<p>Планирате ремонт в София? Вижте <a href="/services">етапите на изпълнение до ключ</a> и <a href="/budget">изчислете бюджета за вашето жилище</a>.</p>{more("blog","Обратно към журнала")}</div></article>))
 add("contact","Заявете оглед в София","Свържете се с Renovivo по телефон или имейл за оглед и оферта за цялостен ремонт.",<Contact/>)
 page("privacy","Данни","Поверителност","Как използваме данните, които ни предоставяте при запитване за ремонт или оглед.",<section className="prose"><h2>Запитвания</h2><p>Renovivo използва името, телефона или имейла, населеното място и описанието на ремонта, за да се свърже с вас и да обсъди оглед и оферта. При изпращане през сайта заявката се записва в Supabase, а Resend обслужва известията по имейл.</p><p>При избор на „Подгответе имейл“ текстът остава в браузъра, докато не го копирате или отворите в приложението си за поща. Изпращането става от вашата поща.</p><h2>Технически услуги</h2><p>Сайтът се обслужва от Vercel. За защита на формата от автоматични заявки използваме hCaptcha, която може да обработва IP адрес и данни за браузъра. Вижте <a href="https://www.hcaptcha.com/privacy">политиката на hCaptcha</a> и <a href="https://www.hcaptcha.com/terms">условията за ползване</a>.</p><p>За въпроси, достъп, поправка или изтриване на изпратена информация пишете на {mail}.</p></section>)
 return pages
}
