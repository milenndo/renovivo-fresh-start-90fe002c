import {renderToStaticMarkup} from "react-dom/server"
import type {ReactNode} from "react"
import {portfolioProjects as existing} from "../src/data/portfolioProjects"
import {renovationPosts2026} from "../src/data/blog-posts-2026"
import {getPlanningRenovationPost,getMicrocementPost} from "../src/data/blog-posts-local"
import BlogContent from "../src/components/BlogContent"
import {chapters,steps,questions} from "./content"
import {researchArticles,ownArticles,type Post} from "./journal"
import {services} from "./service-data"
import {ServicePage} from "./service-page"
import {Drawing} from "./service-drawings"

import {Seo,Trail} from "./seo"
import {Scope} from "./scope"
import {Studio,Visit,Portal} from "./studio"
import {homes} from "./homes.js"
import {Concepts,Residence} from "./collection"
import {Calculator} from "./calculator-page"
import {Ask,Hero,Homes,MetraShort,Quality,Services,Stages,Standards,Steps,WallLight,Work} from "./home"
import {Book} from "./book"
import {How,Threeroom} from "./how-page"
import {arrow,link,mail,more,num,phone,photo,showsSums,tag} from "./ui"
import {ClientScenarios} from "./client-scenario-cards"
import {Coatings,CoatingExtra,isCoating} from "./coatings"
import {Edna} from "./edna-page"
const projects=existing
// „Нашата работа“ becomes „Реални обекти“ with the first published object.
const nav=[["services","Услуги"],["kak-rabotim","Как работим"],["portfolio","Нашата работа"],["about","За нас"]]
const secondary=[["budget","Опишете ремонта"],["services/interior-design","Интериорен проект"],["portfolio#koncepcii","Концептуални проекти"],["services/specialized-coatings","Декоративни покрития"],["3d-scanning","Измерване на жилища"],["model","3D модели"],["metra","Проследяване в Metra"],["investitori","За инвеститори"],["blog","Журнал"]]
const articles:Post[]=[...researchArticles,...ownArticles,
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
 return <>{path!=="contact"&&<section className="closing"><div><h2>Запитване <em>за ремонт.</em></h2><p>Напишете площта, състоянието и какво искате да промените. Това стига за първия разговор.</p></div>{more("konsultacia#forma","Изпратете запитване","button")}</section>}
 <footer><div>{logo}<p>Цялостни ремонти и довършителни работи в София</p></div>
 <div>{mail}<a href="/contact">Контакти</a><span>Понеделник – петък<br/>08:00 – 18:00</span></div>
 <div>{nav.map(([u,t])=><a key={u} href={link(u)}>{t}</a>)}</div>
 <div className="cf-secondary">{secondary.map(([u,t])=><a key={u} href={link(u)}>{t}</a>)}</div>
 <aside>© Renovivo <a href={link("privacy")}>Поверителност</a><a href="#top">Нагоре ↑</a></aside></footer></>
}
function Process({full=false}={}){
 return <section className="split process" id="process">
 {photo(steps[0][3],frameAlt[steps[0][3]],"portrait")}
 <div className="process-copy"><div>{tag("Как работим")}<h2>Етапи <em>на работа.</em></h2></div><div>
 {steps.map(([title,text,result,src],i)=><details key={title} open={i===0} data-step-frame={src} data-frame-alt={src?frameAlt[src]:undefined}><summary><small>{num(i)}</small>{title}</summary><p>{text}</p><p><strong>{result}</strong></p></details>)}
 {!full&&more("services","Какво включва ремонтът")}</div></div></section>
}
function FAQ(){
 return <section className="split faq"><h2>Чести <em>въпроси</em></h2><div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
}
// The description belongs to the actual frame, even when used on several pages.
const frameAlt:Record<string,string>={
 "/homes/d-dnevna-s.webp":"Маса между кухнята и дивана в отворена дневна",
 "/homes/t-otgore-s.webp":"План на тристаен апартамент с мебели, изглед отгоре",
 "/edition/M2.webp":"Готов плот с мивка и смесител от стената",
 "/edition/oak.webp":"Сравняване на дървесна мостра с лицето на шкафа",
 "/edition/M4.webp":"Вътрешно стълбище със светли стъпала и стенна ръкохватка",
 "/edition/M1.webp":"Баня без фуги, със стъкло пред душа",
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
 {guides.length>0&&<><h2 style={{marginTop:"1.5em"}}>Още <em>статии.</em></h2><div className="stories">{guides.map(entry)}</div></>}
 </section>
}
function Wall(){
 const info=[
  ["Стената","Първо снимаме стената, преди да работим по нея."],
  ["Профили","Виждате къде са металните профили и усилванията. По тях се окачват шкафове и телевизор."],
  ["Кабели","Снимаме кабелите с ролетка до ъгъла и пода, преди да ги закрием."],
  ["Плоскости","Отбелязваме къде са фугите и отворите за лампи."],
  ["Готова стена","Записваме боята, цвета и материалите, за да може стената да се поправи след време."]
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
 <div className="story"><h2>Какво има <em>зад стената.</em></h2>
 <p>Преместете плъзгача или изберете слой. Ще видите какво снимаме, преди да затворим стената.</p>
 <div className="pick">{info.map(([t],i)=><button key={t} aria-pressed={i===2} data-layer={i}>{t}</button>)}</div>
 <div aria-live="polite">{info.map(([t,d],i)=><p key={t} hidden={i!==2}>{d}</p>)}</div>
 <small>Принципен модел</small>
 </div></section>
}
function Home(){
 return <><Hero/><Book/><Steps/><Stages/><Ask text="Искате да видите какво включва вашият ремонт?" url="budget" label="Опишете ремонта"/><Homes/><Standards/><details id="signature-wall"><summary style={{margin:"0 var(--edge)"}}>Signature · Кога една стена се изправя допълнително</summary><WallLight/></details><Services/><FAQ/></>
}
function Lounge(){
 const scenes=[
  ["54 м²   /   Концептуален проект","Дневна","с камина.","Един проект, показан от плана до готовата стая. Завъртете модела и отворете плановете.","","Разгледайте в 3D","sofia"],
  ["01  /  Мебели","Диван, маса","и проход.","Диванът е вляво, а масата за шестима е до прозорците. Погледът към камината е свободен.","portfolio#koncepcii","Други проекти","sofia"],
  ["02  /  Измерване","Първо","размерите.","Измерваме стаята и проверяваме стените и пода. По тези размери се чертае всичко останало.","3d-scanning","Как измерваме","M4"],
  ["03  /  Инсталации","Кабелите","в тавана.","Мястото на ключовете, контактите и лампите се определя по мебелите. Снимаме кабелите, преди да затворим стените.","metra","Вижте примерен отчет","sofia"],
  ["04  /  Материали","Стени","и под.","Изравняваме стените и полагаме пода. Преходът между два материала се решава преди замазката.","services/specialized-coatings","Декоративни покрития","M3"],
  ["05  /  Осветление","Лампи","по местата.","Висящата лампа е над средата на масата. Луните светят към библиотеката и картината. Вечер остава само скритата светлина в тавана.","services/smart-installations","Осветление и ток","sofia"],
  ["06  /  Документи","Снимки","на скритото.","След ремонта пазите снимките на кабелите и тръбите. По тях се вижда къде може да се пробива.","metra","Отворете примера","M2"],
  ["Renovivo   /   София","Имате","подобна стая?","Изпратете размери или план и опишете какво искате да промените.","konsultacia?goal=design#forma","Опишете стаята","sofia"]
 ]
 return <><div id="tour" aria-label="Проект на дневна от 54 м²">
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
 <div className="guide"><span>Концептуален проект</span><button className="reset" type="button" aria-label="Върнете началния ъгъл на камерата">↔ Плъзнете за завъртане</button></div>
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
  <p aria-live="polite"/><small>Идейна схема. Не служи за монтаж.</small></article>
 </dialog></div>
 <section className="intro" id="intro"><h2>Как е решена <em>стаята.</em></h2><p>Дневната събира три неща: място за сядане, маса и камина. Диванът стои с лице към камината, а масата е до прозорците, където има най-много светлина. Между тях остава свободен проход.</p><p>Осветлението е на отделни ключове: над масата, към библиотеката и скрито в тавана. Така вечер не е нужно да свети всичко. Вижте какво включва <a href="/services/interior-design">интериорният проект</a>.</p></section>
 <Visit/></>
}
function Head({k,title,text}:{k:string,title:string,text:string}){
 return <section className="head">{tag(k)}<h1>{title}</h1><p>{text}</p></section>
}
const groups:[string,string[]][]=[["Цялостен ремонт",["apartment-renovation","finishing-works","house-renovation","bathroom","interior-design"]],["Част от ремонта",["drywall-construction","smart-installations","windows-doors","doors-installation","custom-furniture"]],["Декоративни покрития",["microcement","terrazzo","stone-carpet","flake-floor","decorative-plaster"]]]
function Directory(){
 return <section className="wrap cp" id="works">{groups.map(([title,ids])=><div key={title}><h2>{title}</h2><div className="cp-grid">{ids.map(id=>{const c=chapters.find(x=>x[0]===id)!,p=services[id].pictures[0];return <a href={link("services/"+id)} key={id}><figure><img loading="lazy" decoding="async" src={p.src} alt=""/><figcaption>{p.note?"Концептуален проект":"Илюстрация"}</figcaption></figure><h3>{c[3]}</h3><p>{c[4]}</p></a>})}</div></div>)}</section>
}
function Contact(){
 return <section className="split contact"><div><h1>Контакти <em>и оглед.</em></h1>
 <p>Опишете жилището и какво искате да промените. Ще ви отговорим с въпроси и предложение за оглед.</p>
 {phone}{mail}<p>Понеделник – петък<br/>08:00 – 18:00</p></div>
 <form id="request" method="post"><label>Име<input name="person" autoComplete="name" minLength={2} required maxLength={70}/></label>
 <label>Телефон или имейл<input name="reply" required maxLength={100}/></label>
 <label>Квартал или населено място<input name="place" minLength={3} required maxLength={80}/></label>
 <label>Какво планирате?<textarea name="plan" rows={4} maxLength={550} placeholder="Например: тристаен, 80 м², искаме нова баня и подове." required/></label>
 <p>Използваме данните, за да отговорим на запитването ви. <a href="/privacy">Поверителност</a></p>
 <div id="captcha"/><p role="status" id="status" aria-live="polite"/>
 <button className="button" type="submit" id="send" disabled>Изпратете запитване {arrow}</button>
 <button className="more" type="button" id="email">Подгответе имейл {arrow}</button>
 <noscript>За оглед пишете на {mail} или се обадете на {phone}.</noscript>
 <div id="draft" hidden><label>Чернова до office@renovivo.bg<textarea readOnly rows={7}/></label><div className="bar"><a className="more">Отворете пощата {arrow}</a><button type="button" id="copy">Копирайте текста</button></div><p role="status"/></div></form></section>
}
function Project({p}:{p:typeof projects[number]}){
 return <><Head k="Концептуален проект" title={p.title.bg} text={p.intro.bg+" Проектът показва идея и не е изпълнен обект."}/>
 <section className="wrap rooms">{p.rooms.map((r,i)=><div key={r.id}><button className="expand" aria-label={"Разгледайте на цял екран · "+r.label.bg}><img src={r.image} alt={r.alt.bg} loading="lazy"/><span>Концептуален проект</span>{arrow}</button><div><h2>{r.label.bg}</h2><p>{i?r.intro.bg:p.story.bg}</p>{i>0&&<p>{r.approach.bg}</p>}</div></div>)}
 <dialog closedby="any" aria-label="Галерия"><button id="close" aria-label="Затваряне">×</button><img src={p.rooms[0].image} alt=""/><div className="bar"><button id="prev" aria-label="Предишен кадър">{arrow}</button><span aria-live="polite"/><button id="next" aria-label="Следващ кадър">{arrow}</button></div></dialog><h3>Материали и цветове</h3><p>{p.materials.map(m=>m.bg).join(" · ")}</p><p>{more("konsultacia?goal=design#forma","Искам проект за моето жилище")} {more("portfolio#koncepcii","Всички концептуални проекти")}</p></section></>
}
function feature(k:string,title:string,src:string,a:string,b:string,url:string,cta:string){
 if(!src)return <section className="split feature feature-copy"><div>{tag(k)}<h2>{title}</h2></div><div><p>{a}</p><p>{b}</p>{more(url,cta)}</div></section>
 return <section className="split feature">{photo(src,frameAlt[src]||title,"portrait")}<div>{tag(k)}<h2>{title}</h2><p>{a}</p><p>{b}</p>{more(url,cta)}</div></section>
}
export function renderEdition(cms:Post[]=[]){
 const posts=[...researchArticles,...cms.filter(item=>!articles.some(a=>a.slug===item.slug)),...articles.filter(a=>!researchArticles.some(r=>r.slug===a.slug))]
 const pages=new Map<string,string>()
 const add=(slug:string,title:string,desc:string,content:ReactNode)=>{
  const post=posts.find(p=>slug==="blog/"+p.slug)
  const selected=homes.find(h=>slug==="portfolio/apartment-"+h.area)
  const serviceImage=services[slug.replace("services/","")]?.pictures[0].src
  const image=(post&&!post.image_url)||["budget","metra","3d-scanning"].includes(slug)?"/brand/renovivo-b1-horizontal-dark-on-light.png":slug==="mezonet"?"/edna/obratno.webp":selected?"/gallery/"+selected.id+"-0.webp":post?.image_url||serviceImage||projects.find(p=>slug==="portfolio/"+p.id)?.rooms.find(r=>r.id==="living")?.image
  const body=<html lang="bg"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
   <Seo slug={slug} title={post?.meta_title?.replace(/ *\| *Renovivo$/i,"")||title} description={post?.meta_description||desc} photo={image} created_at={post?.created_at} updated_at={post?.updated_at}/>
   {slug==="contact"&&<script type="module" src="/edition/inquiry.js"/>}

   <script defer src="/edition/count.js"/><link rel="icon" href="/brand/renovivo-icon-dark.svg"/><link rel="preload" href="/edition/normal-cyrillic.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
   <link rel="stylesheet" href="/edition/site.css"/><script defer src="/edition/site.js"/><link rel="stylesheet" href="/edition/collection.css"/>
   <link rel="stylesheet" href="/edition/construction.css"/>{(["","kak-rabotim","3d-scanning","portfolio","portfolio/tristaen-75"].includes(slug)||slug.startsWith("services"))&&<link rel="stylesheet" href="/edition/home.css"/>}{(slug.startsWith("services")||["portfolio","3d-scanning"].includes(slug))&&<link rel="stylesheet" href="/edition/service.css"/>}{slug===""&&<><link rel="stylesheet" href="/edition/book.css"/><script type="module" src="/edition/book.js"/><script type="module" src="/edition/stages.js"/><script type="module" src="/edition/light.js"/></>}{slug==="budget"&&<><link rel="stylesheet" href="/edition/calculator.css"/><script type="module" src="/edition/calculator.js"/></>}
   {["portfolio","mezonet"].includes(slug)&&<link rel="stylesheet" href="/edition/edna.css"/>}{slug==="mezonet"&&<script type="module" src="/edition/edna.js"/>}
   {(slug==="model")&&<><link rel="stylesheet" href="/edition/explore.css"/><script type="module" src="/edition/explore.js"/></>}
   {slug==="metra"&&<><link rel="stylesheet" href="/edition/portal.css"/><script type="module" src="/edition/portal.js"/></>}
   {slug==="dnevna"&&<><link rel="stylesheet" href="/edition/tour.css"/><script type="module" src="/edition/tour.js"/></>}</head>
   <body id="top" className={slug!=="dnevna"?"inner":"home"}><Header path={slug}/><main id="main">{slug&&slug!=="dnevna"&&slug!=="model"&&<Trail slug={slug} title={title}/>}{content}</main><Footer path={slug}/></body></html>
  pages.set(slug,"<!doctype html>"+renderToStaticMarkup(body))
 }
 const page=(slug:string,k:string,t:string,d:string,body:ReactNode)=>add(slug,t,d,<><Head k={k} title={t} text={d}/>{body}</>)
 add("","Цялостни ремонти в София – апартаменти и къщи","Цялостни ремонти и довършителни работи в София. Първо план и проект, после ремонт. Вижте примерни жилища, етапите и всички услуги.",<Home/>)
 page("services","Услуги","Ремонти и довършителни работи в София","Петнадесет услуги за апартаменти и къщи. Отворете всяка, за да видите какво включва, как протича и какво получавате накрая.",<><Directory/><Standards/><Process full/><ClientScenarios/><Scope/><Quality/><FAQ/></>)
 page("budget","Планиране",showsSums?"Бюджет за цялостен ремонт в София":"Какво включва вашият ремонт",showsSums?"Отговорете на четири кратки въпроса и вижте какъв бюджет да предвидите за ремонта. Без регистрация, телефон и имейл.":"Отговорете на четири кратки въпроса и вижте кои работи влизат в ремонта. Цената получавате, след като ни изпратите запитване.",<><Calculator/><section className="prose scope"><h2>От какво зависи цената</h2><p>Две жилища с еднаква площ могат да имат много различна цена. Променят я броят на баните, състоянието на тръбите и кабелите, колко криви са стените и какви материали изберете.</p><p>Мебелите по поръчка и електроуредите се смятат отделно. Вижте <a href="/blog/osnoven-remont-apartament-sofia-ceni-2026">от какво зависи цената на основния ремонт</a>.</p></section>
 <section className="prose" data-topic="bill-of-quantities"><h2>Как се чете сметката за ремонт?</h2>
 <p>Нарича се количествено-стойностна сметка, или КСС. Всеки ред е една работа с количество, мярка, единична цена и сума. Ето какво да попитате при нов паркет.</p>
 <table style={{width:"100%"}}><thead><tr><th scope="col">Ред в сметката</th><th scope="col">Какво да попитате</th></tr></thead>
 <tbody><tr><th scope="row">Изравняване на пода · м²</th><td>Колко дебел слой е предвиден?</td></tr>
 <tr><th scope="row">Лепене на паркет · м²</th><td>Влиза ли лепилото? Кой купува паркета?</td></tr>
 <tr><th scope="row">Монтаж на первази · л. м</th><td>Извадени ли са вратите от дължината?</td></tr></tbody></table>
 {more("blog/sravnenie-na-oferti","Как да сравните две оферти")}</section><FAQ/></>)
 page("portfolio","Нашата работа","Концептуални проекти и довършителни работи","Шестнадесет жилища, проектирани и показани в 3D: разпределение, материали и осветление. Отворете всяко и влезте в стаите.",<><Concepts all/><Visit/><Work full/></>)
 page("kak-rabotim","Как работим","Планиране, проектиране, изпълнение, предаване","Прецизно планиране и проектиране, след това изпълнение и предаване. Какво правим и какво получавате на всеки етап, с пример за двустаен апартамент.",<How/>)
 add("portfolio/tristaen-75","Тристаен апартамент, 75 м²: концептуален проект","Концептуален проект за тристаен апартамент: отворена кухня, гардеробна зад леглото, детска с легло в ниша и три варианта за кухнята.",<Threeroom/>)
 add("mezonet","Мезонет на две нива: концептуален проект","Концептуален проект за мезонет с дневна, висока шест метра. Разгледайте всяка стая на дневна и вечерна светлина и завъртете 3D модела.",<Edna/>)
 add("dnevna","Дневна с камина, 54 м²: концептуален проект","Концептуален проект на дневна с камина и маса за шестима. Завъртете 3D модела и отворете плановете на мебелите, тока и осветлението.",<Lounge/>)
 add("model","3D модели на апартаменти и къщи","Осем концептуални проекта в 3D. Изберете жилище, влезте в стаите и сменете дневната светлина с вечерна.",<><h1 className="rv-hidden">Осем жилища в 3D</h1><div id="explore" data-home="01"/><section className="prose scope"><h2>Как да разгледате модела</h2><p>Изберете жилище от списъка. Плъзнете, за да го завъртите, и изберете стая, за да влезете в нея. С бутоните „Ден“ и „Вечер“ виждате разликата в осветлението, а в „План“ виждате разпределението отгоре.</p><h3>За какво ви помага такъв модел</h3><p>На плосък план е трудно да се прецени дали коридорът е тесен и какво се вижда от дивана. В модела го виждате веднага и можете да поискате промяна, преди да има построена стена.</p><p>Всички жилища са <a href="/portfolio#koncepcii">концептуални проекти</a>. Вижте и <a href="/razhodka">разходката в апартамент с две спални</a> и <a href="/dnevna">проекта на дневна от 54 м²</a>.</p></section></>)
 homes.forEach((h,i)=>add("portfolio/apartment-"+h.area,h.title+" · "+h.area+" м²",h.intro,<Residence index={i}/>))
 projects.forEach(p=>add("portfolio/"+p.id,p.title.bg,p.intro.bg,<Project p={p}/>))
 page("about","За Renovivo","Един изпълнител за целия ремонт","Правим цялостни ремонти и довършителни работи в София и околността. Планираме, проектираме и изпълняваме с един отговорен екип.",<>
 {feature("На обекта","Един човек отговаря за всичко","/edition/M2.webp","Ръководителят на обекта подрежда майсторите, поръчва материалите и ви казва какво предстои. Не е нужно да предавате съобщения между електротехника и плочкаджията.","Когато трябва да изберете нещо, ви пишем възможностите и до кога чакаме отговор.","kak-rabotim","Как работим")}<Work full/><Standards/><MetraShort/></>)
 page("metra","Проследяване","Следете ремонта в Metra","Metra е приложението, в което виждате графика, снимките и промените по вашия ремонт. След предаването снимките на тръбите и кабелите остават при вас.",<><div id="clientDemo"/><Portal full/><Wall/>
 <section className="wrap cf-standards" data-topic="hidden-pipes"><h2>Къде минават <em>тръбите?</em></h2>
 <p>Ако след години окачвате шкаф в банята, отваряте снимките на стената отпреди плочките.</p>
 <div><div><h3>Снимка на цялата стена</h3><p>По вратата или прозореца разпознавате коя стена гледате.</p></div>
 <div><h3>Снимка отблизо</h3><p>Ролетката в кадъра показва колко е далеч тръбата от ъгъла и от пода.</p></div>
 <div><h3>Преди пробиване</h3><p>Покажете снимките на майстора. Той проверява и с детектор, преди да пробие.</p></div></div>
 <p>{more("blog/dosie-na-remonta","Какво да снимате преди затваряне")}</p></section></>)
 page("3d-scanning","Преди ремонта","Измерване на жилище преди ремонт в София","Измерваме стените, височините, вратите, прозорците и изводите. Получавате точен план, по който се проектират стаите и мебелите.",<><div className="sv">
  <section className="sv-section"><Drawing id="survey"/></section>
  <section className="sv-row"><h2>Какво <em>измерваме.</em></h2><div className="sv-two"><div><h3>Във всяка стая</h3><ul><li>Дължината на стените и диагоналите</li><li>Височината на няколко места</li><li>Вратите, прозорците и первазите</li><li>Колони, греди, ниши и скосове</li></ul></div><div><h3>Инсталации</h3><ul><li>Изводите за вода и канал</li><li>Шахтите и щранговете</li><li>Таблото, контактите и радиаторите</li><li>Разликите в нивото на пода</li></ul></div></div></section>
  <section className="sv-row"><h2>Как <em>протича.</em></h2><ol className="sv-steps"><li><h3>Подготовка</h3><p>Изпращате план или снимки, ако имате. Уговаряме достъп до всички помещения.</p></li><li><h3>На място</h3><p>Измерваме с лазер. При скосове, криви стени и много чупки може да се ползва 3D скенер.</p></li><li><h3>Чертеж</h3><p>Начертаваме плана и отбелязваме какво не се вижда и трябва да се провери при къртенето.</p></li><li><h3>Второ измерване</h3><p>За кухнята, гардеробите и стъклата мерим отново след мазилката и пода, защото размерите се променят.</p></li></ol></section>
  <section className="sv-result"><div><h2>Какво <em>получавате.</em></h2><ul><li>План с размери на всяка стая</li><li>Височини, врати, прозорци и изводи</li><li>Списък на местата за допълнителна проверка</li><li>3D модел, ако е уговорен</li></ul></div><div><h3>Кога ви трябва 3D скенер</h3><ul><li>Мансарда или къща с много скосове</li><li>Стара сграда с криви стени</li><li>Стълба или извити форми</li></ul><p>За обикновен апартамент лазерната ролетка е достатъчна. Сканирането се договаря отделно.</p></div></section></div>
  <Ask text="Имате план или скица на жилището?" url="konsultacia?goal=design#forma" label="Изпратете размерите"/></>)
 page("services/specialized-coatings","Услуги","Декоративни покрития за стени и подове","Микроцимент, терацо, каменен килим, смолен под с люспи и декоративна мазилка. Сравнете къде са подходящи, колко са дебели и как се поддържат.",<Coatings/>)
 page("razhodka","Виртуална разходка","Разходка в апартамент с две спални","Влезте в 3D модела, вървете между стаите и вижте как изглеждат проходите и мебелите.",<><Visit full/><section className="prose scope"><h2>Какво да гледате</h2><p>Застанете на входа и вижте какво се открива първо. Минете до кухнята, после до спалнята. Обърнете внимание дали вратите се засичат и дали има място около леглото.</p><p>Същият модел помага и на обекта: по него се проверява дали мебелите ще минат и къде да са ключовете.</p><h2>Още модели</h2><p>Разгледайте <a href="/model">осем жилища в 3D</a> или <a href="/dnevna">проекта на дневна от 54 м²</a>.</p></section></>)
 // What a client should settle before asking for a price: three different starting points.
 const projectGuide=(id:string)=>{
  const old=id==="apartment-renovation",fresh=id==="finishing-works"
  if(old)return <section className="sv-row"><h2>Какво остава и какво се подменя<em>?</em></h2><div><p>Това е първият въпрос на огледа. Здравият паркет може да се запази, а тръбата под мивката да трябва да се смени. Отбелязваме всяко нещо поотделно, за да не плащате излишно къртене.</p><p>Част от състоянието се вижда едва след къртенето. Тези работи са отделно в офертата, с цена за единица. Така знаете предварително какво може да се промени.</p><p>Ново жилище без настилки и баня? Вижте <a href="/services/finishing-works">довършителните работи</a>. За старо жилище можете направо да <a href="/konsultacia?type=old&goal=turnkey#forma">опишете състоянието му</a>.</p></div></section>
  if(fresh)return <section className="sv-row"><h2>От шпакловка и замазка до готово жилище</h2><div><p>Вземете описанието от договора със строителя и го сравнете с истината на място. Най-често се разминават изводите за кухнята, нивото на пода до терасата и ъглите в банята.</p><p>Поправките по готовите инсталации са отделно от новите работи. Кухнята, уредите и мебелите влизат само ако сме ги уговорили.</p><p>Старо жилище? Вижте <a href="/services/apartment-renovation">основния ремонт на апартамент</a>. За ново можете направо да <a href="/konsultacia?type=new&goal=turnkey#forma">опишете какво е готово</a>.</p></div></section>
  if(["microcement","terrazzo","stone-carpet"].includes(id))return <section className="sv-row"><h2>Ако правите <em>цялостен ремонт.</em></h2><div><p>Кажете за покритието още в началото. От него зависи колко висока да е замазката и къде да е преходът към съседния под. При <a href="/services/apartment-renovation">стар апартамент</a> това се решава след къртенето, а при <a href="/services/finishing-works">ново жилище</a> по нивото на готовата замазка.</p></div></section>
  return null
 }
 chapters.forEach(([id,t,d],i)=>page("services/"+id,"Услуга",t,d,<><ServicePage id={id}>{isCoating(id)&&<CoatingExtra id={id}/>}{projectGuide(id)}{id==="interior-design"&&<section className="sv-row" id="plan-za-apartament"><h2>Само <em>разпределение.</em></h2><div>
  <p>Ако още не сте готови за цял проект, започнете с идеен план. Първият разговор е безплатен. Обхватът, цената и срокът се потвърждават писмено, преди да го възложите.</p>
  <ul><li>Едно разпределение с основните мебели във всички стаи</li><li>Проходи, посоки на вратите и места за съхранение</li><li>До пет основни мебели с размери и връзки към магазини</li><li>Една обща корекция</li><li>Всичко в един PDF</li></ul>
  <p>Измерването на място, 3D изображенията и работните чертежи се възлагат отделно.</p>
  <a className="more" href="/konsultacia?goal=design&amp;brief=apartment#forma">Обсъдете апартамента безплатно →</a></div></section>}</ServicePage>{id==="interior-design"&&<><Studio/><Concepts/><Visit/><Portal/></>}
  <section className="wrap next">{more("services/"+chapters[(i+1)%chapters.length][0],"Следваща услуга · "+chapters[(i+1)%chapters.length][3])}</section></>))
 page("investitori","Инвестиционни имоти","Ремонт на жилище за продажба или наем","Как да планирате ремонта, когато няма да живеете в жилището: какво да изберете, къде да не преразходвате и какво да проверите преди покупка.",<section className="wrap"><div className="prose"><h2>Ремонт преди продажба</h2><p>Купувачът гледа първо светлината, разпределението, банята и кухнята. Там има смисъл да се вложи повече. Много личните решения, като тъмни стени или вградени мебели за конкретно хоби, стесняват кръга на купувачите.</p><p>Подгответе и документите: снимки на новите тръби и кабели, протоколи и гаранции. Те отговарят на въпросите на купувача.</p><h2>Ремонт за отдаване под наем</h2><p>Тук най-важна е лесната поддръжка. Изберете под, който се чисти бързо, боя с код, която може да се поднови, и кухня с обикновени размери на уредите. Оставете достъп до крановете и сифоните.</p><h2>Преди да купите</h2><ul><li>Поискайте план и документи за жилището.</li><li>Проверете таблото, тръбите, влагата и подовете.</li><li>Попитайте за предстоящ ремонт на входа, покрива и асансьора.</li><li>Ако искате да махнете стена, първо питайте конструктор.</li><li>Данъците и ДДС проверете със счетоводител преди авансовото плащане.</li></ul><h2>Какво правим ние</h2><p>Оглеждаме жилището, описваме нужните работи и подготвяме оферта. После планираме, проектираме и изпълняваме ремонта. Не обещаваме продажна цена, наем или доходност.</p>{more("konsultacia?scenario=investment#forma","Опишете имота","button")}
  <h2 id="proverka-na-proekta">Имате готов проект или свой изпълнител?</h2>
  <p>Преди да одобрите оферта или да приемете етап от ремонта, сверете чертежите, количествената сметка и офертата. Отбележете датата на всеки документ и проверете дали описват едно и също изпълнение.</p>
  <p>Например планът за банята показва облицовка до тавана, а офертата посочва квадратура без височина. Отбележете помещението и реда в офертата и поискайте сметка по актуалния чертеж.</p>
  <p>За първия разговор подгответе актуалния план, офертата, ако имате такава, и един въпрос за проверка.</p>
  {more("konsultacia?goal=control#forma","Обсъдете инвеститорски контрол")}</div></section>);
  page("blog","Журнал","Съвети за ремонт на апартамент и къща","Кратки статии с конкретни отговори: какво да проверите, какво да попитате и как да изберете материали.",<Journal posts={posts}/>)
 posts.forEach((post)=>page("blog/"+post.slug,"Журнал / "+post.category,post.title,post.excerpt,<article>{articleFrame(post)}<div className="prose"><BlogContent content={post.content}/>{post.sources?.length?<section aria-label="Източници"><h2>Източници</h2><ul>{post.sources.map(([label,url])=><li key={url}><a href={url}>{label}</a></li>)}</ul></section>:null}<p>Предстои ви ремонт в София? Разгледайте <a href="/services">услугите</a> или вижте <a href="/budget">какво включва вашият ремонт</a>.</p>{more("blog","Обратно към журнала")}</div></article>))
 add("contact","Контакти и заявка за оглед в София","Телефон, имейл и кратка форма за оглед и оферта за ремонт на апартамент или къща в София.",<Contact/>)
 page("privacy","Данни","Поверителност","Какви данни събираме от запитванията и посещенията на сайта и как можете да поискате да ги изтрием.",<section className="prose"><h2>Запитвания</h2><p>Renovivo използва името, телефона или имейла, населеното място и описанието на ремонта, за да се свърже с вас и да обсъди оглед и оферта. При изпращане през сайта Resend доставя заявката по имейл до Renovivo. Ако този канал е недостъпен, заявката може да се обработи и запише чрез Supabase.</p><p>При избор на „Подгответе имейл“ текстът остава в браузъра, докато не го копирате или отворите в приложението си за поща. Изпращането става от вашата поща.</p><h2>Броене на посещенията</h2><p>Броим посещенията с Vercel Web Analytics, за да знаем кои страници се четат. Инструментът не ползва бисквитки и не събира име, телефон или имейл. Записват се страницата, откъде идва посещението, държавата, видът устройство и браузърът. Това, което пишете във формите и в адреса след въпросителния знак, не се изпраща.</p><h2>Технически услуги</h2><p>Сайтът се обслужва от Vercel. За защита на формата от автоматични заявки използваме hCaptcha, която може да обработва IP адрес и данни за браузъра. Вижте <a href="https://www.hcaptcha.com/privacy">политиката на hCaptcha</a> и <a href="https://www.hcaptcha.com/terms">условията за ползване</a>.</p><p>За въпроси, достъп, поправка или изтриване на изпратена информация пишете на {mail}.</p></section>)
 return pages
}
