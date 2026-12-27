import {homes} from "./homes.js"
import {portfolioProjects as projects} from "../src/data/portfolioProjects"
const Up=()=> <svg className="rv-arrow" width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14 14 2M3 2h11v11" fill="none" stroke="currentColor" strokeWidth="1.25"/></svg>
const src=(id:string,i=0)=>'/gallery/'+id+'-'+i+'.webp'
const path=(a:number)=>'/portfolio/apartment-'+a
const extra=[
 {url:"/mezonet",img:"/edna/obratno-s.webp",title:"Мезонет на две нива",size:200,area:"две нива",text:"Дневна, висока шест метра, стълба и библиотека горе."},
 {url:"/portfolio/tristaen-75",img:"/homes/t-dnevna-s.webp",title:"Тристаен с детска",size:75,area:"75 м²",text:"Отворена кухня, гардеробна зад леглото и детска с легло в ниша."},
 {url:"/kak-rabotim#hw-plan",img:"/homes/d-kuhnya-s.webp",title:"Двустаен за двама",size:55,area:"55 м²",text:"Два варианта на едно жилище и кой препоръчваме."}
]
const flats=projects.map(p=>({url:"/portfolio/"+p.id,img:"/images/portfolio/"+p.id+"/living.webp",title:p.title.bg.replace(/, \d+ м²$/,""),size:Number(p.title.bg.match(/(\d+) м²/)?.[1]),area:p.title.bg.match(/\d+ м²/)?.[0]||"",text:p.intro.bg}))
const concepts=[...extra,...homes.map(h=>({url:path(h.area),img:src(h.id),title:h.title,size:h.area,area:h.area+" м²",text:h.intro})),...flats]
const groups:[string,(size:number)=>boolean][]=[["До 75 м²",s=>s<=75],["От 76 до 130 м²",s=>s>75&&s<=130],["Над 130 м², мезонет и къщи",s=>s>130]]
const chosen=["/mezonet","/portfolio/tristaen-75","/portfolio/apartment-126","/portfolio/apartment-148","/portfolio/apartment-240","/portfolio/apartment-56"]
/** Design concepts: always labelled as concepts, never mixed with finished work. */
export function Concepts({all=false}){
 const card=(x:typeof concepts[number])=><a key={x.url} href={x.url}><figure><img src={x.img} alt="" width="800" height="533" loading="lazy" decoding="async"/><figcaption>Концептуален проект</figcaption></figure><h3>{x.title} <small>{x.area}</small></h3><p>{x.text}</p></a>
 return <section className="wrap cp" id="koncepcii"><h2>{all?<>Шестнадесет <em>жилища.</em></>:<>Концептуални <em>проекти.</em></>}</h2><p>Така проектираме: разпределение с мебели, материали, осветление и всяка стая в 3D. Проектите показват идеите ни и не са изпълнени обекти.</p>
  {all?groups.map(([title,fits])=><div key={title}><h3 className="cp-group">{title}</h3><div className="cp-grid">{concepts.filter(x=>fits(x.size)).sort((a,b)=>a.size-b.size).map(card)}</div></div>):<><div className="cp-grid">{concepts.filter(x=>chosen.includes(x.url)).map(card)}</div><p><a className="more" href="/portfolio#koncepcii">Всички концептуални проекти <Up/></a></p></>}</section>
}
const names:Record<string,string[]>={
 '01':['Дневна','Спалня','Баня','Антре','Кухня','Трапезария','Текстил и светлина','Лоджия'],
 '02':['Дневна','Кухня','Спалня','Баня','Антре','Кухненски плот','Лампа до леглото','Нисък шкаф в дневната','Извита облегалка'],
 '03':['Дневна','Кухня','Спалня','Баня','Антре','Кухненски плот','Текстил и светлина','Диван','Настолна лампа'],
 '04':['Дневна','Спалня','Детска стая','Баня','Кухня','Трапезария','Дрешник','Тераса']
}
const fmt=(n:number)=>n.toLocaleString('bg-BG')
export function Residence({index}:{index:number}){
 const h=homes[index], next=homes[(index+1)%homes.length],model='/model?home='+h.id
 const labels=names[h.id]||['Дневна','Кухня','Спалня','Баня','Входна зона','Кухненски плот','Осветление','Мека мебел',({'05':'Врата и настилка','06':'Тераса','07':'Басейн','08':'Вътрешен двор'} as Record<string,string>)[h.id]||'Детайл']
 return <>
 <section className="wrap rv-case"><div><div className="tag">Концептуален проект · {h.area} м²</div><h1>{h.title}</h1><p>{h.intro}</p><div className="rv-links"><a className="button" href={model}>3D разходка <Up/></a><a className="more" href="#layout">Разпределение ↓</a></div></div><figure><img src={src(h.id)} alt={h.title}/><figcaption>Концептуален проект</figcaption></figure></section>
 <section className="wrap rv-images"><h2>Стая <em>по стая.</em></h2>
 <div>{labels.map((t,i)=><button key={i} className="expand"><img loading="lazy" src={src(h.id,i)} alt={t+' — '+h.title}/><span>{t} <Up/></span></button>)}</div>
 <dialog closedby="any" aria-label="Галерия"><button id="close" aria-label="Затваряне">×</button><img src={src(h.id)} alt=""/><div className="bar"><button id="prev" aria-label="Предишен кадър">←</button><span aria-live="polite"/><button id="next" aria-label="Следващ кадър">→</button></div></dialog></section>
 <section className="wrap rv-plan" id="layout"><div><h2>Разпределение</h2><a href={model+'&stage=plan'} aria-label="Подробен план на помещенията"><svg viewBox={[-.2,-.2,h.width+.4,h.depth+.4].join(' ')}>
 {h.outdoor.map((r,i)=><rect key={i} x={r.x} y={r.z} width={r.w} height={r.d} fill="#d2d7c6"/>)}
 {h.rooms.map(r=><rect key={r.id} x={r.x} y={r.z} width={r.w} height={r.d} fill="#fffdf7" stroke="#484137" strokeWidth=".085"/>)}
 {h.openings.map((o,i)=><path key={i} transform={'translate('+o.x+' '+o.z+') rotate('+(o.axis==='x'?0:90)+')'} d={'M-'+o.w/2+' 0 h'+o.w} stroke={o.kind==='window'?'#9dbbb9':'#fffdf7'} strokeWidth=".12"/>)}
 {h.furniture.map((f,i)=><rect key={i} x={-f.w/2} y={-f.d/2} width={f.w} height={f.d} transform={'translate('+f.x+' '+f.z+') rotate('+f.r+')'} rx=".05" fill="#e1d3be" stroke="#af9780" strokeWidth=".02"/>)}
 {h.rooms.map((r,i)=><text key={i} x={r.x+r.w/2} y={r.z+r.d/2+.1} textAnchor="middle" fill="#373029" fontSize={Math.min(.5,h.width/26)}>{i+1}</text>)}</svg></a>
 <a className="more" href={model+'&stage=plan'}>Подробен план <Up/></a><p>Палитра и материали</p><div className="rv-colors">{Object.values(h.colors).map((c,i)=><i key={i} style={{background:String(c)}}/>)}</div><p>{h.materials.join(' · ')}</p></div>
 <div><p>Изберете стая и вижте какво проверяваме, преди да се строи.</p>{h.rooms.map((r,i)=><details key={r.id} open={i===0}><summary>{i+1}. {r.title} · {fmt(r.area)} м²</summary><p>{r.description} {r.check}</p><a className="more" href={model+'&room='+r.id}>Влезте в стаята <Up/></a></details>)}<p>Проектът е концептуален и не е изпълнен обект. Размерите са ориентировъчни.</p></div></section>
 <section className="wrap rv-cost"><h2>Жилище с <em>подобна площ?</em></h2><p>Отговорете на четири въпроса и вижте кои работи влизат в ремонта му.</p>
 <div className="rv-links"><a className="button" href={'/metra?home='+h.id}>Примерен график в Metra <Up/></a><a className="more" href={'/budget?area='+h.area+'&work=new&level='+(index<4?1:2)+'#estimator'}>Опишете ремонта</a><a className="more" href={'/konsultacia?area='+h.area+'&goal=design-build#forma'}>Обсъдете подобен проект</a></div></section>
 <div className="wrap rv-links"><a href="/portfolio#koncepcii">← Всички концептуални проекти</a><a href={path(next.area)}>Следва · {next.title} <Up/></a></div></>
}
