import {stops} from "./edna-text.js"
import ways from "./edna-ways.json"

type Stop={id:string,plan:string,img:string,title:string,text:string,alt:string,tall?:boolean}
type Way={h:number,s:number[][][]}
const arrow=<svg className="arrow" width="22" height="11" viewBox="0 0 22 11" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1 5.5h20m-5-4 5 4-5 4"/></svg>
const chip="Компютърно изображение · не е изпълнен обект"
const curve=(points:number[][])=>"M"+points.map(p=>p.join(" ")).join("L")

function Photo({img,alt,tall,first,label}:{img:string,alt:string,tall?:boolean,first?:boolean,label?:boolean}){
 const way=(ways as Record<string,Way>)[img]
 return <figure className={tall?"tall":undefined} data-way={img}>
  <picture><source media="(max-width:760px)" srcSet={"/edna/"+img+"-s.webp"}/><img src={"/edna/"+img+".webp"} width={tall?1600:1920} height={tall?2000:1280} alt={alt} loading={first?"eager":"lazy"} decoding="async"/></picture>
  {way&&<svg viewBox={`0 0 1000 ${way.h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">{way.s.map((s,i)=><path key={i} d={curve(s)}/>)}</svg>}
  {label&&<figcaption>{chip}</figcaption>}
 </figure>
}
const light=<div className="e-light" role="group" aria-label="Светлина в кадрите" hidden><button type="button" data-light="day" aria-pressed="true">Ден</button><button type="button" data-light="eve" aria-pressed="false">Вечер</button></div>
const at=(id:string)=>(stops as Stop[]).find(s=>s.id===id)!
function Room({id,label}:{id:string,label?:boolean}){
 const s=at(id)
 return <section className={"e-room e-"+id} id={id} data-plan={s.plan}><Photo img={s.img} alt={s.alt} tall={s.tall} label={label}/><div className="t"><h2>{s.title}</h2><p>{s.text}</p></div></section>
}
const materials=[["flow","Камък с вишнева жила","стената с огъня, островът, банята"],["smoked","Опушен дъб","шкафовете, стълбата, библиотеката"],["lime","Светъл варовик","подът на входа, кухнята и дневната"],["cherry","Вишнев лак","нишата на входа, масата в дневната"],["petrol","Петролен плат","тихият хол, стаята горе"]]

export function Edna(){
 return <div className="edna">
 <section className="e-hero" data-plan="entry">
  <div className="t"><div className="tag">Концепция, върху която работим</div><h1>Една <em>линия</em></h1>
  <p>Мезонет с дневна, висока шест метра. Светеща линия тръгва от входната врата, минава през дневната и се качва на горния етаж. Следвайте я.</p>{light}</div>
  <Photo img="hero" alt="Дневна, висока два етажа, със светеща линия, каменна стена и стълба" tall first label/>
 </section>
 <div className="e-way">
  <Room id="vhod"/>
  <Room id="kuhnya"/>
  <Room id="tih-hol"/>
  <Room id="spalnya"/>
  <Room id="banya"/>
  <Room id="dnevna" label/>
  <Room id="ogan"/>
  <Room id="stalba"/>
  <Room id="galeria"/>
  <Room id="staya-s-yglov-prozorec"/>
  <Room id="staya-sys-styklen-ygyl"/>
  <Room id="banya-gore"/>
 </div>
 <aside className="e-map" aria-label="Къде сте в апартамента" hidden><svg aria-hidden="true"/><div><p><span className="where" aria-live="off"/><small>Компютърно изображение</small></p>{light}</div></aside>
 <section className="e-stuff"><h2>Пет материала <em>за двата етажа</em></h2><ul>{materials.map(([k,name,where])=><li key={k} className={"m-"+k}><strong>{name}</strong><span>{where}</span></li>)}</ul></section>
 <section className="e-model" id="model">
  <div className="t"><h2>Разгледайте го <em>отвсякъде</em></h2><p hidden>Завъртете модела и изберете стая.</p></div>
  <div className="stage"><img src="/edna/model.webp" alt="Модел на двата етажа без тавани, свързани със светещата линия" width="1600" height="1000" loading="lazy" decoding="async"/><p className="wait" role="status"/></div>
  <div className="controls" hidden><div className="floors" role="group" aria-label="Етажи"><button type="button" data-view="open" aria-pressed="true">Двата етажа</button><button type="button" data-view="low" aria-pressed="false">Долен</button><button type="button" data-view="up" aria-pressed="false">Горен</button><button type="button" data-view="shut" aria-pressed="false">Събран</button></div>
  <div className="zoom" role="group" aria-label="Мащаб"><button type="button" data-zoom="1" aria-label="Приближете">+</button><button type="button" data-zoom="-1" aria-label="Отдалечете">−</button></div></div>
  <div className="picks" role="group" aria-label="Стаи"/>
  <div className="card" aria-live="polite" hidden/>
 </section>
 <section className="e-next"><h2>Докъде <em>сме стигнали</em></h2><div><p>Апартаментът е истински, а проектът още не е изпълнен. Всички кадри и моделът са компютърни изображения.</p>
  <ol><li><strong>Готово.</strong> Разпределение, материали, осветление и мебели за двата етажа.</li><li><strong>Предстои.</strong> Точно заснемане на място и проверка на конструкцията от инженер.</li><li><strong>След това.</strong> Мостри на материалите и чертежи за изпълнение.</li></ol>
  <a className="more" href="/portfolio">Още интериорни идеи {arrow}</a></div></section>
 </div>
}
/** Карта към концепцията: за началната страница и за „Опит и идеи“. */
export function EdnaTeaser(){
 return <section className="e-teaser"><a href="/edna-linia" className="e-pic"><picture><source media="(max-width:760px)" srcSet="/edna/obratno-s.webp"/><img src="/edna/obratno.webp" width="1920" height="1280" alt="Дневна на два етажа със светеща линия, библиотека и стълба" loading="lazy" decoding="async"/></picture><span>{chip}</span></a>
 <div><div className="tag">Концепция, върху която работим</div><h2>Една <em>линия</em></h2><p>Мезонет с дневна, висока шест метра. Една светеща линия води от вратата до горния етаж. Минете по нея, стая по стая.</p><a className="more" href="/edna-linia">Следвайте линията {arrow}</a></div></section>
}
