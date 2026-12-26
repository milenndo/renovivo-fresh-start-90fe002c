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
import {Collection,Residence} from "./collection"
import {Calculator} from "./calculator-page"
import {Ask,Hero,Homes,MetraShort,Quality,Services,Stages,Standards,Steps,WallLight,Work} from "./home"
import {Book} from "./book"
import {How,Threeroom} from "./how-page"
import {arrow,link,mail,more,num,phone,photo,showsSums,tag} from "./ui"
import {ClientScenarios} from "./client-scenario-cards"
import {Coatings,CoatingDetail,isCoating} from "./coatings"
import {Edna} from "./edna-page"
const projects=existing
// „Нашата работа“ becomes „Реални обекти“ with the first published object.
const nav=[["services","Услуги"],["kak-rabotim","Как работим"],["portfolio","Нашата работа"],["about","За нас"]]
const secondary=[["budget","Опишете ремонта"],["services/interior-design","Интериорен проект"],["investitori","За инвеститори"],["services/specialized-coatings","Декоративни покрития"],["3d-scanning","Измерване на жилища"],["model","3D модели"],["mezonet","Мезонет на две нива"],["metra","Проследяване в Metra"],["blog","Журнал"]]
type Post={slug:string,title:string,excerpt:string,content:string,category:string,image_url:string,created_at?:string,updated_at?:string,meta_title?:string|null,meta_description?:string|null,sources?:string[][]}
const researchArticles:Post[]=[
  {
    "slug": "ravninnost-i-finish",
    "title": "Равна стена не означава само гладка шпакловка",
    "excerpt": "Геометрията, финишът и осветлението са три отделни решения. Уточнете ги преди подготовката на стената.",
    "category": "Строителна прецизност",
    "image_url": "",
    "content": "## Гладкостта не е равнинност\nЕдна стена може да е гладка на допир и въпреки това да има отклонения от равнината. Проверката с прав мастар и измерване на просвета оценява геометрията; вертикалността се проверява отделно. Дължината на измервателната база, местата за проверка и допустимите отклонения трябва да са определени предварително.\n## Какво означава Q4\nСтепените Q1–Q4 описват обработката на повърхността на гипсовите плоскости. Q4 включва обработка на цялата повърхност, но сама по себе си не гарантира определена геометрична равнинност или липса на сенки при всякакво осветление. При всички стандарти на Renovivo фугите на гипсокартона трябва да останат незабележими при договореното осветление.\n## Защо цената е различна\nПри Signature изправяме договорените масивни стени по отвес и в равнина с по-строги допуски. Ако скритото осветление насочва светлината покрай една стена, можем да предвидим Signature само за нея. Измерваме отклоненията и описваме допълнителната работа и цената отделно в офертата. Стандартното изпълнение също трябва да отговаря на договорените технически критерии.",
    "sources": [["IGG — Merkblatt 2, повърхностни качества","https://www.gips.de/fileadmin/user_upload/download/merkblaetter/gipsplatten_und_gipsfaserplatten/IGG-Merkblaetter_Aktuell/IGG_MB2_Oberflaechen_-_Stand_2017_-_Adressenaenderung_2025.pdf"],["DIN 18202 — геометрични допуски","https://www.dinmedia.de/en/standard/din-18202/307314612"]],
    "created_at": "2026-12-19T00:00:00+02:00",
    "updated_at": "2026-12-19T00:00:00+02:00"
  },
  {
    "slug": "parket-i-granitogres-prehod",
    "title": "Преход между две настилки: решение в проекта",
    "excerpt": "Преходът между паркет и гранитогрес започва с височините на слоевете, а не с избора на лайсна.",
    "category": "Материали и детайли",
    "image_url": "",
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
    "image_url": "",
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
 {title:"Какво остава зад готовата стена",slug:"dosie-na-remonta",image_url:"",category:"Контрол",excerpt:"Снимките преди затваряне на стените са полезни и години след предаването на ключа.",content:`## Общ кадър преди детайла
Снимка само на тръба трудно се свързва с конкретна стена след ремонта. Затова първо показваме цялата стена с постоянен ориентир като врата или прозорец. След това идват близките кадри на връзките.
## Подреждане по помещения
Към снимката добавяме помещение, етап и описание на видимото. Така при теч можете да насочите специалиста към конкретната зона. Снимките са ориентир и не заменят проверката на място.
## Промените остават при вас
Когато проектното положение на кухненски извод се промени, важна е последната изпълнена позиция. Запазете снимката и писменото решение до съответния чертеж.
## При следваща промяна на дома
За новия собственик е полезно да знае какво е сменено и къде има достъп за обслужване. При предаване на копия отделете личните данни от техническата документация.`},
 ...renovationPosts2026,
 {...getPlanningRenovationPost("bg"),image_url:""},
 {...getMicrocementPost("bg"),image_url:"/edition/M1.webp"}
]
const logo=<a className="logo" href={link()} aria-label="Renovivo, начало"><img src="/brand/renovivo-icon-dark.svg" width="43" height="45" alt=""/>RENOVIVO</a>
function Header({path}:{path:string}){
 const here=(url:string)=>path===url||path.startsWith(url+"/")
 return <><a href="#main" className="skip">Към съдържанието</a><header>{logo}
 <nav id="nav" aria-label="Навигация">{nav.map(([url,label])=><a key={url} aria-current={here(url)?"page":undefined} href={link(url)}>{label}</a>)}<a className="mobile" href="/konsultacia">Запитване</a><a className="mobile" href={link("contact")}>Контакти</a></nav>
 <a className="hm-ask-link" href="/konsultacia">Запитване</a>
 <button className="mobile menu" aria-controls="nav" aria-expanded="false" aria-label="Меню"><span/><span/></button></header></>
}
function Footer({path}:{path:string}){
 return <>{path!=="contact"&&<section className="closing"><div><h2>Запитване <em>за ремонт.</em></h2><p>Площ, състояние и какво искате да промените. Това стига за първия разговор.</p></div>{more("konsultacia#forma","Изпратете запитване","button")}</section>}
 <footer><div>{logo}<p>Цялостни ремонти и довършителни работи в София</p></div>
 <div>{mail}<a href="/contact">Контакти</a><span>Понеделник – петък<br/>08:00 – 18:00</span></div>
 <div>{nav.map(([u,t])=><a key={u} href={link(u)}>{t}</a>)}</div>
 <div className="cf-secondary">{secondary.map(([u,t])=><a key={u} href={link(u)}>{t}</a>)}</div>
 <aside>© Renovivo <a href={link("privacy")}>Поверителност</a><a href="#top">Нагоре ↑</a></aside></footer></>
}
function Process({full=false}={}){
 return <section className="split process" id="process">
 {photo(steps[0][3],frameAlt[steps[0][3]],"portrait")}
 <div>{tag("Как работим")}<h2>Етапи <em>на работа.</em></h2>
 {steps.map(([title,text,result,src],i)=><details key={title} open={i===0} data-photo={src} data-frame-alt={frameAlt[src]}><summary><small>{num(i)}</small>{title}</summary><p>{text}</p><p><strong>{result}</strong></p></details>)}
 <p>Подбираме съвместими системи — от грундове, шпакловки, лепила и хидроизолация до инженерно дърво, паркет с рисунък, гранитогрес, естествен камък и устойчиви интериорни бои. Класът и конкретните продукти се уточняват по проект и бюджет; цветът и финишът се одобряват с мостри.</p>{!full&&more("services","Какво включва ремонтът")}</div></section>
}
function Interiors({all=false}){
 return <><Collection all={all}/>{all&&<div className="wrap rv-archive"><details><summary>Още пет разпределения на апартаменти</summary>{projects.map(p=><p key={p.id}><a href={link("portfolio/"+p.id)}>{p.title.bg} ↗</a></p>)}</details></div>}</>
}
function FAQ(){
 return <section className="split faq"><h2>Чести <em>въпроси</em></h2><div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
}
// The description belongs to the actual frame, even when used on several pages.
const frameAlt:Record<string,string>={
 "/homes/d-dnevna-s.webp":"Трапезна маса между кухнята и мястото за сядане в дневната",
 "/homes/t-otgore-s.webp":"Мебелен план на тристаен апартамент в изглед отгоре",
 "/edition/M2.webp":"Завършен плот с интегрирана мивка и стенен смесител",
 "/images/services/drywall-attic.webp":"Монтаж на гипсокартон по метална конструкция под покривен скат",
 "/images/services/drywall-details.webp":"Частично затворена обшивка с видими метални профили и минерална вата",
 "/images/services/finishing-works.webp":"Шпакловане на стена преди боядисване",
 "/images/services/apartment-renovation.webp":"Разкрита тухлена зидария и отвор между помещенията при демонтаж",
 "/images/services/smart-installations.webp":"Настройване на стенен термостат с таблет",
 "/images/services/windows-installation.webp":"Проверка с нивелир на вертикалната страна на прозоречната рамка",
 "/images/services/doors-installation.webp":"Проверка на каса за интериорна врата с нивелир",
 "/edition/oak.webp":"Сравняване на дървесна мостра с лицето на шкафа",
 "/edition/M4.webp":"Вътрешно стълбище със светли стъпала и стенна ръкохватка",
 "/edition/M1.webp":"Баня с безфугово покритие и стъклена преграда при душа",
 "/studio/56-0.webp":"Дневна с кухненска линия и пейка до трапезната маса",
 "/images/home/budget.jpg":"Архитектурен план с линия и моливи",
 "/images/blog/2026/remont-ceni.webp":"План, ролетка и мостри на настилки в помещение в ремонт",
 "/images/blog/2026/banya.webp":"Хидроизолация по стените и пода около сифона преди облицовката",
 "/images/blog/2026/staro-stroitelstvo.webp":"Съществуващ паркет, радиатор и стена с нарушено покритие",
 "/images/blog/2026/podgotovka.webp":"Защитени мебели и под преди началото на ремонта",
 "/images/blog/2026/shpaklovka.webp":"Шпаклована стена до прозорец и инструменти за заглаждане"
}
function articleFrame(post:Post){
 return post.image_url ? photo(post.image_url,frameAlt[post.image_url]||post.title) : null
}
function Journal({posts=articles}){
 const entry=(post:Post)=><a key={post.slug} href={link("blog/"+post.slug)}>{articleFrame(post)}<small>{post.category}</small><h3>{post.title}</h3><p>{post.excerpt}</p></a>
 const guides=posts.filter(p=>!p.image_url)
 return <section className="wrap">
 <div className="stories">{posts.filter(p=>p.image_url).map(entry)}</div>
 {guides.length>0&&<><h2 style={{marginTop:"1.5em"}}>Практически <em>насоки</em></h2><div className="stories">{guides.map(entry)}</div></>}
 </section>
}
function Wall(){
 const info=[
  ["Основа","Запазваме снимка на стената преди работата по нея."],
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
function Home(){
 return <><Hero/><Book/><Steps/><Stages/><Ask text="В кой етап е вашето жилище?" url="budget" label="Опишете ремонта"/><Homes/><Standards/><details id="signature-wall"><summary style={{margin:"0 var(--edge)"}}>Signature · Кога една стена изисква специална подготовка</summary><WallLight/></details><Ask text="Искате да видим вашите стени?" label="Поискайте оглед"/><Services/><FAQ/></>
}
function Lounge(){
 const scenes=[
  ["Renovivo   /   София","Цялостни ремонти","в София.","Проектираме интериора. Изпълняваме ремонта. Следите всеки етап в Metra.","","Разгледайте в 3D","sofia"],
  ["01  /  Интериор","Дневна","с трапезария.","В тези 54 м² оставяме погледа към камината свободен. Диванът е вляво, а до прозорците има място за шестима.","portfolio","Разгледайте интериорите","sofia"],
  ["02  /  Оглед и оферта","Откъде","започваме.","Измерваме стаята и проверяваме състоянието на стените и пода. Получавате оферта с количества и цени за всяка дейност.","budget","Опишете ремонта","M4"],
  ["03  /  Инсталации","Какво остава","скрито?","Преди да затворим стените, сверяваме ключовете, контактите и осветлението с мебелния план. Снимките на трасетата остават в Metra.","metra","Вижте примерен отчет","sofia"],
  ["04  /  Повърхности","От стените","до пода.","Затваряме конструкцията, подготвяме стените и полагаме настилката. Съгласуваме прехода между материалите при всеки праг.","services/specialized-coatings","Изберете покритие","M3"],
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
 <section className="intro" id="intro">{tag("Renovivo  /  София")}<h2>Етапи <em>на ремонта.</em></h2><p>Разработваме <a href="/services/interior-design">цялостен интериорен проект</a> с планове и детайли за изпълнение. Поемаме <a href="/services/apartment-renovation">основния ремонт на апартаменти</a>, <a href="/services/house-renovation">ремонта на къщи</a> и <a href="/services/finishing-works">довършването на нови жилища</a> в София. Един ръководител съгласува проекта, майсторите и доставките. От <a href="/services/bathroom">ремонта на банята</a> до последния монтаж знаете какво влиза в <a href="/budget">цената</a>.</p></section>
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
 return <section className="split feature">{photo(src,frameAlt[src]||title,"portrait")}<div>{tag(k)}<h2>{title}</h2><p>{a}</p><p>{b}</p>{more(url,cta)}</div></section>
}
export function renderEdition(cms:Post[]=[]){
 const posts=[...researchArticles,...cms.filter(item=>!articles.some(a=>a.slug===item.slug)),...articles.filter(a=>!researchArticles.some(r=>r.slug===a.slug))]
 const pages=new Map<string,string>()
 const add=(slug:string,title:string,desc:string,content:ReactNode)=>{
  const post=posts.find(p=>slug==="blog/"+p.slug)
  const selected=homes.find(h=>slug==="portfolio/apartment-"+h.area)
  const image=(post&&!post.image_url)||["budget","metra","3d-scanning"].includes(slug)?"/brand/renovivo-b1-horizontal-dark-on-light.png":slug==="mezonet"?"/edna/obratno.webp":selected?"/gallery/"+selected.id+"-0.webp":post?.image_url||chapters.find(c=>slug==="services/"+c[0])?.[2]||projects.find(p=>slug==="portfolio/"+p.id)?.rooms.find(r=>r.id==="living")?.image
  const body=<html lang="bg"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
   <Seo slug={slug} title={post?.meta_title?.replace(/ *\| *Renovivo$/i,"")||title} description={post?.meta_description||desc} photo={image} created_at={post?.created_at} updated_at={post?.updated_at}/>
   {slug==="contact"&&<script type="module" src="/edition/inquiry.js"/>}

   <link rel="icon" href="/brand/renovivo-icon-dark.svg"/><link rel="preload" href="/edition/normal-cyrillic.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
   <link rel="stylesheet" href="/edition/site.css"/><script defer src="/edition/site.js"/><link rel="stylesheet" href="/edition/collection.css"/>
   <link rel="stylesheet" href="/edition/construction.css"/>{["","kak-rabotim","portfolio","portfolio/tristaen-75"].includes(slug)&&<link rel="stylesheet" href="/edition/home.css"/>}{slug===""&&<><link rel="stylesheet" href="/edition/book.css"/><script type="module" src="/edition/book.js"/><script type="module" src="/edition/stages.js"/><script type="module" src="/edition/light.js"/></>}{slug==="budget"&&<><link rel="stylesheet" href="/edition/calculator.css"/><script type="module" src="/edition/calculator.js"/></>}
   {["portfolio","mezonet"].includes(slug)&&<link rel="stylesheet" href="/edition/edna.css"/>}{slug==="mezonet"&&<script type="module" src="/edition/edna.js"/>}
   {(slug==="model")&&<><link rel="stylesheet" href="/edition/explore.css"/><script type="module" src="/edition/explore.js"/></>}
   {slug==="metra"&&<><link rel="stylesheet" href="/edition/portal.css"/><script type="module" src="/edition/portal.js"/></>}
   {slug==="dnevna"&&<><link rel="stylesheet" href="/edition/tour.css"/><script type="module" src="/edition/tour.js"/></>}</head>
   <body id="top" className={slug!=="dnevna"?"inner":"home"}><Header path={slug}/><main id="main">{slug&&slug!=="dnevna"&&slug!=="model"&&<Trail slug={slug} title={title}/>}{content}</main><Footer path={slug}/></body></html>
  pages.set(slug,"<!doctype html>"+renderToStaticMarkup(body))
 }
 const page=(slug:string,k:string,t:string,d:string,body:ReactNode)=>add(slug,t,d,<><Head k={k} title={t} text={d}/>{body}</>)
 add("","Цялостни ремонти в София – апартаменти и къщи","Цялостни ремонти и довършителни работи в София. Ново строителство, основен ремонт, интериорен проект, ориентировъчен бюджет и консултация.",<Home/>)
 page("services","Услуги","Какво включва цялостният ремонт","От огледа и количествената сметка до инсталациите, настилките и предаването на жилището. Вижте как уточняваме обхвата и следим работата.",<><Services first/><ClientScenarios/><Scope/><Standards/><Process full/><Quality/><div id="works"><Directory/></div><Coatings compact/>{feature("Документация","Преди да затворим стените","/images/services/drywall-details.webp","Преди да затворим обшивката, проверяваме изолацията между профилите, усилванията за мебели и трасетата на инсталациите. Съхраняваме снимките по помещения.","При сложна геометрия уточняваме дали е необходимо лазерно сканиране.","3d-scanning","Измерване на място")}<FAQ/></>)
 page("budget","Планиране","Бюджет за цялостен ремонт в София",showsSums?"Отговорете на четири кратки въпроса и вижте какъв бюджет да предвидите за ремонта. Без регистрация, телефон и имейл.":"Отговорете на четири кратки въпроса и вижте какво влиза във вашия ремонт. Сумата даваме след кратък разговор и оглед.",<><Calculator/><section className="prose scope"><h2>От какво зависи цената</h2><p>Цената не зависи само от площта. Броят на баните, подмяната на стари инсталации, състоянието на стените и сложните детайли по таваните променят количествата и цената.</p><p>Преди да сравнявате оферти, проверете кои демонтажи, доставки и монтажи влизат в <a href="/services">обхвата на ремонта</a>. Уточнете отделно мебелите по поръчка и уредите.</p></section>
 <section className="prose" data-topic="bill-of-quantities"><h2>Как се чете количествено-стойностната сметка?</h2>
 <p>За всяка дейност виждате количеството, мерната единица, единичната цена и стойността. При под с паркет например проверете следните позиции.</p>
 <table style={{width:"100%"}}><thead><tr><th scope="col">Дейност</th><th scope="col">Какво да уточните</th></tr></thead>
 <tbody><tr><th scope="row">Подготовка на основата · м²</th><td>Каква площ изисква изравняване и как е измерена?</td></tr>
 <tr><th scope="row">Лепене на паркет · м²</th><td>Включени ли са лепилото и трудът? Кой доставя паркета?</td></tr>
 <tr><th scope="row">Монтаж на первази · л. м</th><td>Каква е дължината след приспадане на отворите за врати?</td></tr></tbody></table>
 {more("blog/sravnenie-na-oferti","Как да сравните офертите")}</section><FAQ/></>)
 page("portfolio","Нашата работа","Довършителни работи и интериорни идеи","Интериорни концепции за апартаменти и къщи. Разгледайте примерни разпределения, материали и детайли за изпълнение.",<><Homes/><Work full/><Interiors all/><Visit/></>)
 page("kak-rabotim","Как работим","Планиране, проектиране, изпълнение, предаване","Прецизно планиране и проектиране, след това изпълнение и предаване. Какво включва всеки етап, с пример за двустаен апартамент.",<How/>)
 add("portfolio/tristaen-75","Тристаен апартамент, 75 м²: примерен проект","Примерен проект за тристайно жилище: отворена кухня, гардеробна зад леглото, детска с ниша и три варианта за една стена.",<Threeroom/>)
 add("mezonet","Мезонет на две нива: примерен проект","Примерен проект за мезонет с дневна, висока шест метра: разпределение, материали и осветление, стая по стая. С дневна и вечерна светлина и 3D модел, който се върти.",<Edna/>)
 add("dnevna","Дневна с камина и трапезария · 54 м²","3D разрез на дневна с план на мебелите, инсталациите и осветлението.",<Lounge/>)
 add("model","3D модели на апартаменти и къщи","Изберете жилище, отворете плана и влезте в стаите. Разгледайте как се променя всяко пространство при дневно и вечерно осветление.",<><h1 className="rv-hidden">Виртуална 3D разходка из осем жилища</h1><div id="explore" data-home="01"/><div className="wrap rv-links"><a className="more" href="/razhodka">Още виртуални разходки ↗</a><a className="more" href="/dnevna">План на дневна от 54 м² ↗</a></div></>)
 homes.forEach((h,i)=>add("portfolio/apartment-"+h.area,h.title+" · "+h.area+" м²",h.intro,<Residence index={i}/>))
 projects.forEach(p=>add("portfolio/"+p.id,p.title.bg,p.intro.bg,<Project p={p}/>))
 page("about","За Renovivo","Един изпълнител за целия ремонт","Работим в София и околните населени места. Renovivo отговаря за договорения обхват на проекта, изпълнението и контрола от първото измерване до предаването.",<>
 {feature("На обекта","Координация на обекта","/edition/oak.webp","Сравняваме мострата с мебелните фронтове на място. Проверяваме и дали отворените врати на шкафовете ще закрият ключове или контакти.","Вашият ръководител събира въпросите от екипите и ги обсъжда с вас, преди съответната работа да започне.","services","Организация на ремонта")}<Standards/><MetraShort/></>)
 page("metra","Проследяване","Metra и досието на ремонта","По време на ремонта виждате промените. След него имате снимки на скритите трасета.",<><div id="clientDemo"/><section id="project-book"><a href="/project-book/one-line.pdf">Project Book · Една линия · 65 м² · PDF</a></section><Portal full/><Wall/>
 <section className="wrap cf-standards" data-topic="hidden-pipes">{tag("В досието")}<h2>Къде минават тръбите?</h2>
 <p>Ако след време монтирате шкаф в банята, отворете снимките на стената преди полагането на плочките.</p>
 <div><div><h3>Общ изглед</h3><p>По ъгъла на помещението и отвора на вратата разпознавате коя стена е снимана.</p></div>
 <div><h3>Трасе</h3><p>В близък план се вижда къде тръбите променят посоката си и къде са изводите за смесителя.</p></div>
 <div><h3>Преди монтаж</h3><p>Покажете снимките на монтажника. Той проверява трасетата на място, преди да пробие стената.</p></div></div>
 <p>{more("blog/dosie-na-remonta","Какво документираме")}</p></section></>)
 page("3d-scanning","Преди ремонта","Прецизно измерване на жилища преди ремонт","На място измерваме помещенията и отбелязваме отворите, нивата и видимите изводи. По тези данни подготвяме основата за разпределението и мебелите.",<>
  <section className="wrap cf-standards" style={{paddingTop:0}}>
   <h2>От размерите <em>до проекта.</em></h2>
   <div>
    <div><h3>Измерване на място</h3><p>Проверяваме дължините на стените, светлите височини и размерите на вратите и прозорците. При ниши и скосени тавани измерваме в няколко точки.</p></div>
    <div><h3>План на жилището</h3><p>На плана нанасяме колоните, шахтите и видимите изводи. Отбелязваме и местата, където трябва да се провери какво има зад съществуващата облицовка.</p></div>
    <div><h3>3D модел по задание</h3><p>При сложна геометрия можем да изработим модел по измерените размери. Например под скат проверяваме каква височина остава за гардероба и дали вратите му ще се отварят.</p></div>
   </div>
   <details><summary>Кога е полезно лазерното сканиране?</summary><p>С лазерна ролетка измерваме отделни разстояния. При много чупки и криви повърхности може да е подходящ лазерен скенер. Той записва множество точки в пространството. От тези данни след обработка може да се изработи модел.</p><p>Предварително уточняваме дали ви е нужен оразмерен план, 3D модел или и двете. Лазерното сканиране се договаря отделно.</p></details>
   <details><summary>Кога се вземат размерите за мебели?</summary><p>Преди производството проверяваме отново размерите между готовите стени, нивото на пода и местата на изводите. Обшивките, облицовките и настилките променят свободното пространство.</p></details>
  </section>
  <Ask text="Имате план или скица на жилището?" url="konsultacia?goal=design#forma" label="Обсъдете проекта"/>
 </>)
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
 chapters.forEach(([id,t,s,d,a,b],i)=>id==="interior-design"?page("services/"+id,"Проектиране",t,d,<><Studio full/><section className="intro" id="plan-za-apartament"><h2>Един план за <em>целия апартамент.</em></h2>
  <p>Ако увеличим кухнята, ще остане ли място за маса? Може ли в коридора да има гардероб, без да се стеснява входът към дневната? Разглеждаме жилището като едно цяло.</p>
  <p>Първият разговор е безплатен. Изпратете план с размери, снимки и списък с мебелите, които искате да запазите. Преди да възложите идейния план, потвърждаваме писмено обхвата, цената и срока.</p>
  <details><summary>Какво получавате с идейния план?</summary><p>Един вариант на разпределение с основните мебели във всички помещения. В общ PDF отбелязваме проходите, отварянето на вратите, местата за съхранение и връзките между кухнята, трапезарията и дневната.</p>
  <p>Подбираме до пет ключови мебели за жилището с размери и връзки към магазини. Отбелязваме какво трябва да се провери на място преди поръчка или ремонт. Включена е една обща корекция по първоначалното задание.</p>
  <p>Работим по предоставените размери. Планът е за обсъждане на подредбата. Заснемане, фотореалистични визуализации, работни чертежи, инженерни проекти и производство на мебели се възлагат отделно.</p></details>
  <a className="more" href="/konsultacia?goal=design&amp;brief=apartment#forma">Обсъдете апартамента безплатно →</a></section><Visit/><Interiors/><Portal/></>):isCoating(id)?page("services/"+id,"Специализирани покрития",t,d,<><CoatingDetail id={id}/>{projectGuide(id)}</>):page("services/"+id,"Част от ремонта",id==="finishing-works"?"Довършителни работи в София за ново строителство":t,id==="finishing-works"?"От шпакловка и замазка до готово жилище в София. Вижте как уточняваме корекциите по инсталациите, банята, настилките и монтажа на вратите.":id==="apartment-renovation"?"Цялостен ремонт на апартамент в София от демонтажите до финалните монтажи. Вижте как да сравните оферти и кои разходи зависят от огледа.":d,<>{serviceLead(id,s,a,b)}<Details id={id}/>{projectGuide(id)}<section className="wrap next">{more("services/"+chapters[(i+1)%chapters.length][0], "Следва · "+chapters[(i+1)%chapters.length][1])}</section></>))
 page("investitori","Инвестиционни имоти","Жилище за продажба или за отдаване","Архитектурни решения, ремонт и управление на изпълнението според предназначението на имота.",<><section className="wrap"><div className="heading"><h2>Продажба <em>или отдаване.</em></h2></div><div className="prose"><h3>Fix &amp; Flip — подготовка за последваща продажба</h3><p>Оценяваме състоянието, възможностите на разпределението и необходимия обхват. Подбираме решения според целевия купувач, планирания бюджет и срок. Не обещаваме продажна цена или доходност.</p><h3>Buy to Let — подготовка за отдаване под наем</h3><p>Приоритет са функционалността, устойчивите материали, обслужването на инсталациите и разходите за поддръжка. Обзавеждането се съобразява с предполагаемия начин на обитаване.</p><h3>Оценка преди покупката</h3><p>План, снимки, състояние, достъпни документи и инвестиционна цел са основата за предварителна оценка. Скритите дефекти и ограниченията се уточняват при оглед и необходимите проверки. Данъчният режим се проверява със счетоводител преди сделката и авансовите плащания.</p><h3>ДДС при инвестиционни сделки от 2027 г.</h3><p>От 1 януари 2027 г. чл. 97г от ЗДДС въвежда специално основание за регистрация при определени облагаеми доставки на нови сгради, части от тях и недвижими имоти. При приложимост заявлението се подава най-късно седем дни преди данъкът да стане изискуем. Обичайното упражняване на правото на собственост от физически лица не попада автоматично в този режим. Проверете конкретната сделка с данъчен специалист, включително преди авансово плащане.</p><p><a href="https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=248036">Източник: Държавен вестник, § 25 и § 106 от ЗИД на ЗДДС</a>. Информация към 19.12.2026 г.</p><h3>Какво координираме</h3><p>Renovivo координира проектантските решения, изпълнението и контрола в рамките на договорения обхват. Нивото на завършеност и критериите за приемане се определят предварително.</p>{more("konsultacia?scenario=investment#forma","Заявете оценка на имота","button")}</div></section></>);
  page("blog","Журнал","Журнал за интериор, строителство и материали","Проектантски решения, технически критерии и практически насоки за жилището.",<Journal posts={posts}/>)
 posts.forEach((post)=>page("blog/"+post.slug,"Журнал / "+post.category,post.title,post.excerpt,<article>{articleFrame(post)}<div className="prose"><BlogContent content={post.content}/>{post.sources?.length?<section aria-label="Технически източници"><h2>Технически източници</h2><ul>{post.sources.map(([label,url])=><li key={url}><a href={url}>{label}</a></li>)}</ul></section>:null}<p>Планирате ремонт в София? Вижте <a href="/services">етапите на изпълнение</a> и <a href="/budget">изчислете бюджета за вашето жилище</a>.</p>{more("blog","Обратно към журнала")}</div></article>))
 add("contact","Заявете оглед в София","Свържете се с Renovivo по телефон или имейл за оглед и оферта за цялостен ремонт.",<Contact/>)
 page("privacy","Данни","Поверителност","Как използваме данните, които ни предоставяте при запитване за ремонт или оглед.",<section className="prose"><h2>Запитвания</h2><p>Renovivo използва името, телефона или имейла, населеното място и описанието на ремонта, за да се свърже с вас и да обсъди оглед и оферта. При изпращане през сайта Resend доставя заявката по имейл до Renovivo. Ако този канал е недостъпен, заявката може да се обработи и запише чрез Supabase.</p><p>При избор на „Подгответе имейл“ текстът остава в браузъра, докато не го копирате или отворите в приложението си за поща. Изпращането става от вашата поща.</p><h2>Технически услуги</h2><p>Сайтът се обслужва от Vercel. За защита на формата от автоматични заявки използваме hCaptcha, която може да обработва IP адрес и данни за браузъра. Вижте <a href="https://www.hcaptcha.com/privacy">политиката на hCaptcha</a> и <a href="https://www.hcaptcha.com/terms">условията за ползване</a>.</p><p>За въпроси, достъп, поправка или изтриване на изпратена информация пишете на {mail}.</p></section>)
 return pages
}
