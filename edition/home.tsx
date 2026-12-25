import {arrow,link,more,num,phone,photo,showsSums} from "./ui"
import {steps} from "./content"
import {standards} from "./calculator-options.js"

export function Hero(){
 return <section className="rv-cover">
  <picture><source media="(max-aspect-ratio:4/5)" srcSet="/edition/sofia-portrait.webp"/><img src="/edition/sofia.webp" width="1536" height="1024" alt="Дневна с камина и трапезария с изглед към планината" {...{fetchpriority:"high"}}/></picture>
  <div><h1>Цялостни ремонти и{"\u00a0"}<em>довършителни работи</em> в София</h1>
  <p>Прецизно изпълнение, ясна оферта и контрол на всеки етап.</p>
  <div className="rv-links">{more("konsultacia","Обсъдете вашия ремонт","button")}<a href="/portfolio">Вижте нашата работа</a></div></div>
  <aside><span>Концептуално изображение</span><span className="cf-hours">Понеделник – петък, 08:00 – 18:00</span>{phone}</aside>
 </section>
}

const services=[
 {title:"Ново жилище",result:"От шпакловка и замазка до дом, в който се нанасяте.",image:"finishing-works",alt:"Майстор шпаклова стена в ново жилище",scope:["Ток и вода според вашето разпределение","Бани, стени, тавани и подове","Врати, осветление и финални монтажи"],url:"services/finishing-works",cta:"Как довършваме ново жилище"},
 {title:"Основен ремонт",result:"Старото жилище получава нови инсталации, бани и повърхности.",image:"apartment-renovation",alt:"Изравняване на под в старо жилище с открита тухлена стена",scope:["Демонтаж и извозване","Нови ток и вода","Изравняване, бани, подове и врати"],url:"services/apartment-renovation",cta:"Как протича основният ремонт"},
 {title:"Довършителни работи",result:"Един етап, изпълнен докрай: стени, тавани, мансарда или настилки.",image:"drywall-attic",alt:"Монтаж на гипсокартон по скосен таван с покривен прозорец",scope:["Гипсокартон, мансарди и окачени тавани","Шпакловка и боядисване","Паркет, плочки и декоративни покрития"],url:"services#works",cta:"Всички довършителни работи"}
]
// `first`: on /services the cards open the page, so their first image is the largest thing on screen.
export function Services({first=false}){
 return <section className="wrap cf-services" id="uslugi"><h2>Откъде започва <em>вашият ремонт?</em></h2>
  <div className="cf-cards">{services.map((s,i)=><article key={s.title}>{photo(`/images/services/${s.image}.webp`,s.alt,"cf-photo",first&&!i)}<h3>{s.title}</h3><p>{s.result}</p><ul>{s.scope.map(x=><li key={x}>{x}</li>)}</ul>{more(s.url,s.cta)}</article>)}</div>
  <p className="cf-addon">Нужен ви е и проект? Към ремонта добавяме <a href="/services/interior-design">интериорен проект</a> с планове и детайли за изпълнение. Работим и по готов проект на ваш дизайнер.</p>
 </section>
}

const practice=[
 ["Стени и тавани","Гипсокартон, обработка на фугите и шпакловка до боядисване.","services/drywall-construction","Как подготвяме стените"],
 ["Мансарди","Скосени тавани, изолация и облицовка около покривни прозорци.","3d-scanning","Как измерваме сложен покрив"],
 ["Настилки и преходи","Подготовка и нивелация на пода, така че два материала да се срещнат на едно ниво.","blog/parket-i-granitogres-prehod","Как решаваме прехода"]
]
export function Work({full=false}){
 return <section className={"cf-work"+(full?" cf-full":"")} id="experience"><div><h2>Нашата работа <em>започва под боята.</em></h2>
  <p>Практическият ни опит е в довършителните работи. Това са слоевете, които решават дали готовата стая изглежда изчистена.</p>
  <dl>{practice.map(([t,d,u,c])=><div key={t}><dt>{t}</dt><dd>{d} <a href={link(u)}>{c}</a></dd></div>)}</dl>
  <p className="cf-honest">Снимки от обекти ще публикуваме тук, когато собствениците им разрешат. Дотогава изображенията са илюстрации и концепции, не изпълнени обекти.</p></div>
  {!full&&<a className="cf-concept" href="/edna-linia"><figure><img src="/edna/obratno-s.webp" srcSet="/edna/obratno-s.webp 1500w, /edna/obratno.webp 1920w" sizes="(max-width:900px) 100vw, 46vw" width="1920" height="1280" loading="lazy" decoding="async" alt="Концепция за дневна на два етажа с библиотека и стълба"/><figcaption>Концепция, не изпълнен обект</figcaption></figure><span>Шест метра, концепция за мезонет {arrow}</span></a>}
 </section>
}

// Principles taken only from verified Interior Lab records; see docs/construction-first/EVIDENCE.csv.
const topics=[
 ["Равнинност","Договаряме колко милиметра отклонение допускаме и с какъв мастар мерим. Степента на шпакловане Q4 описва повърхността, не равнината.","blog/ravninnost-i-finish","Равна стена и гладка шпакловка"],
 ["Фуги","Ъглите и връзките със санитарията се движат, затова се уплътняват еластично. До мрамор се използва неутрален силикон."],
 ["Преходи","Паркетът и плочките се срещат под затворената врата. Височините на слоевете се смятат преди замазката.","blog/parket-i-granitogres-prehod","Преход между паркет и гранитогрес"],
 ["Паркет","Влагата в замазката се мери преди полагане. Фугата до стената остава, за да може дървото да се движи."],
 ["Осветление","Вградената шина се закрепва към конструкцията според дебелината на гипсокартона. Затова осветлението се избира, преди да затворим тавана."],
 ["Акустика","Стойността в каталога е измерена в лаборатория. У дома звукът минава и покрай стената, затова се гледа целият възел.","blog/zvukoizolacia-na-zhilishte","Звукоизолация на жилище"]
]
const sources=[
 ["IGG, Merkblatt 2: повърхности Q1–Q4","https://www.gips.de/fileadmin/user_upload/download/merkblaetter/gipsplatten_und_gipsfaserplatten/IGG-Merkblaetter_Aktuell/IGG_MB2_Oberflaechen_-_Stand_2017_-_Adressenaenderung_2025.pdf"],
 ["DIN 18202: допуски за равнинност","https://www.dinmedia.de/en/standard/din-18202/307314612"],
 ["Mapei, Mapesil LM: неутрален силикон за камък","https://mapei.com/gb/en/products-and-solutions/products/detail/mapesil-lm"],
 ["Bauwerk: влага на основата преди паркет","https://www.bauwerk-parkett.com/_Resources/Persistent/e8dd15a8c189bf8a623d073483b702e7f6ca8dfe/BW_install_parquet_2_layer_en.pdf"],
 ["Havwoods: лепен паркет и фуга до стената","https://res.cloudinary.com/havwoods-global/image/upload/v1555313072/uk_solid_and_engineered_wood_flooring_glue_down_installation.pdf"],
 ["Luminii, Stenos: монтаж на вградена шина","https://www.luminii.com/wp-content/uploads/z_special_catalog_products/products/STENOS-Recessed-Trimless-Track/install-guides/Stenos-Trimless-Recessed-Track_Installation-Instructions.pdf"],
 ["ISO 16283-1: измерване на звукоизолация на място","https://www.iso.org/standard/55997.html"]
]
export function Quality(){
 return <><section className="cf-light" aria-labelledby="light-title"><div className="cf-light-text"><h2 id="light-title">Светлината показва <em>всяка вълна.</em></h2>
  <p>Преместете лампата. Двете стени са еднакво гладки, но само едната е равна.</p></div>
  <div className="cf-walls"><figure><canvas data-wall="wavy" width="480" height="340" role="img" aria-label="Гладка стена с леки вълни. При светлина покрай стената вълните се виждат."/><figcaption>Гладка</figcaption></figure><figure><canvas data-wall="flat" width="480" height="340" role="img" aria-label="Гладка и равна стена. При светлина покрай стената остава еднородна."/><figcaption>Гладка и равна</figcaption></figure></div>
  <div className="cf-lamp"><label htmlFor="lamp">Лампа</label><span aria-hidden="true">срещу стената</span><input id="lamp" type="range" min="0" max="100" defaultValue="84" aria-valuetext="покрай стената"/><span aria-hidden="true">покрай стената</span></div>
  <p className="cf-light-note">Схематична симулация. На обекта равнината и финишът се договарят отделно и се проверяват при светлината, с която ще живеете.</p></section>
 <section className="wrap cf-quality"><h2>Шест детайла, <em>които решаваме рано.</em></h2>
  <div className="cf-topics">{topics.map(([t,d,u,c])=><div key={t}><h3>{t}</h3><p>{d}</p>{u&&<a href={link(u)}>{c}</a>}</div>)}</div>
  <details className="cf-sources"><summary>На какво стъпват тези правила</summary><ul>{sources.map(([t,u])=><li key={u}><a href={u} rel="noopener">{t}</a></li>)}</ul></details>
 </section></>
}
export function Standards(){
 return <section className="wrap cf-standards"><h2>Три стандарта <em>на изпълнение.</em></h2><p>Стандартът описва прецизността и детайлите. Материалите избирате отделно.</p>
  <div>{Object.entries(standards).filter(([k])=>k!=="unknown").map(([k,[t,d]])=><div key={k}><h3>{t}</h3><p>{d}</p></div>)}</div></section>
}
export function Steps(){
 return <section className="cf-steps" id="process"><h2>От първия разговор <em>до предаването.</em></h2>
  <ol>{steps.map(([t,d],i)=><li key={t}><small>{num(i)}</small><h3>{t}</h3><p>{d}</p></li>)}</ol>{more("services","Какво влиза в ремонта")}</section>
}
export function BudgetCall(){
 return <section className="cf-budget"><div>{showsSums?<h2>Какъв бюджет <em>да предвидите?</em></h2>:<h2>Искате цена <em>за вашия ремонт?</em></h2>}<p>{showsSums?"Четири кратки стъпки, без телефон и имейл. Точната цена идва след оглед.":"Опишете жилището в четири кратки стъпки и изпратете запитване. Цената получавате от нас след разговор и оглед."}</p></div>{more("budget",showsSums?"Изчислете бюджета":"Опишете ремонта","button")}</section>
}
export function MetraShort(){
 return <section className="cf-metra"><div><h2>Ремонтът ви <em>на едно място.</em></h2><p>В Metra се събират графикът, снимките и решенията по жилището. Снимките на скритите трасета остават при вас и след предаването.</p>{more("metra","Разгледайте примерен ремонт")}</div>
  <div><figure><img src="/studio/home.webp" width="1647" height="1134" loading="lazy" decoding="async" alt="Начален екран на Metra с напредък, срокове и помещения"/></figure><small>Екран с примерни данни</small></div></section>
}
