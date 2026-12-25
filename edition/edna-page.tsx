import {stops} from "./edna-text.js"

type Stop={id:string,plan:string,img:string,title:string,text:string,alt:string,tall?:boolean}
const arrow=<svg className="arrow" width="22" height="11" viewBox="0 0 22 11" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1 5.5h20m-5-4 5 4-5 4"/></svg>
const chip="Компютърно изображение · не е изпълнен обект"

function Photo({img,alt,tall,first,label}:{img:string,alt:string,tall?:boolean,first?:boolean,label?:boolean}){
 return <figure className={tall?"tall":undefined} data-way={img}>
  <picture><source media="(max-width:760px)" srcSet={"/edna/"+img+"-s.webp"}/><img src={"/edna/"+img+".webp"} width={tall?1600:1920} height={tall?2000:1280} alt={alt} loading={first?"eager":"lazy"} decoding="async"/></picture>
  {label&&<figcaption>{chip}</figcaption>}
 </figure>
}
const light=<div className="e-light" role="group" aria-label="Светлина в кадрите" hidden><button type="button" data-light="day" aria-pressed="true">Ден</button><button type="button" data-light="eve" aria-pressed="false">Вечер</button></div>
const at=(id:string)=>(stops as Stop[]).find(s=>s.id===id)!
function Room({id,label}:{id:string,label?:boolean}){
 const s=at(id)
 return <section className={"e-room e-"+id} id={id} data-plan={s.plan}><Photo img={s.img} alt={s.alt} tall={s.tall} label={label}/><div className="t"><h2>{s.title}</h2><p>{s.text}</p></div></section>
}
const materials=[["flow","Камък с вишнева жила","стената с камината, островът, банята"],["smoked","Опушен дъб","шкафовете, стълбата, библиотеката"],["lime","Светъл варовик","подът на входа, кухнята и дневната"],["cherry","Вишнев лак","нишата на входа, масата в дневната"],["petrol","Петролен плат","втора дневна, стаята горе"]]

export function Edna(){
 return <div className="edna">
 <section className="e-hero" data-plan="entry">
  <div className="t"><div className="tag">Примерен проект</div><h1>Мезонет <em>на две нива</em></h1>
  <p>Дневната е висока шест метра. Разгледайте помещенията на двете нива при дневно и вечерно осветление.</p>{light}</div>
  <Photo img="hero" alt="Дневна, висока два етажа, с каменна стена и стълба" tall first label/>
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
  <div className="stage"><img src="/edna/model.webp" alt="Модел на двата етажа без тавани" width="1600" height="1000" loading="lazy" decoding="async"/><p className="wait" role="status"/></div>
  <div className="controls" hidden><div className="floors" role="group" aria-label="Етажи"><button type="button" data-view="open" aria-pressed="true">Двата етажа</button><button type="button" data-view="low" aria-pressed="false">Долен</button><button type="button" data-view="up" aria-pressed="false">Горен</button><button type="button" data-view="shut" aria-pressed="false">Събран</button></div>
  <div className="zoom" role="group" aria-label="Мащаб"><button type="button" data-zoom="1" aria-label="Приближете">+</button><button type="button" data-zoom="-1" aria-label="Отдалечете">−</button></div></div>
  <div className="picks" role="group" aria-label="Стаи"/>
  <div className="card" aria-live="polite" hidden/>
 </section>
 <section className="e-next"><h2>Така <em>работим</em></h2><div><p>Това е примерен проект, не изпълнен обект. Всички кадри и моделът са компютърни изображения.</p>
  <ol><li><strong>Планиране.</strong> Измерване на място и проверка на конструкцията от инженер.</li><li><strong>Проектиране.</strong> Разпределение, материали, осветление и мебели за двата етажа.</li><li><strong>Изпълнение и предаване.</strong> Започват след одобрен проект.</li></ol>
  <a className="more" href="/portfolio">Още интериорни идеи {arrow}</a></div></section>
 </div>
}
