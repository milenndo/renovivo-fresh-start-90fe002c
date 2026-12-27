// One layout for all services: what it is → where → how → what the client receives → care → questions.
import type {ReactNode} from "react"
import {services,type Picture} from "./service-data"
import {Drawing} from "./service-drawings"
import {Details} from "./scope"
const List=({items}:{items:string[]})=><ul>{items.map(x=><li key={x}>{x}</li>)}</ul>
const Photo=({p,first=false}:{p:Picture,first?:boolean})=><figure><img src={p.src} alt={p.alt} loading={first?"eager":"lazy"} decoding="async" {...(first?{fetchpriority:"high"}:{})}/><figcaption>{p.note||"Илюстрация"}</figcaption></figure>
export function ServicePage({id,children}:{id:string,children?:ReactNode}){
 const s=services[id],[lead,...rest]=s.pictures
 const nav=[["kakvo-e","Какво представлява"],["kade","Къде е подходящо"],["vklyuchva","Какво включва"],["stapki","Как протича"],["rezultat","Какво получавате"],...(s.care?[["poddrazhka","Поддръжка"]]:[]),["vaprosi","Въпроси"]]
 return <div className="sv">
 <section className="sv-lead"><Photo p={lead} first/><nav aria-label="На тази страница">{nav.map(([h,t])=><a key={h} href={"#"+h}>{t}</a>)}</nav></section>
 <section className="sv-row" id="kakvo-e"><h2>Какво <em>представлява.</em></h2><div>{s.what.map(t=><p key={t}>{t}</p>)}<dl className="sv-facts">{s.facts.map(([t,d])=><div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></div></section>
 {rest.length>0&&<section className={"sv-pictures n"+rest.length} aria-label="Как изглежда">{rest.map(p=><div key={p.src}><Photo p={p}/><p>{p.alt}</p></div>)}</section>}
 <section className="sv-row" id="kade"><h2>Къде е <em>подходящо.</em></h2><div className="sv-two"><div><h3>Подходящо е, когато</h3><List items={s.good}/></div><div><h3>Кога да изберете друго</h3><List items={s.avoid}/></div></div></section>
 {s.drawing&&<section className="sv-section"><Drawing id={s.drawing}/></section>}
 {s.options&&<section className="sv-row"><h2>{s.options.title}<em>.</em></h2><dl className="sv-options">{s.options.items.map(([t,d])=><div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>}
 <section className="sv-row" id="vklyuchva"><h2>Какво <em>включва.</em></h2><div className="sv-two"><div><h3>Включено</h3><List items={s.included}/></div><div><h3>Договаря се отделно</h3><List items={s.separate}/></div></div></section>
 <section className="sv-row" id="stapki"><h2>Как протича <em>работата.</em></h2><ol className="sv-steps">{s.steps.map(([t,d])=><li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
 <section className="sv-result" id="rezultat"><div><h2>Какво <em>получавате.</em></h2><List items={s.result}/></div><div><h3>Какво проверяваме</h3><List items={s.checks}/></div></section>
 {s.care&&<section className="sv-row" id="poddrazhka"><h2>Поддръжка <em>след това.</em></h2><div><List items={s.care}/></div></section>}
 {children}
 <section className="sv-row"><h2>Какво да <em>подготвите.</em></h2><div><List items={s.prepare}/></div></section>
 <Details id={id}/>
 <section className="sv-row" id="vaprosi"><h2>Въпроси <em>и отговори.</em></h2><div className="sv-faq">{s.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
  {(s.links||s.sources)&&<p className="sv-links">{s.links?.map(([u,t])=><a key={u} href={u}>{t}</a>)}</p>}
  {s.sources&&<p className="sv-source">Технически данни: {s.sources.map(([t,u],i)=><span key={u}>{i>0&&"; "}<a href={u} rel="noopener">{t}</a></span>)}. Производителите са посочени като източник. Продуктът се избира за конкретното жилище.</p>}</div></section>
 </div>
}
