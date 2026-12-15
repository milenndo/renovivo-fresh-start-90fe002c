import {parts,layers} from './geometry'
const $=q=>document.querySelector(q)
const stages=[
 ['Гол бетон','Започваме от размерите и състоянието на помещението.','В приложението виждате снимките от огледа и началния график.'],
 ['Метални профили','Монтираме конструкцията по стените и тавана.','Седмичният отчет показва къде са монтирани профилите.'],
 ['ВиК и електро','Полагаме тръбите и кабелите, преди да затворим стените.','Получавате снимки на трасетата, докато още се виждат.'],
 ['Гипсокартон','Затваряме конструкцията с плоскости.','В приложението можете да сравните същата стена преди и след затварянето.'],
 ['Шпакловка и боя','Изравняваме повърхностите и нанасяме боята.','В отчета виждате завършените стени и оставащите работи.'],
 ['Настилка','Нареждаме пода и оформяме преходите при вратите.','Следите напредъка по помещения със снимки от обекта.'],
 ['Осветление и мебели','Монтираме осветителните тела и подреждаме мебелите.','Преглеждате снимки на готовата дневна и списъка за финална проверка.'],
 ['Предаване на ключа','Проверяваме изпълнението заедно и ви предаваме ключа.','В приложението остава последният отчет с изпълнените позиции.'],
 ['Досие на ремонта','При авария знаете къде минават тръбите. При продажба можете да покажете какво е вградено.','Изберете слой, за да го откроите.']
]
function svg(el,n,focus=-1,cover=false){
 const project=([x,y,z])=>[370+(x-z)*65,255+(x+z)*30-y*82]
 const boxes=parts(n,focus)
 let markup=''
 for(const {x,y,z,w,h,d,c,faded,group} of boxes){
  const a=x+w,b=y+h,k=z+d
  const face=(pts,fill)=>'<polygon points="'+pts.map(project).join(' ')+'" fill="'+fill+'"/>'
  const right=[[a,y,z],[a,b,z],[a,b,k],[a,y,k]],front=[[x,y,k],[a,y,k],[a,b,k],[x,b,k]]
  markup+='<g opacity="'+(faded?.10:1)+'" stroke="'+(group===4?c:'#283331')+'" stroke-opacity=".35" stroke-width=".58" stroke-linejoin="round">'+face(right,c)+face(right,'#162a3840')+face(front,c)+face(front,'#19242315')+face([[x,b,z],[a,b,z],[a,b,k],[x,b,k]],c)+'</g>'
 }
 el.innerHTML='<svg aria-hidden="true" viewBox="'+(n===8?'-35 -142 888 790':'55 10 705 580')+'">'+markup+(cover?'<g fill="none" stroke="#525c60"><path d="M92 404l325 150m39 0 260-120M92 396v16m325 133v17m39-17v17m260-136v16"/></g><g font-family="monospace" font-size="15" fill="#303c40"><text transform="translate(214 479) rotate(25)">5 000</text><text transform="translate(573 521) rotate(-25)">4 000</text></g>':'')+'</svg>'
}
svg($('#cover'),7,-1,true)
const room=$('#room'),diagram=$('#diagram'),controls=$('.controls'),list=$('#steps')
let current=-1,render,move
function show(n,focus=-1){
 current=n
 const [title,desc,report]=stages[n]
 $('#phase').textContent=n===8?'09 / Архив':'0'+(n+1)+' / Седмица [—]'
 $('#title').textContent=title
 $('#description').textContent=desc
 $('#report').textContent=report
 $('#layers').hidden=n!==8
 ;[...$('#layers').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===focus)))
 $('.model').setAttribute('aria-label','Дневна — '+title)
 controls.firstElementChild.disabled=n===0
 controls.lastElementChild.disabled=n===8
 ;[...list.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===n)))
 if(render)render(n,focus)
 else svg(diagram,n,focus)
}
function jump(n){
 if(move)move(n)
 show(n)
}
stages.forEach(([title],i)=>{
 const b=document.createElement('button')
 b.textContent='0'+(i+1)
 b.setAttribute('aria-label',b.textContent+' '+title)
 b.onclick=()=>jump(i)
 list.append(b)
})
layers.forEach((name,i)=>{
 const b=document.createElement('button')
 b.textContent=(i+1)+' · '+name
 b.onclick=()=>show(8,b.getAttribute('aria-pressed')==='true'?-1:i)
 $('#layers').append(b)
})
controls.firstElementChild.onclick=()=>jump(current-1)
controls.lastElementChild.onclick=()=>jump(current+1)
$('form').onsubmit=e=>e.preventDefault()
show(0)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let dispose
async function enhance(){
 if(innerHeight<600||motion.matches||navigator.connection?.saveData||navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2)return
 try{
  const canvas=document.createElement('canvas')
  const context=canvas.getContext('webgl2',{failIfMajorPerformanceCaveat:true,antialias:true,alpha:true})
  if(!context)return
  const {start}=await import('./scene')
  if(motion.matches)return
  const engine=start(canvas,context,room,diagram,n=>{if(n!==current)show(n)})
  render=engine.render
  move=engine.move
  dispose=()=>{render=move=undefined;engine.stop();dispose=undefined;show(current)}
  canvas.addEventListener('webglcontextlost',()=>dispose?.(),{once:true})
  show(current)
 }catch{room.classList.remove('enhanced');svg(diagram,current)}
}
motion.onchange=()=>motion.matches?dispose?.():enhance()
const observer=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting){observer.disconnect();enhance()}
},{rootMargin:'180px'})
observer.observe(room)
