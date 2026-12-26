// „Интериорен проект“: one example home from today's plan to the finished rooms.
// The same plan stays on the sheet and changes with every page, see book.js.
// Without JavaScript all pages are listed one after another as plain text.
import type {CSSProperties} from "react"
import {arrow} from "./ui"
import {floor,shell,open,home} from "./book-plan"

const raw=(html:string)=>({dangerouslySetInnerHTML:{__html:html}})
type Item={k:string,t:string,d:string,tag?:string}
type Page={id:string,name:string,title:string,em:string,text:string,items?:Item[]}
const pages:Page[]=[
 {id:"today",name:"Заснемане",title:"Анализ на съществуващото",em:"разпределение.",text:"Измерваме жилището и отбелязваме функционалните проблеми.",items:[
  {k:"wall",t:"Обособена кухня",d:"Преградната стена я отделя от трапезарията и спира светлината от прозореца ѝ."},
  {k:"dark",t:"Антре без естествено осветление",d:"Коридорът е дълъг над 6 м."},
  {k:"wash",t:"Липсва място за пералня",d:"Не е предвидено в съществуващия план."},
  {k:"bath",t:"Баня 3 м²",d:"Размери 160 × 188 см."}]},
 {id:"new",name:"Разпределение",title:"Функционално зониране",em:"на дневната и кухнята.",text:"С корекция на преградната стена и на отворите се оформят по-функционални зони. Сравнете вариантите:",items:[
  {k:"open",t:"Отворена кухня",tag:"препоръчан",d:"Обща зона за готвене, хранене и почивка. Полуостров с две места за сядане."},
  {k:"glass",t:"Кухня със стъклена преграда",d:"Преградата пропуска дневна светлина и ограничава миризмите."},
  {k:"closed",t:"Затворена кухня",d:"Подходяща при често готвене. Напълно отделена от дневната."}]},
 {id:"day",name:"Движение",title:"Функционално разпределение",em:"според ежедневието ви.",text:"Проверяваме основните маршрути в жилището, преди да местим стени.",items:[
  {k:"morning",t:"Сутрин",d:"Спалня, гардеробна, баня, после кухня."},
  {k:"back",t:"Прибиране",d:"Шкафовете за обувки и връхни дрехи са до входната врата."},
  {k:"guests",t:"Гости",d:"От входа към трапезарията, дневната и терасата."}]},
 {id:"store",name:"Съхранение",title:"Места за съхранение",em:"във всяко помещение.",text:"Оразмеряваме шкафовете според количеството дрехи, обувки и уреди.",items:[
  {k:"shoes",t:"Обувки и връхни дрехи",d:"Шкаф с пейка до входната врата."},
  {k:"laundry",t:"Пране",d:"Пералня и сушилня една над друга в затворена ниша."},
  {k:"clothes",t:"Дрехи",d:"Гардеробна към спалнята и гардероб в детската."},
  {k:"food",t:"Продукти и уреди",d:"Шкафове с вграден хладилник, фурна и килер."},
  {k:"toys",t:"Играчки",d:"Чекмеджета под леглото."}]},
 {id:"power",name:"Инсталации",title:"Планиране на контакти и ключове",em:"според индивидуалните ви нужди.",text:"Определяме позициите по плана на мебелите, преди да започнат инсталациите.",items:[
  {k:"sockets",t:"Контакти и ключове",d:"Контакти (кръг) до леглото, над плота и под масата. Ключове (квадрат) до вратите и леглото."},
  {k:"water",t:"ВиК точки",d:"За кухнята, банята, тоалетната и пералнята."},
  {k:"lights",t:"Осветление",d:"Осветителни тела над масата, при дивана и до леглото."}]},
 {id:"home",name:"3D",title:"3D визуализации",em:"на помещенията.",text:"Изберете помещение от списъка или от плана.",items:[
  {k:"living",t:"Дневна",d:""},{k:"dining",t:"Трапезария",d:""},{k:"kitchen",t:"Кухня",d:""},{k:"hall",t:"Антре",d:""},{k:"master",t:"Спалня",d:""},{k:"kids",t:"Детска",d:""},{k:"bath",t:"Баня",d:""},{k:"terrace",t:"Тераса",d:""}]},
 {id:"yours",name:"Вашият проект",title:"Проект",em:"за вашето жилище.",text:"Изпратете план или снимки. Ако нямате план, правим заснемане на място."}
]
/** Metres of the drawing to units of the plan. */
const X=(m:number)=>Math.round((m+1.95)*100),Y=(m:number)=>Math.round((6.95-m)*100)
const box=(a:number,b:number,c:number,d:number)=><rect x={X(a)} y={Y(d)} width={X(c)-X(a)} height={Y(b)-Y(d)}/>
const way=(points:number[][])=>{
 const p=points.map(([x,y])=>[X(x),Y(y)])
 return p.reduce((d,[x,y],i)=>{
  if(!i)return `M${x} ${y}`
  const a=p[i-2]||p[i-1],b=p[i-1],c=p[i+1]||p[i],f=(q:number)=>Math.round(q)
  return d+`C${f(b[0]+(x-a[0])/6)} ${f(b[1]+(y-a[1])/6)} ${f(x-(c[0]-b[0])/6)} ${f(y-(c[1]-b[1])/6)} ${x} ${y}`
 },"")
}
const routes:[string,number[][][]][]=[
 ["morning",[[[10.22,5.35],[10.08,4.2],[10.08,2.9],[10.12,1.75],[10.4,1.32],[11.35,1.18]],[[10,1.5],[8.6,1.42],[6.6,1.34],[4.9,1.34],[3.95,1.75],[3.85,3],[4.5,3.7],[5.35,4.1]]]],
 ["back",[[[7.75,-.4],[7.72,.62],[6.95,.78],[6.45,.62]],[[7.95,.55],[8.6,1.12],[9.6,1.15],[10.35,1.05]]]],
 ["guests",[[[7.75,-.4],[7.5,.7],[6.9,1.02],[5.6,1.1],[4.4,1.12],[3.75,1.55],[3,2.12],[1.5,2.18],[.55,1.75],[.35,1],[-.6,1],[-1,1.55]],[[5.75,.98],[5.42,1.35],[5.45,2.25]]]]
]
const sockets=[[1.7,6.24],[2.25,6.24],[3.6,.16],[1.77,2.42],[5,6.24],[5.72,6.24],[6.3,5.05],[6.3,6.05],[6.3,4.4],[6.3,3.5],[4.68,4.5],[7.75,1.76],[9.2,.14],[10.2,.14],[10.55,.14],[7.4,6.24],[8.6,6.24],[6.75,5.3],[10.32,3.62],[12.42,3.75],[11.2,2.14],[11.98,1.74],[4.98,2.8],[-.38,2.4]]
const switches=[[8.34,.72],[4.26,1.98],[4.62,3.18],[4.84,1.74],[8.38,2.14],[10.52,2.3],[10.71,1.74],[10.32,3.98],[12.42,4.1],[.14,.34]]
const water=[[5.32,6.02],[5.7,5.62],[6.12,2.46],[4.7,2.46],[10.4,.45],[11.5,1.69],[12.2,1.3],[12.12,.43]]
// Lamp and the radius of its light in metres.
const lamps=[[1.9,4.4,2.3],[2.3,.98,1.6],[4.35,5.2,1.35],[5.6,5.3,1.2],[7.75,1.2,1.7],[5.4,.7,1.2],[9.7,1.1,1.1],[10.4,3.75,1.35],[12.3,3.75,1.15],[7,4.8,1.2],[8.6,5.8,1.3],[11.6,1.2,1.15],[5,2.45,.95],[-.9,1.6,1.7],[.38,5.68,1.1],[11.6,2.4,1]]
const zones:[string,number[][]][]=[
 ["wall",[[4.35,3.04,4.5,6.4],[4.5,3.04,6.45,6.4]]],["dark",[[4.5,0,8.48,1.88],[8.48,.88,10.84,1.88]]],["wash",[[8.6,0,10.84,.88]]],["bath",[[10.96,0,12.56,1.88]]]
]
const stores:[string,number[][]][]=[
 ["shoes",[[4.5,0,7.1,.38],[8.6,0,9.94,.88]]],["laundry",[[9.94,0,10.84,.88]]],["clothes",[[10.66,2,12.56,2.6],[6.6,2,7.22,3.3]]],["food",[[5.85,3.04,6.45,4.94]]],["toys",[[6.6,3.3,7.6,5.44]]]
]
const pins:Record<string,[string,number,number,string][]>={
 today:[["wall",5.48,4.7,"1"],["dark",7.6,1.15,"2"],["wash",9.72,.44,"3"],["bath",11.76,.94,"4"]],
 home:[["living",1.62,3.6,"Дневна"],["dining",2.23,.35,"Трапезария"],["kitchen",5.35,4.55,"Кухня"],["hall",6.6,1.1,"Антре"],["master",11.3,4.75,"Спалня"],["kids",8.5,4.2,"Детска"],["bath",11.75,.95,"Баня"],["terrace",-.93,1.35,"Тераса"]]
}
/** Room photographs: file, alternative text and one short line. */
export const rooms:Record<string,[string,string,string]>={
 living:["t-dnevna","Дневна с каменна стена, осветена библиотека и извит диван","Каменна облицовка зад телевизора със скрито LED осветление."],
 dining:["t-trapezaria","Трапезария с пейка с кожена облегалка и овална маса","Пейка до стената и свободен проход към терасата."],
 kitchen:["t-kuhnya","Отворена кухня с мраморен полуостров и два стола","Полуостров с работен плот и две места за сядане."],
 hall:["t-antre","Антре с облицовка от орех, конзола и огледало","Вратите са в една равнина с облицовката от орехов фурнир."],
 master:["t-spalnya","Спалня със зелена табла и рифелово стъкло към гардеробната","Гардеробна зад леглото, отделена с рифелово стъкло."],
 kids:["t-detska","Детска стая с легло в ниша, гардероб и бюро до прозореца","Легло в ниша с чекмеджета и бюро до прозореца."],
 bath:["t-banya","Баня с облицовка от светъл камък и душ зад стъкло","Еднаква облицовка по пода и стените. Душ без праг."],
 terrace:["t-terasa","Тераса с ъглов диван, високи треви и вечерна светлина","Високи треви за уединение. Парапетът не се променя."]
}
const at=(x:number,y:number)=>({left:(X(x)/14.9).toFixed(2)+"%",top:(Y(y)/7.5).toFixed(2)+"%"}) as CSSProperties
const kitchenEnd=<path d="M645 55h30v60h-30z" fill="#fff" stroke="#6E6458" strokeWidth="1.3"/>

function Stage(){
 return <div className="bk-stage"><div className="bk-plan">
  <svg viewBox="0 0 1490 750" aria-hidden="true">
   <defs><radialGradient id="bk-pool"><stop offset="0" stopColor="#000"/><stop offset=".45" stopColor="#000" stopOpacity=".72"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
   <radialGradient id="bk-warm"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".5"/><stop offset=".5" stopColor="#ffc983" stopOpacity=".16"/><stop offset="1" stopColor="#ffc983" stopOpacity="0"/></radialGradient>
   <marker id="bk-tip" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M1 1 9 5 1 9z"/></marker></defs>
   <g className="p-floor" {...raw(floor)}/>
   <g className="p-zones">{zones.map(([k,r])=><g key={k} data-on={k}>{r.map((q,i)=><g key={i}>{box(q[0],q[1],q[2],q[3])}</g>)}</g>)}</g>
   <g className="p-home" {...raw(home)}/>
   <g className="p-open" {...raw(open)}/>
   <g className="p-shut">{kitchenEnd}</g>
   <g className="p-shell" {...raw(shell)}/>
   <path className="p-ghost" d="M630 55h15v336h-15z"/>
   <g className="p-wall"><path className="w" d="M630 55h15v258h-15zM630 383h15v9h-15z"/><path className="p-leaf" d="M647 313h70M717 313a70 70 0 0 1-70 70"/></g>
   <g className="p-glass"><path d="M635 200h5v191h-5zM641 55h5v185h-5z"/></g>
   <g className="p-store">{stores.map(([k,r])=><g key={k} data-on={k}>{r.map((q,i)=><g key={i}>{box(q[0],q[1],q[2],q[3])}</g>)}</g>)}</g>
   <g className="p-routes">{routes.map(([k,r])=><g key={k} data-on={k} className={"r-"+k}>{r.map((q,i)=><g key={i} style={{"--i":i} as CSSProperties}><path pathLength="1" d={way(q)}/><path className="tip" d={way(q)} markerEnd="url(#bk-tip)"/></g>)}</g>)}</g>
   <g className="p-sockets" data-on="sockets">{sockets.map(([x,y],i)=><g key={i} transform={`translate(${X(x)} ${Y(y)})`} style={{"--i":i} as CSSProperties}><circle r="15"/><path d="M-5-5v10M5-5v10"/></g>)}{switches.map(([x,y],i)=><g key={"k"+i} transform={`translate(${X(x)} ${Y(y)})`} style={{"--i":i+6} as CSSProperties}><rect x="-12" y="-12" width="24" height="24"/></g>)}</g>
   <g className="p-water" data-on="water">{water.map(([x,y],i)=><g key={i} transform={`translate(${X(x)} ${Y(y)})`} style={{"--i":i} as CSSProperties}><path d="M0-20C9-8 14-1 14 7a14 14 0 0 1-28 0c0-8 5-15 14-27z"/></g>)}</g>
   <g className="p-lamps" data-on="lights">{lamps.map(([x,y,r],i)=><g key={i} style={{"--i":i} as CSSProperties}><circle className="glow" cx={X(x)} cy={Y(y)} r={r*62} fill="url(#bk-warm)"/><circle className="bulb" cx={X(x)} cy={Y(y)} r="8"/></g>)}</g>
   <g className="p-names">{([["Дневна","27,8 м²",2.2,3.6],["Кухня","6,6 м²",5.48,5.5],["Детска","12,8 м²",8.4,4.2],["Спалня","12,8 м²",11.3,4.2],["Антре","9,8 м²",5.7,1]] as [string,string,number,number][]).map(([t,s,x,y])=><g key={t}><text x={X(x)} y={Y(y)}>{t}</text><text className="s" x={X(x)} y={Y(y)+30}>{s}</text></g>)}</g>
   <path className="p-blank" d="M170 30h1306v690H170zM645 55v640M855 55v440M1159 55v440M645 501h806" pathLength="1"/>
  </svg>
  <img className="bk-top" src="/homes/t-otgore-s.webp" srcSet="/homes/t-otgore-s.webp 1000w, /homes/t-otgore.webp 1929w" sizes="(max-width:900px) 100vw, 62vw" width="1929" height="930" alt="Обзаведеното жилище отгоре: дневна с кухня, две спални, баня, тоалетна и тераса" loading="lazy" decoding="async"/>
  <svg className="bk-night" viewBox="0 0 1490 750" aria-hidden="true"><mask id="bk-dark"><rect width="1490" height="750" fill="#fff"/>{lamps.map(([x,y,r],i)=><circle key={i} cx={X(x)} cy={Y(y)} r={r*105} fill="url(#bk-pool)"/>)}</mask>
   <path d="M170 30h1306v690H170zM15 252h155v474H15z" fill="#14100c" opacity=".84" mask="url(#bk-dark)"/>{lamps.map(([x,y,r],i)=><circle key={i} cx={X(x)} cy={Y(y)} r={r*92} fill="url(#bk-warm)"/>)}</svg>
  {Object.entries(pins).map(([p,list])=><div className={"bk-pins for-"+p} key={p}>{list.map(([k,x,y,t])=><button type="button" key={k} data-pick={k} style={at(x,y)} tabIndex={-1} aria-hidden="true"><span>{t}</span></button>)}</div>)}
 </div>
 <div className="bk-room" hidden><img alt="" width="1600" height="1067"/><p/><button type="button" className="bk-back">Обратно към плана</button></div>
 </div>
}
export function Book({h="h2"}:{h?:"h1"|"h2"}){
 const Title=h
 return <section className="bk" id="proekt" aria-labelledby="proekt-title">
  <div className="bk-head"><Title id="proekt-title">Примерен проект <em>на тристаен апартамент.</em></Title><p>Ремонтът започва след одобрен проект. Разгледайте какво съдържа той, част по част.</p></div>
  <div className="bk-album" data-book>
   <div className="bk-tabs" role="group" aria-label="Части на проекта" hidden>{pages.map((p,i)=><button type="button" key={p.id} data-go={i} aria-current={i?undefined:"page"}><i>{i+1}</i><span>{p.name}</span></button>)}</div>
   <div className="bk-desk"><div className="bk-sheet" data-page="today">
    <div className="bk-text">{pages.map((p,i)=><article key={p.id} data-text={p.id}>
     <h3 tabIndex={-1}>{p.title} <em>{p.em}</em></h3><p className="bk-lead">{p.text}</p>
     {p.items&&<ul>{p.items.map(x=><li key={x.k}><button type="button" data-pick={x.k} aria-pressed="false" {...(p.id==="home"?{"data-photo":rooms[x.k][0],"data-alt":rooms[x.k][1]}:{})}><b>{x.t}</b>{x.tag&&<small>{x.tag}</small>}</button>{(x.d||rooms[x.k])&&<p>{x.d||rooms[x.k][2]}</p>}</li>)}</ul>}
     {p.id==="home"&&<button type="button" className="bk-dusk" aria-pressed="false" hidden><i aria-hidden="true"/><span>Вечер</span></button>}
     {p.id==="yours"&&<a className="button" href="/konsultacia#forma">Разкажете ни за жилището {arrow}</a>}
     <small className="bk-no">{i+1}</small></article>)}</div>
    <Stage/>
   </div>
   <button type="button" className="bk-cover" hidden><span><b>Интериорен проект</b><em>Тристаен апартамент, 75 м²</em><img src="/homes/t-model-s.webp" width="900" height="557" alt="" loading="lazy" decoding="async"/><small>Отворете</small></span></button></div>
   <div className="bk-bar" hidden><button type="button" data-step="-1" aria-label="Предишна страница">{arrow}</button><p aria-live="polite"/><button type="button" data-step="1"><span>Следваща</span>{arrow}</button></div>
  </div>
  <a id="rv-jump" className="more" href="#izpalnenie">Как се изпълнява · Дневна ↓</a>
  <p className="bk-note">Примерен проект на Renovivo. Изображенията са компютърни, не са снимки на изпълнен обект. Стена се маха само след становище на конструктор.</p>
 </section>
}
