import {renderToStaticMarkup} from "react-dom/server"
import type {ReactNode} from "react"
import {portfolioProjects as existing} from "../src/data/portfolioProjects"
import {renovationPosts2026} from "../src/data/blog-posts-2026"
import {getPlanningRenovationPost,getMicrocementPost} from "../src/data/blog-posts-local"
import BlogContent from "../src/components/BlogContent"
import {chapters,steps,questions} from "./content"

import {Seo,Trail} from "./seo"
import {Scope,Details} from "./scope"
import {bathCounts,defaults,extras,items,lines,money,never,standardNotes,standards,table,total,works} from "./budget"
import {additions,Studio,Visit,Portal} from "./studio"
import {homes} from "./homes.js"
import {Collection,Offers,Residence} from "./collection"
import {ClientScenarios} from "./client-scenario-cards"
import {Coatings,CoatingDetail,isCoating} from "./coatings"
import {Edna,EdnaTeaser} from "./edna-page"
const projects=existing
const link=(slug="")=>"/"+slug
const nav=[["services","Ремонти"],["portfolio","Опит и идеи"],["budget","Бюджет"],["services/interior-design","Проектиране"],["investitori","За инвеститори"]]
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
 <nav id="nav" aria-label="Навигация">{nav.map(([url,label])=><a key={url} aria-current={(path===url||(path.startsWith("portfolio/")&&url==="portfolio"))?"page":undefined} href={link(url)}>{label}</a>)}<a className="mobile" href="/konsultacia">Безплатна консултация</a><a className="mobile" href="/about">За нас</a><a className="mobile" href="/blog">Журнал</a><a className="mobile" href={link("contact")}>Контакт</a></nav>
 {more("konsultacia","Безплатна консултация","outline")}<a className="mobile rv-phone-nav" href="tel:+359893712919" aria-label="Обадете се на Renovivo">Обадете се</a>
 <button className="mobile menu" aria-controls="nav" aria-expanded="false" aria-label="Меню"><span/><span/></button></header></>
}
function Footer({path}:{path:string}){
 return <>{path!=="contact"&&<section className="closing"><div>{tag("Първа среща")}<h2>Площ, план, <em>състояние.</em></h2><p>Опишете имота и целта на ремонта. Оттам започва конкретното задание.</p></div>{more("konsultacia?goal=turnkey#forma","Опишете жилището","button")}</section>}
 <footer><div>{logo}<p>Интериорно проектиране и цялостни ремонти в София</p></div>
 <div>{phone}{mail}<span>Понеделник – петък<br/>08:00 – 18:00</span></div>
 <div>{nav.map(([u,t])=><a key={u} href={link(u)}>{t}</a>)}</div>
 <div>{more("about","За нас")}{more("blog","Журнал")}{more("model","3D проектни модели")}{more("metra","Проследяване на ремонта")}{more("services/specialized-coatings","Специализирани покрития")}{more("contact","Контакти")}</div>
 <aside>© Renovivo <a href={link("privacy")}>Поверителност</a><a href="#top">Нагоре ↑</a></aside></footer></>
}
function Process({full=false}={}){
 return <section className="split process" id="process">
 {photo(steps[0][3],steps[0][0],"portrait")}
 <div>{tag("Как работим")}<h2>От първия оглед<br/><em>до предаването.</em></h2>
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
 const first=works[1],start=lines(80,first.id,1,1,defaults[1])
 return <section className="split budget" id="estimator"><div>{tag("Цена на ремонта")}<h2>Първи ориентир<br/><em>за бюджета.</em></h2><p>Въведете площта, изберете вида ремонт, броя бани и стандарта. Ще видите в какви граници се движи сумата за цялото жилище.</p>
 <p>Сумата покрива довършителните работи до поставени ключове, контакти и осветителни тела. Мебелите и електроуредите са отделни пера. Включвате ги, ако искате напълно обзаведен дом, и виждате колко струва всяко от тях.</p>
 <p>При повече от три бани смятаме след оглед. Точната цена даваме след оглед и замер, с оферта по позиции.</p></div>
 <div className="calc" data-budget={JSON.stringify({...table,works,standardNotes,defaults})}><label htmlFor="area">Площ на жилището в м²</label><input id="area" type="number" inputMode="decimal" min="20" max="300" step="any" defaultValue="80" required/>
 <fieldset><legend>Вид ремонт</legend>{works.map(w=><label key={w.id}><input type="radio" name="work" value={w.id} defaultChecked={w===first}/>{w.label}</label>)}</fieldset>
 <fieldset><legend>Бани и тоалетни</legend><div className="calc-row">{bathCounts.map(n=><label key={n}><input type="radio" name="baths" value={n} defaultChecked={n===1}/>{n}</label>)}</div></fieldset>
 <fieldset><legend>Стандарт на изпълнение</legend>{standards.map((label,i)=><label key={label}><input type="radio" name="level" value={i} defaultChecked={i===1}/>{label}</label>)}</fieldset>
 {extras.map(x=><fieldset key={x.legend}><legend>{x.legend}</legend>{x.items.map(o=><label key={o.id}><input type="checkbox" name={o.id} value="1" defaultChecked={defaults[1].includes(o.id)}/>{o.label}</label>)}</fieldset>)}
 <div className="calc-scope" aria-live="polite"><p><b>Стандарт:</b> <span id="levelNote">{standardNotes[1]}</span></p><p><b>Влиза:</b> <span id="workIn">{first.included}</span></p><p><b>Не влиза:</b> {never}</p></div>
 <small>Условен бюджет, не оферта</small><output aria-live="polite">{money(total(start))}</output>
 <dl className="calc-sums"><div><dt>Довършителни работи, труд и материали</dt><dd data-sum="works">{money(start[0]!)}</dd></div>{items.map((x,k)=><div key={x.id} hidden={!start[k+1]}><dt>{x.label}</dt><dd data-sum={x.id}>{start[k+1]&&money(start[k+1]!)}</dd></div>)}</dl>
 <p className="calc-note">Кухнята и гардеробите са сметнати за обичайна дължина според площта. Диваните, масите, леглата и уредите са по цени в магазините към декември 2026 г.</p>
 {more("konsultacia","Обсъдете бюджета","button")}</div></section>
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
function Experience(){
 return <section className="wrap rv-experience" id="experience">
  <div className="heading"><div>{tag("Практически опит")}<h2>Качеството започва <em>преди обзавеждането.</em></h2></div></div>
  <p>Практическият ни опит е в довършителните работи. Представяме го отделно от интериорните идеи за бъдещи цялостни ремонти.</p>
  <div className="rv-experience-grid">
   <div><small>01 / Стени и тавани</small><h3>Гипсокартон и шпакловки</h3><p>Геометрия, подготовка на основата, обработка на фугите и финиш преди боядисване.</p><a className="more" href="/services">Вижте обхвата на работите</a></div>
   <div><small>02 / Сложни пространства</small><h3>Мансарди и покривни прозорци</h3><p>Скосени тавани, облицовки, изолация и детайли при отвори.</p><a className="more" href="/3d-scanning">Заснемане преди проектиране</a></div>
   <div><small>03 / Повърхности</small><h3>Настилки и завършващи детайли</h3><p>Подготовка, нивелация и съгласуване на преходите според избраните материали.</p><a className="more" href="/blog/parket-i-granitogres-prehod">Как се решават преходите</a></div>
  </div>
  <p className="rv-note">Интериорните изображения в проектната колекция са илюстрации, а не доказателство за изпълнени от нас цялостни жилища.</p>
  {more("konsultacia?goal=turnkey#forma","Обсъдете конкретните работи","button")}
 </section>
}
function Home({posts}:{posts:Post[]}){
 const stages=[
  ["Оглед","Шпакловка и замазка","Сравняваме жилището с описанието от строителя. Измерваме стената за кухнята и проверяваме нивото при балконската врата, преди да изберем дебелината на паркета."],
  ["Стени","Изводите преди боята","Налагаме плана на шкафовете върху стената. Ако контакт попада зад уред, отбелязваме преместването и възстановяването отделно. Запазваме подходящите изводи."],
  ["Под","Паркет и прагове","Проверяваме основата и съгласуваме прехода към антрето. Отделяме подготовката на пода от цената за настилка и монтаж."],
  ["Монтаж","Място за уредите","Сверяваме точните модели на уредите с размерите на шкафовете. Проверяваме достъпа до крановете и отварянето на чекмеджетата."],
  ["Кухня","Светлина върху плота","Проверяваме работното осветление, фугите и връзката с плота. В офертата разграничаваме мебелите, уредите и свързването им."],
  ["Обзавеждане","Маса до прозореца","При компактна дневна проверяваме прохода към балкона с издърпан стол. Размерът и мястото на масата се избират според посоката на отваряне на вратата."]
 ]
 return <>
 <style>{`
 .home header{position:relative;background:#282c26}
 .rvpilot{padding:clamp(34px,5vw,86px) var(--edge);background:#f8f6f0}
 .rvpilot h1{font-size:clamp(38px,5vw,82px);max-width:23ch;line-height:1.04;margin:18px 0}
 .rvpilot p{max-width:62ch;line-height:1.55;margin:14px 0;font-size:clamp(16px,1.22vw,21px)}
 .rvchoice{display:grid;grid-template-columns:repeat(3,1fr);gap:0 24px;margin-top:30px}
 .rvchoice a{border-top:1px solid #aea89a;padding:16px 0;display:block;text-decoration:none}
 .rvchoice strong{display:block;font-size:clamp(17px,1.4vw,23px);font-weight:500;margin-bottom:6px}
 .rvchoice small{color:#625e54;font-size:15px}
 .rvchoice a:hover strong,.rvpilot a:focus-visible{text-decoration:underline}
 .rvstudy{background:#eee9df;padding:clamp(30px,4vw,64px) var(--edge)}
 .rvstudy h2{font-size:clamp(34px,3.8vw,60px);margin:14px 0 24px;line-height:1.08}
 .rvstudy fieldset{margin:0;padding:0;border:0;min-width:0}
 .rvstudy label{cursor:pointer;display:inline-block;padding:12px 15px;border:1px solid #aca696;margin:0 5px 8px 0;font-size:15px}
 .rvstudy input:checked+label{background:#292c25;color:white}
 .rvstudy input:focus-visible+label{outline:3px solid #916431;outline-offset:2px}
 .rvscene{display:none;margin-top:16px;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:4vw;align-items:center}
 .rvscene figure{position:relative;overflow:hidden;aspect-ratio:2.25;margin:0}
 .rvscene img{position:absolute;width:201%;height:302%;max-width:none;object-fit:fill}
 .rvscene h3{font-size:clamp(23px,2.1vw,38px);line-height:1.18;margin:0 0 12px}
 .rvscene p{font-size:17px;line-height:1.55;margin:0}
 .rvstudy .rv-links{margin-top:24px;flex-wrap:wrap}
 ${stages.map((_,i)=>"#step"+i+":checked~.scene"+i+"{display:grid}").join("")}
 @media(max-width:850px){.rvchoice,.rvscene{grid-template-columns:1fr}.rvchoice a{padding:12px 0}.rvstudy label{padding:11px 9px}.rvpilot .rv-links{flex-wrap:wrap;gap:12px 22px}.rvpilot .button,.rvstudy .button{white-space:normal}}
 `}</style>
 <section className="rvpilot"><div className="rvhero-grid"><div>{tag("Renovivo · София")}
 <h1>Цялостни ремонти и <em>интериорен дизайн</em> в София</h1>
 <p>Планираме разпределението, описваме работите по помещения и координираме изпълнението. Можем да работим и по ваш проект.</p>
 <div className="rv-links">{more("konsultacia","Безплатна консултация","button")}<a href="tel:+359893712919">0893 712 919</a></div><p className="rv-note">Работим и по готов интериорен проект. Обхватът и цената се уточняват за конкретния имот.</p></div><div className="rvhero-visual"><figure className="rvhero-crop"><img src="/edition/stages-sofia.webp" alt="Илюстративна дневна с кухня в компактно градско жилище" style={{left:"-100.6%",top:"-201.65%"}}/><figcaption>AI илюстрация · не изпълнен обект</figcaption></figure><div className="rvhero-caption"><span>От първия оглед до готовите повърхности</span><a href="#repair-stages">Вижте примерните етапи ↓</a></div></div></div>
 <div className="rvchoice">
 <a href="/services/finishing-works"><strong>Ново строителство ↗</strong><small>Довършителни работи от шпакловка и замазка</small></a>
 <a href="/services/apartment-renovation"><strong>Старо жилище ↗</strong><small>Основен ремонт на апартамент и подмяна на инсталации</small></a>
 <a href="/investitori"><strong>Имот за инвестиция ↗</strong><small>Подготовка за наем или продажба</small></a>
 </div></section>
 <EdnaTeaser/><ClientScenarios/><Experience/><section className="rvstudy" id="repair-stages">
 <small>Илюстративна последователност · генерирани изображения, не документиран обект</small>
 <h2>От шпакловка и замазка <em>до обзаведена дневна.</em></h2>
 <fieldset><legend className="rv-hidden">Изберете етап от ремонта</legend>
 {stages.flatMap(([label],i)=>[<input className="rv-hidden" key={"i"+i} id={"step"+i} type="radio" name="study" defaultChecked={i===5}/>,<label key={label} htmlFor={"step"+i}>{label}</label>])}
 {stages.map(([label,title,body],i)=><div className={"rvscene scene"+i} key={label}><figure><img src="/edition/stages-sofia.webp" alt={"Илюстрация на дневна с кухненски бокс — "+title} style={{left:i%2?"-100.6%":"-0.4%",top:-(Math.floor(i/2)*100.66+0.33)+"%"}}/></figure><div><h3>{title}</h3><p>{body}</p></div></div>)}
 </fieldset>
 <p className="rv-note">Примерът обяснява последователността, а не доказва извършени работи. Техническите детайли се съгласуват по конкретен проект.</p><div className="rv-links">{more("budget","Изчислете бюджета","button")}{more("services/interior-design","Индивидуален проект")}</div>
 </section>
 <Budget/><Process/><Collection/><section className="wrap rv-client-benefits"><div><h2>Вашият ремонт, <em>ясен по етапи.</em></h2><p>Разгледайте как може да се организира бюджетът, графикът и снимковото досие на ремонта.</p>{more("metra","Пример за проследяване в Metra")}</div><div><h3>Вижте пространството предварително</h3><p>При нужда от интериорен проект разгледайте идеен модел и сравнете решенията за мебели и осветление.</p>{more("model","Виртуални проектни модели")}</div></section><FAQ/><Journal posts={posts}/></>
}
function Lounge(){
 const scenes=[
  ["Renovivo   /   София","Цялостни ремонти","в София.","Проектираме интериора. Изпълняваме ремонта. Следите всеки етап в Metra.","","Разгледайте в 3D","sofia"],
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
 <section className="intro" id="intro">{tag("Renovivo  /  София")}<h2>От първия план<br/><em>до готовия дом.</em></h2><p>Разработваме <a href="/services/interior-design">цялостен интериорен проект</a> с планове и детайли за изпълнение. Поемаме <a href="/services/apartment-renovation">основния ремонт на апартаменти</a>, <a href="/services/house-renovation">ремонта на къщи</a> и <a href="/services/finishing-works">довършването на нови жилища</a> в София. Един ръководител съгласува проекта, майсторите и доставките. От <a href="/services/bathroom">ремонта на банята</a> до последния монтаж знаете какво влиза в <a href="/budget">цената</a>.</p></section>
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
  const image=slug==="edna-linia"?"/edna/obratno.webp":selected?"/gallery/"+selected.id+"-0.webp":post?.image_url||chapters.find(c=>slug==="services/"+c[0])?.[2]||projects.find(p=>slug==="portfolio/"+p.id)?.rooms.find(r=>r.id==="living")?.image
  const body=<html lang="bg"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
   <Seo slug={slug} title={post?.meta_title?.replace(/ *\| *Renovivo$/i,"")||title} description={post?.meta_description||desc} photo={image} created_at={post?.created_at} updated_at={post?.updated_at}/>
   {slug==="contact"&&<script type="module" src="/edition/inquiry.js"/>}

   <link rel="icon" href="/brand/renovivo-icon-dark.svg"/><link rel="preload" href="/edition/normal-cyrillic.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
   <link rel="stylesheet" href="/edition/site.css"/><script defer src="/edition/site.js"/><link rel="stylesheet" href="/edition/collection.css"/>
   {["","portfolio","edna-linia"].includes(slug)&&<link rel="stylesheet" href="/edition/edna.css"/>}{slug==="edna-linia"&&<script type="module" src="/edition/edna.js"/>}
   {(slug==="model")&&<><link rel="stylesheet" href="/edition/explore.css"/><script type="module" src="/edition/explore.js"/></>}
   {slug==="metra"&&<><link rel="stylesheet" href="/edition/portal.css"/><script type="module" src="/edition/portal.js"/></>}
   {slug==="dnevna"&&<><link rel="stylesheet" href="/edition/tour.css"/><script type="module" src="/edition/tour.js"/></>}</head>
   <body id="top" className={slug&&slug!=="dnevna"?"inner":"home"}><Header path={slug}/><main id="main">{slug&&slug!=="dnevna"&&slug!=="model"&&<Trail slug={slug} title={title}/>}{content}</main><Footer path={slug}/></body></html>
  pages.set(slug,"<!doctype html>"+renderToStaticMarkup(body))
 }
 const page=(slug:string,k:string,t:string,d:string,body:ReactNode)=>add(slug,t,d,<><Head k={k} title={t} text={d}/>{body}</>)
 add("","Цялостни ремонти в София – апартаменти и къщи","Цялостни ремонти и довършителни работи в София. Ново строителство, основен ремонт, интериорен проект, ориентировъчен бюджет и консултация.",<Home posts={posts}/>)
 page("services","Как работим","Какво включва цялостният ремонт","От огледа и количествената сметка до инсталациите, настилките и предаването на жилището. Вижте как уточняваме обхвата и следим работата.",<><Offers/><Scope/><Process full/><Directory/><Coatings compact/>{feature("Документация","Преди да затворим стените","/images/services/drywall-details.webp","Координираме трасетата с местата на бъдещите мебели. Пазим снимките на скритите работи по помещения.","При сложна геометрия обсъждаме дали е необходимо и пространствено заснемане.","3d-scanning","Заснемане на обекта")}<FAQ/></>)
 page("budget","Планиране","Бюджет за цялостен ремонт в София","Изчислете условен бюджет за ремонт и довършителни дейности според площта, вида ремонт и стандарта. Вижте от какво зависи точната цена.",<><Budget/><section className="prose scope"><h2>От какво зависи цената</h2><p>Площта е само началото. Броят на баните, подмяната на стари инсталации, състоянието на стените и сложните детайли по таваните променят количествата и цената.</p><p>Преди да сравнявате оферти, проверете кои демонтажи, доставки и монтажи влизат в <a href="/services">обхвата на ремонта</a>. Уточнете отделно мебелите по поръчка и уредите.</p></section>{feature("Оферта","От квадратни метри към точни количества","/edition/M4.webp","В две жилища с еднаква площ може да има различен брой бани, отвори и стени за подготовка. Затова цената на квадратен метър не е достатъчна за точна оферта.","В количествено-стойностната сметка виждате дейност, мерна единица, количество и цена. Сравнете и кои доставки остават за вас.","blog/sravnenie-na-oferti","Как да сравните офертите")}<FAQ/></>)
 page("portfolio","Опит и проектни идеи","Довършителни работи и интериорни идеи","Практически опит в довършителните работи и отделна колекция от примерни жилища. Проектните изображения не са снимки на реализирани обекти.",<><EdnaTeaser/><Experience/><ClientScenarios/><Interiors all/><Visit/></>)
 add("edna-linia","Шест метра – концепция за мезонет на две нива","Концепция за мезонет с дневна, висока шест метра: разпределение, материали и осветление, стая по стая. С дневна и вечерна светлина и 3D модел, който се върти.",<Edna/>)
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
 const projectGuide=(id:string)=>{
  const old=id==="apartment-renovation"
  const fresh=id==="finishing-works"
  if(!old&&!fresh&&!["microcement","terrazzo","stone-carpet"].includes(id))return null
  return <section className="intro">
   <h2>{old?"Как да сравните две оферти за основен ремонт?":fresh?"Какво влиза в довършването?":"Планирате ремонт на цялото жилище?"}</h2>
   {old?<p>Вземете една стая и сравнете еднакви количества. При смяна на пода проверете дали цената включва сваляне и извозване на настилката, подготовка на основата, монтаж и первази. Поискайте отделна единична цена за изравняване, ако нужната дебелина ще стане ясна след демонтажа. Така ще видите кои разходи остават условни.</p>:fresh?<p>Започнете от описанието на имота в договора със строителя. За кухнята например сравнете готовите контакти и ВиК изводи с плана на шкафовете и уредите. Ако местата съвпадат, предвидете само свързването. При разминаване опишете кои точки се местят и кой възстановява стената. Уточнете отделно дали офертата включва кухнята, уредите и монтажа им.</p>:<p>Преди да изберете покритието, съгласувайте нивото на готовия под с праговете и съседните настилки. При <a href="/services/apartment-renovation">основен ремонт на апартамент</a> това зависи и от слоевете под старата настилка. При <a href="/services/finishing-works">довършване на ново жилище</a> отправната точка е готовата замазка.</p>}
   {(old||fresh)&&<p>Вижте <a href="/budget">как се формира бюджетът</a> или <a href={old?"/konsultacia?type=old&goal=turnkey#forma":"/konsultacia?type=new&goal=turnkey#forma"}>заявете консултация за вашето жилище</a>. Подгответе разпределение, площ и снимки на сегашното състояние, ако разполагате с тях.</p>}
  </section>
 }
 const serviceLead=(id:string,image:string,primary:string,secondary:string)=>{
  if(id==="apartment-renovation")return feature("Преди офертата","Какво остава и какво се подменя",image,"Започваме от съществуващото жилище. Описваме демонтажите, проверките на електрическата и ВиК инсталацията, състоянието на основите и елементите, които ще запазите.","Неясните работи след демонтажа се отделят като допускания. Така сравнявате еднакъв обхват и виждате къде е нужен резерв.","konsultacia?type=old&goal=turnkey#forma","Опишете старото жилище")
  if(id==="finishing-works")return feature("Преди офертата","От шпакловка и замазка до готово жилище",image,"Сравняваме изпълненото от строителя с разпределението, кухнята и избраните настилки. Проверяваме нивата, стените и позициите на електрическите и ВиК изводите.","Корекциите по готовите инсталации се описват отделно от новите работи. Мебелите, уредите и монтажът им се включват само ако са част от договорения обхват.","konsultacia?type=new&goal=turnkey#forma","Опишете новото жилище")
  return feature("На огледа","Какво уточняваме",image,primary,secondary,"services","Всички етапи")
 }
 chapters.forEach(([id,t,s,d,a,b],i)=>id==="interior-design"?page("services/"+id,"Проектиране",t,d,<><Studio full/><Visit/><Interiors/><Portal/></>):isCoating(id)?page("services/"+id,"Специализирани покрития",t,d,<><CoatingDetail id={id}/>{projectGuide(id)}</>):page("services/"+id,"Част от ремонта",id==="finishing-works"?"Довършителни работи в София за ново строителство":t,id==="finishing-works"?"От шпакловка и замазка до готово жилище в София. Вижте как уточняваме корекциите по инсталациите, банята, настилките и монтажа на вратите.":id==="apartment-renovation"?"Цялостен ремонт на апартамент в София от демонтажите до финалните монтажи. Вижте как да сравните оферти и кои разходи зависят от огледа.":d,<>{serviceLead(id,s,a,b)}<Details id={id}/>{projectGuide(id)}<section className="wrap next">{more("services/"+chapters[(i+1)%chapters.length][0], "Следва · "+chapters[(i+1)%chapters.length][1])}</section></>))
 page("investitori","Инвестиционни имоти","Жилище за продажба или за отдаване","Архитектурни решения, ремонт и управление на изпълнението според предназначението на имота.",<><section className="wrap"><div className="heading"><h2>Две различни <em>задачи.</em></h2></div><div className="prose"><h3>Fix &amp; Flip — подготовка за последваща продажба</h3><p>Оценяваме състоянието, възможностите на разпределението и необходимия обхват. Подбираме решения според целевия купувач, планирания бюджет и срок. Не обещаваме продажна цена или доходност.</p><h3>Buy to Let — подготовка за отдаване под наем</h3><p>Приоритет са функционалността, устойчивите материали, обслужването на инсталациите и разходите за поддръжка. Обзавеждането се съобразява с предполагаемия начин на обитаване.</p><h3>Оценка преди покупката</h3><p>План, снимки, състояние, достъпни документи и инвестиционна цел са основата за предварителна оценка. Скритите дефекти и ограниченията се уточняват при оглед и необходимите проверки. Данъчният режим се проверява със счетоводител преди сделката и авансовите плащания.</p><h3>ДДС при инвестиционни сделки от 2027 г.</h3><p>От 1 януари 2027 г. чл. 97г от ЗДДС въвежда специално основание за регистрация при определени облагаеми доставки на нови сгради, части от тях и недвижими имоти. При приложимост заявлението се подава най-късно седем дни преди данъкът да стане изискуем. Обичайното упражняване на правото на собственост от физически лица не попада автоматично в този режим. Проверете конкретната сделка с данъчен специалист, включително преди авансово плащане.</p><p><a href="https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=248036">Източник: Държавен вестник, § 25 и § 106 от ЗИД на ЗДДС</a>. Информация към 19.12.2026 г.</p><h3>Една отговорност за договорения резултат</h3><p>Renovivo координира проектантските решения, изпълнението и контрола в рамките на договорения обхват. Нивото на завършеност и критериите за приемане се определят предварително.</p>{more("konsultacia?scenario=investment#forma","Заявете оценка на имота","button")}</div></section></>);
  page("blog","Журнал","Журнал за интериор, строителство и материали","Проектантски решения, технически критерии и практически насоки за жилището.",<Journal all posts={posts}/>)
 posts.forEach((post)=>page("blog/"+post.slug,"Журнал / "+post.category,post.title,post.excerpt,<article>{photo(post.image_url,post.title)}<div className="prose"><BlogContent content={post.content}/>{post.sources?.length?<section aria-label="Технически източници"><h2>Технически източници</h2><ul>{post.sources.map(([label,url])=><li key={url}><a href={url}>{label}</a></li>)}</ul></section>:null}<p>Планирате ремонт в София? Вижте <a href="/services">етапите на изпълнение</a> и <a href="/budget">изчислете бюджета за вашето жилище</a>.</p>{more("blog","Обратно към журнала")}</div></article>))
 add("contact","Заявете оглед в София","Свържете се с Renovivo по телефон или имейл за оглед и оферта за цялостен ремонт.",<Contact/>)
 page("privacy","Данни","Поверителност","Как използваме данните, които ни предоставяте при запитване за ремонт или оглед.",<section className="prose"><h2>Запитвания</h2><p>Renovivo използва името, телефона или имейла, населеното място и описанието на ремонта, за да се свърже с вас и да обсъди оглед и оферта. При изпращане през сайта Resend доставя заявката по имейл до Renovivo. Ако този канал е недостъпен, заявката може да се обработи и запише чрез Supabase.</p><p>При избор на „Подгответе имейл“ текстът остава в браузъра, докато не го копирате или отворите в приложението си за поща. Изпращането става от вашата поща.</p><h2>Технически услуги</h2><p>Сайтът се обслужва от Vercel. За защита на формата от автоматични заявки използваме hCaptcha, която може да обработва IP адрес и данни за браузъра. Вижте <a href="https://www.hcaptcha.com/privacy">политиката на hCaptcha</a> и <a href="https://www.hcaptcha.com/terms">условията за ползване</a>.</p><p>За въпроси, достъп, поправка или изтриване на изпратена информация пишете на {mail}.</p></section>)
 return pages
}
