import {homes} from "./homes.js"
const Up=()=> <svg className="rv-arrow" width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14 14 2M3 2h11v11" fill="none" stroke="currentColor" strokeWidth="1.25"/></svg>
const src=(id:string,i=0)=>'/gallery/'+id+'-'+i+'.webp'
const path=(a:number)=>'/portfolio/apartment-'+a
export function Cover(){
 return <section className="rv-cover">
 <picture><img src="/edition/sofia.webp" alt="Дневна с камина и трапезария с изглед към планината" {...{fetchpriority:'high'}}/></picture>
 <div><div className="tag">Интериорен дизайн и цялостни ремонти в София</div>
 <h1>Проектираме.<br/>Изграждаме.<br/><em>Предаваме до ключ.</em></h1>
 <p>Разпределението, материалите и строителното изпълнение се решават като един проект. Виждате пространството в 3D преди ремонта и проследявате договорения бюджет и напредъка.</p>
 <div className="rv-links"><a className="button" href="/konsultacia">Безплатна ориентировъчна оферта <Up/></a><a href="/model?home=01">Разгледайте в 3D <Up/></a></div><p style={{fontSize:"14px",margin:"14px 0 0",maxWidth:"48ch"}}>Разберете какво да предвидите за ремонта до 48 часа. Без ангажимент да работите с нас.</p></div>
 <aside><a href="#build">↓ &nbsp; Етапи на ремонта</a><a href="/dnevna">Дневна 54 м² · проектна концепция <Up/></a></aside></section>
}
const steps=[
 ['Разпределение','Измерваме жилището. С кръгла маса и пейка под прозореца оставяме свободен път до лоджията.'],
 ['Стени и отвори','Съгласуваме отварянето на вратите, местата за вграждане на шкафове и геометрията на повърхностите преди довършителните работи.'],
 ['Инсталации','Съгласуваме контактите с кухненския проект и водните изводи със санитарните прибори. Снимаме трасетата преди затваряне.'],
 ['Тавани','Съобразяваме конструкцията с осветлението и местата, до които ще е нужен достъп за обслужване.'],
 ['Настилки','Съгласуваме нивата по общата дебелина на подовите слоеве. Проверяваме къде се срещат настилките при затворена врата и какви фуги изисква избраната система. Подбираме паркет, гранитогрес, камък и други покрития според натоварването, поддръжката и проекта.'],
 ['Обзавеждане','Сверяваме размерите на кухнята на място. Монтираме мебелите и проверяваме всеки механизъм.'],
 ['Готовият дом','Минаваме заедно през стаите и описваме последните корекции. В досието остават плановете и снимките на скритите работи.']
]
export function Build(){return <section id="build" aria-label="Етапи на цялостния ремонт">
 <div className="rv-stage"><div id="explore" data-home="01" data-scroll="true" aria-hidden="true"/>
 <div className="rv-story"><div className="tag">Двустаен · 56 м²</div>
 {steps.map(([t,d],i)=><div hidden={i!==0} data-step={i} key={t}><h2>{t}</h2><p>{d}</p></div>)}
 <div className="rv-ticks">{steps.map(([t],i)=><button type="button" key={t} aria-label={t} aria-pressed={i===0} data-jump={i}>0{i+1}</button>)}</div>
 <div className="rv-links"><a className="more" href="/model?home=01">Влезте в 3D модела <Up/></a><a className="more" href="#offers">Напред ↓</a></div></div></div></section>}
const offers=[
 ['Проектиране','Получавате разпределение, интериорна концепция и работни чертежи. Решаваме къде ще са осветлението, контактите и мебелите преди ремонта.','Имам нужда от проект','design'],
 ['Изпълнение','Имате готов проект. Сверяваме го с жилището, изготвяме количествена сметка и поемаме координацията на изпълнението и доставките.','Имам готов проект','build'],
 ['Цялостна услуга','От първия оглед до предаването един ръководител координира проекта и ремонта. В Metra виждате графика, снимките и всяка промяна в цената.','Искам ремонт до ключ','all']
]
export function Offers(){return <section className="wrap" id="offers"><div className="tag">Работа с Renovivo</div><h2>Проект, изпълнение <em>или и двете.</em></h2><div className="rv-offers">{offers.map(([t,d,l,k],i)=><article key={k}><small>0{i+1}</small><h3>{t}</h3><p>{d}</p><a className="more" href={'/konsultacia?goal='+({design:'design',build:'execution',all:'design-build'}[k]||'turnkey')+'#forma'}>{l} <Up/></a></article>)}</div></section>}
export function Collection({all=false}){
 const primary=homes.filter(h=>['01','02'].includes(h.id))
 const archive=homes.filter(h=>!['01','02'].includes(h.id))
 const card=(h:typeof homes[number])=><a key={h.id} href={path(h.area)}><figure><img loading="lazy" src={src(h.id)} alt={h.title}/><figcaption>Проектна илюстрация · не реализация</figcaption></figure><div className="bar"><h3>{h.title}</h3><span><Up/></span></div><small>{h.area} м² &nbsp; / &nbsp; {h.style}</small></a>
 return <section className="wrap rv-list rv-local-collection"><div className="heading"><div><div className="tag">Интериорни идеи · нереализирани проекти</div><h2>Решения за <em>градски апартаменти.</em></h2><p>Компактни помещения, място за съхранение и съобразени с размера на жилището мебели. Разгледайте идеите като отправна точка за вашия проект.</p></div>{!all&&<a className="more" href="/portfolio">Всички идеи <Up/></a>}</div>
 <div className="gallery">{primary.map(card)}</div>{all&&<details className="rv-design-archive"><summary>По-големи жилища и индивидуални концепции ({archive.length})</summary><p>Допълнителни проектни разработки, включително по-нетипични палитри, къщи и експериментални пространства.</p><div className="gallery">{archive.map(card)}</div></details>}</section>
}
const names:Record<string,string[]>={
 '01':['Дневна','Спалня','Баня','Антре','Кухня','Трапезария','Текстил и светлина','Лоджия'],
 '04':['Дневна','Спалня','Детска стая','Баня','Кухня','Трапезария','Дрешник','Тераса']
}
const fmt=(n:number)=>n.toLocaleString('bg-BG')
export function Residence({index}:{index:number}){
 const h=homes[index], next=homes[(index+1)%homes.length],model='/model?home='+h.id
 const labels=names[h.id]||['Дневна','Кухня','Спалня','Баня','Входна зона','Кухненски плот','Осветление','Мека мебел',['','','Дърво','Метал','','Детайл','Тераса','Басейн','Вътрешен двор'][index+1]]
 return <>
 <section className="wrap rv-case"><div><div className="tag">{h.style} · {h.area} м²</div><h1>{h.title}</h1><p>{h.intro}</p><div className="rv-links"><a className="button" href={model}>3D разходка <Up/></a><a className="more" href="#layout">Разпределение ↓</a></div></div><figure><img src={src(h.id)} alt={h.title}/><figcaption>Авторска проектна концепция</figcaption></figure></section>
 <section className="wrap rv-images"><div className="tag">Галерия · проектна концепция</div>
 <div>{labels.map((t,i)=><button key={i} className="expand"><img loading="lazy" src={src(h.id,i)} alt={t+' — '+h.title}/><span>{t} <Up/></span></button>)}</div>
 <dialog closedby="any" aria-label="Галерия"><button id="close" aria-label="Затваряне">×</button><img src={src(h.id)} alt=""/><div className="bar"><button id="prev" aria-label="Предишен кадър">←</button><span aria-live="polite"/><button id="next" aria-label="Следващ кадър">→</button></div></dialog></section>
 <section className="wrap rv-plan" id="layout"><div><div className="tag">Идеен план · {h.area} м²</div><h2>Разпределение</h2><a href={model+'&stage=plan'} aria-label="Подробен план на помещенията"><svg viewBox={[-.2,-.2,h.width+.4,h.depth+.4].join(' ')}>
 {h.outdoor.map((r,i)=><rect key={i} x={r.x} y={r.z} width={r.w} height={r.d} fill="#d2d7c6"/>)}
 {h.rooms.map(r=><rect key={r.id} x={r.x} y={r.z} width={r.w} height={r.d} fill="#fffdf7" stroke="#484137" strokeWidth=".085"/>)}
 {h.openings.map((o,i)=><path key={i} transform={'translate('+o.x+' '+o.z+') rotate('+(o.axis==='x'?0:90)+')'} d={'M-'+o.w/2+' 0 h'+o.w} stroke={o.kind==='window'?'#9dbbb9':'#fffdf7'} strokeWidth=".12"/>)}
 {h.furniture.map((f,i)=><rect key={i} x={-f.w/2} y={-f.d/2} width={f.w} height={f.d} transform={'translate('+f.x+' '+f.z+') rotate('+f.r+')'} rx=".05" fill="#e1d3be" stroke="#af9780" strokeWidth=".02"/>)}
 {h.rooms.map((r,i)=><text key={i} x={r.x+r.w/2} y={r.z+r.d/2+.1} textAnchor="middle" fill="#373029" fontSize={Math.min(.5,h.width/26)}>{i+1}</text>)}</svg></a>
 <a className="more" href={model+'&stage=plan'}>Подробен план <Up/></a><p>Палитра и материали</p><div className="rv-colors">{Object.values(h.colors).map((c,i)=><i key={i} style={{background:String(c)}}/>)}</div><p>{h.materials.join(' · ')}</p></div>
 <div><p>Изберете стая, за да видите какво проверяваме на място.</p>{h.rooms.map((r,i)=><details key={r.id} open={i===0}><summary>{i+1}. {r.title} · {fmt(r.area)} м²</summary><p>{r.description} {r.check}</p><a className="more" href={model+'&room='+r.id}>Влезте в стаята <Up/></a></details>)}<p>Концепцията показва стила и материалите, не изпълнен обект. Размерите и позициите са ориентировъчни и се уточняват след заснемане.</p></div></section>
 <section className="wrap rv-cost"><div className="tag">Примерна сметка · {h.area} м²</div><h2>{fmt(h.area*(index<4?400:600))} € <em>без ДДС</em></h2><p>Пример за труд и материали при {index<4?400:600} €/м², без уреди и обзавеждане. Вижте сумите по дейности в Metra и как едно ваше решение променя общия бюджет.</p>
 <div className="rv-links"><a className="button" href={'/metra?home='+h.id}>Бюджет и график <Up/></a><a className="more" href={'/budget?area='+h.area+'&level='+(index<4?1:2)+'#estimator'}>Променете площта</a><a className="more" href={'/konsultacia?area='+h.area+'&goal=design-build#forma'}>Обсъдете подобен проект</a></div></section>
 <div className="wrap rv-links"><a href="/portfolio">← Всички интериори</a><a href={path(next.area)}>Следва · {next.title} <Up/></a></div></>
}
