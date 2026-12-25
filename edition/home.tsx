import {arrow,link,more,num,photo} from "./ui"
import {steps} from "./content"
import {standards} from "./calculator-options.js"

/** The invitation that follows an explanation: what we just showed, asked about the visitor's own home. */
export function Ask({text,url="konsultacia#forma",label}:{text:string,url?:string,label:string}){
 return <div className="hm-ask"><p>{text}</p>{more(url,label,"hm-go")}</div>
}
export function Hero(){
 return <section className="hm-hero"><div><h1>Цялостни ремонти и{"\u00a0"}<em>довършителни работи</em> в София</h1>
  <p>Прецизно планиране и проектиране, след това изпълнение и предаване.</p><a className="hm-down" href="#proekt">Вижте примерен проект{arrow}</a></div>
  <figure><img src="/homes/t-model.webp" srcSet="/homes/t-model-s.webp 900w, /homes/t-model.webp 1760w" sizes="(max-width:900px) 104vw, 62vw" width="1760" height="1090" alt="Триизмерен изглед на цяло жилище без таван: дневна с кухня, две спални, антре и баня" {...{fetchpriority:"high"}}/><figcaption>Примерен проект, компютърно изображение</figcaption></figure>
 </section>
}

const stages=[
 ["Изходно състояние","Проверяваме основата, пода и инсталациите."],
 ["Шпакловка","Стените се изравняват, след като инсталациите са изпълнени и проверени."],
 ["Подова настилка","Полага се след измерване на влагата в замазката."],
 ["Монтаж на кухня","Шкафовете се произвеждат по размери от готовите стени."],
 ["Завършен ремонт","Монтирани уреди, осветление и врати."],
 ["Обзавеждане","Мебелите и завесите са оразмерени в проекта."]
]
/** The same room in six stages. The slider wipes from one to the next, see stages.js. */
export function Stages(){
 return <section className="hm-stages" aria-labelledby="stages-title"><div className="hm-stages-text"><h2 id="stages-title">Етапи на ремонта <em>в едно помещение.</em></h2>
  <ol data-stages="">{stages.map(([t,d],i)=><li key={t} className={i?undefined:"on"}><button type="button" data-stage={i}>{t}</button><p>{d}</p></li>)}</ol></div>
  <div className="hm-room"><figure>{stages.map(([t],i)=><img key={t} src={`/homes/etap-${i+1}.webp`} width="766" height="338" loading="lazy" decoding="async" alt={i===0?"Едно помещение в шест етапа на ремонта: от изходно състояние до обзаведена дневна с кухня":""}/>)}<figcaption>Илюстрация</figcaption></figure>
  <label htmlFor="stage">Преместете, за да смените етапа</label><input id="stage" type="range" min="0" max="5" step="0.01" defaultValue="0" aria-valuetext={stages[0][0]}/></div>
 </section>
}

const examples=[
 {url:"portfolio/tristaen-75",img:"/homes/t-dnevna-s.webp",title:"Тристаен, 75 м²",text:"Отворена кухня, гардеробна към спалнята и детска с легло в ниша.",cta:"Вижте помещенията"},
 {url:"kak-rabotim",img:"/homes/d-kuhnya-s.webp",title:"Двустаен, 55 м²",text:"Два варианта на разпределение и кой препоръчваме.",cta:"Сравнете вариантите"},
 {url:"mezonet",img:"/edna/obratno-s.webp",title:"Мезонет на две нива",text:"Дневна с височина 6 м и библиотека на горното ниво.",cta:"Разгледайте двете нива"}
]
export function Homes(){
 return <section className="wrap hm-homes" aria-labelledby="homes-title"><h2 id="homes-title">Примерни проекти <em>на жилища.</em></h2><p>Всеки проект включва разпределение, материали и 3D визуализации.</p>
  <div>{examples.map(x=><a key={x.url} href={link(x.url)}><figure><img src={x.img} width="800" height="533" loading="lazy" decoding="async" alt=""/></figure><h3>{x.title}</h3><p>{x.text}</p><span>{x.cta}{arrow}</span></a>)}</div>
  <p className="hm-honest">Примерни проекти, компютърни изображения. <a href="/portfolio">Още жилища и нашата работа</a></p></section>
}

const services=[
 {title:"Ново жилище",result:"Жилище на шпакловка и замазка: бани, подове, врати и осветление.",image:"finishing-works",alt:"Майстор шпаклова стена в ново жилище",scope:["Ток и вода според вашето разпределение","Бани, стени, тавани и подове","Врати, осветление и финални монтажи"],url:"services/finishing-works",cta:"Как довършваме ново жилище"},
 {title:"Основен ремонт",result:"Подмяна на инсталации, бани, настилки и врати в старо жилище.",image:"apartment-renovation",alt:"Изравняване на под в старо жилище с открита тухлена стена",scope:["Демонтаж и извозване","Нови ток и вода","Изравняване, бани, подове и врати"],url:"services/apartment-renovation",cta:"Как протича основният ремонт"},
 {title:"Довършителни работи",result:"Отделен етап от ремонта: стени, тавани, мансарда или настилки.",image:"drywall-attic",alt:"Монтаж на гипсокартон по скосен таван с покривен прозорец",scope:["Гипсокартон, мансарди и окачени тавани","Шпакловка и боядисване","Паркет, плочки и декоративни покрития"],url:"services#works",cta:"Всички довършителни работи"}
]
// `first`: on /services the cards open the page, so their first image is the largest thing on screen.
export function Services({first=false}){
 return <section className="wrap cf-services" id="uslugi"><h2>Видове <em>ремонт.</em></h2>
  <div className="cf-cards">{services.map((s,i)=><article key={s.title}>{photo(`/images/services/${s.image}.webp`,s.alt,"cf-photo",first&&!i)}<h3>{s.title}</h3><p>{s.result}</p><ul>{s.scope.map(x=><li key={x}>{x}</li>)}</ul>{more(s.url,s.cta)}</article>)}</div>
  <p className="cf-addon">Нужен ви е и проект? Към ремонта добавяме <a href="/services/interior-design">интериорен проект</a> с планове и детайли за изпълнение. Работим и по готов проект на ваш дизайнер.</p>
 </section>
}

const practice=[
 ["Стени и тавани","Гипсокартон, обработка на фугите и шпакловка до боядисване.","services/drywall-construction","Как подготвяме стените"],
 ["Мансарди","Скосени тавани, изолация и облицовка около покривни прозорци.","3d-scanning","Как измерваме сложен покрив"],
 ["Настилки и преходи","Подготовка и нивелация на пода, за да са двата материала на едно ниво.","blog/parket-i-granitogres-prehod","Как решаваме прехода"]
]
export function Work({full=false}){
 return <section className={"cf-work"+(full?" cf-full":"")} id="experience"><div><h2>Довършителни <em>работи.</em></h2>
  <p>Практическият ни опит е в довършителните работи. Качеството на боята и настилките зависи от подготовката на основата.</p>
  <dl>{practice.map(([t,d,u,c])=><div key={t}><dt>{t}</dt><dd>{d} <a href={link(u)}>{c}</a></dd></div>)}</dl>
  <p className="cf-honest">Снимки от обекти ще публикуваме тук, когато собствениците им разрешат. Дотогава изображенията са илюстрации и концепции, не изпълнени обекти.</p></div>
 </section>
}

// Principles taken only from verified Interior Lab records; see docs/construction-first/EVIDENCE.csv.
const topics=[
 ["Равнинност","Договаряме колко милиметра отклонение допускаме и с какъв мастар мерим. Степента на шпакловане Q4 описва повърхността, не равнината.","blog/ravninnost-i-finish","Равна стена и гладка шпакловка"],
 ["Фуги","Ъглите и връзките със санитарията се движат, затова се уплътняват еластично. До мрамор се използва неутрален силикон."],
 ["Преходи","Преходът между паркета и плочките е под затворената врата. Височините на слоевете се смятат преди замазката.","blog/parket-i-granitogres-prehod","Преход между паркет и гранитогрес"],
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
/** „Преместете лампата“: why a smooth wall is not always a flat one. */
export function WallLight(){
 return <section className="cf-light" aria-labelledby="light-title"><div className="cf-light-text"><h2 id="light-title">Гладкост и равнинност <em>на стените.</em></h2>
  <p>Преместете лампата. Двете стени са еднакво гладки, но само едната е равна.</p></div>
  <div className="cf-walls"><figure><canvas data-wall="wavy" width="480" height="340" role="img" aria-label="Гладка стена с леки вълни. При светлина покрай стената вълните се виждат."/><figcaption>Гладка</figcaption></figure><figure><canvas data-wall="flat" width="480" height="340" role="img" aria-label="Гладка и равна стена. При светлина покрай стената остава еднородна."/><figcaption>Гладка и равна</figcaption></figure></div>
  <div className="cf-lamp"><label htmlFor="lamp">Лампа</label><span aria-hidden="true">срещу стената</span><input id="lamp" type="range" min="0" max="100" defaultValue="84" aria-valuetext="покрай стената"/><span aria-hidden="true">покрай стената</span></div>
  <p className="cf-light-note">Схематична симулация. На обекта равнината и финишът се договарят отделно и се проверяват на дневна и на изкуствена светлина.</p></section>
}
export function Quality(){
 return <section className="wrap cf-quality"><h2>Шест детайла, <em>които уточняваме в проекта.</em></h2>
  <div className="cf-topics">{topics.map(([t,d,u,c])=><div key={t}><h3>{t}</h3><p>{d}</p>{u&&<a href={link(u)}>{c}</a>}</div>)}</div>
  <details className="cf-sources"><summary>На какво стъпват тези правила</summary><ul>{sources.map(([t,u])=><li key={u}><a href={u} rel="noopener">{t}</a></li>)}</ul></details>
 </section>
}
export function Standards(){
 return <section className="wrap cf-standards"><h2>Три стандарта <em>на изпълнение.</em></h2><p>Стандартът описва прецизността и детайлите. Материалите избирате отделно.</p>
  <div>{Object.entries(standards).filter(([k])=>k!=="unknown").map(([k,[t,d]])=><div key={k}><h3>{t}</h3><p>{d}</p></div>)}</div></section>
}
export function Steps(){
 return <section className="cf-steps" id="process"><h2>Планиране, проектиране, <em>изпълнение, предаване.</em></h2>
  <ol>{steps.map(([t,d],i)=><li key={t}><small>{num(i)}</small><h3>{t}</h3><p>{d}</p></li>)}</ol>{more("kak-rabotim","Какво включва всеки етап")}</section>
}
export function MetraShort(){
 return <section className="cf-metra"><div><h2>График, снимки и решения <em>в Metra.</em></h2><p>В Metra се събират графикът, снимките и решенията по жилището. Снимките на скритите трасета остават при вас и след предаването.</p>{more("metra","Разгледайте примерен ремонт")}</div>
  <div><figure><img src="/studio/home.webp" width="1647" height="1134" loading="lazy" decoding="async" alt="Начален екран на Metra с напредък, срокове и помещения"/></figure><small>Екран с примерни данни</small></div></section>
}
