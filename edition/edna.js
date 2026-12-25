import {stops} from "./edna-text.js"
import plan from "./edna-plan.json"

const root=document.querySelector(".edna")
const $=(s,el=root)=>el.querySelector(s)
const all=(s,el=root)=>[...el.querySelectorAll(s)]
const calm=matchMedia("(prefers-reduced-motion:reduce)")
const phone=matchMedia("(max-width:760px)")
const NS="http://www.w3.org/2000/svg"
const make=(tag,attrs,parent)=>{const el=document.createElementNS(NS,tag);for(const k in attrs)el.setAttribute(k,attrs[k]);parent?.append(el);return el}

/* ---------- ден и вечер ---------- */
const withEvening=new Set(["hero",...stops.map(s=>s.img)])
const seen=new Set()
let night=false
function addEvening(figure){
 const name=figure.dataset.way
 if(!night||!withEvening.has(name)||$(".eve",figure))return
 const eve=new Image()
 eve.className="eve";eve.alt="";eve.decoding="async"
 eve.src=`/edna/${name}-v${phone.matches?"-s":""}.webp`
 eve.onload=()=>requestAnimationFrame(()=>eve.classList.add("on"))
 eve.onerror=()=>eve.remove()
 $("picture",figure).after(eve)
}
const near=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){seen.add(e.target);addEvening(e.target)}else seen.delete(e.target)}),{rootMargin:"60% 0px"})
all("figure[data-way]").forEach(f=>near.observe(f))
function setLight(value){
 night=value==="eve"
 root.classList.toggle("night",night)
 all("[data-light]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.light===value)))
 seen.forEach(addEvening)
}
all("[data-light]").forEach(b=>b.onclick=()=>setLight(b.dataset.light))
all(".e-light").forEach(el=>el.hidden=false)

/* ---------- къде сте ---------- */
const map=$(".e-map"),svg=$("svg",map),where=$(".where",map)
map.hidden=false
let floor=0,spot=""
function drawPlan(fl){
 floor=fl;svg.replaceChildren()
 const rooms=Object.entries(plan.rooms).filter(([,r])=>r.fl===fl),pts=rooms.flatMap(([,r])=>r.p),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=Math.min(...xs)-12,y=-Math.max(...ys)-12
 // планът е завъртян така, че горе да е долната стена на чертежа обърната нагоре, както в модела
 svg.setAttribute("viewBox",`${x} ${y} ${Math.max(...xs)-x+12} ${-Math.min(...ys)-y+12}`)
 rooms.forEach(([id,r])=>make("polygon",{points:r.p.map(p=>`${p[0]},${-p[1]}`).join(" "),stroke:"#fbfaf6","stroke-width":10,"data-id":id},svg))
}
function show(id){
 if(id===spot)return
 spot=id
 const r=plan.rooms[id];if(!r)return
 if(r.fl!==floor)drawPlan(r.fl)
 all("polygon",svg).forEach(p=>p.classList.toggle("here",p.dataset.id===id))
 where.textContent=r.name
}
show("entry")
const sections=all(".e-room")
const middle=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting)show(e.target.dataset.plan)}),{rootMargin:"-50% 0px -49% 0px"})
sections.forEach(s=>middle.observe(s))
new IntersectionObserver(([e])=>map.classList.toggle("on",e.isIntersecting),{rootMargin:"-45% 0px -45% 0px"}).observe($(".e-way"))

/* ---------- модел ---------- */
const box=$(".e-model")
const load=new IntersectionObserver(([e])=>{
 if(!e.isIntersecting)return
 load.disconnect()
 import("./edna-model.js").then(m=>m.start(box,{calm:calm.matches})).catch(()=>{$(".wait",box).textContent="Моделът не може да се покаже на това устройство. Кадрите по-горе показват основните стаи."})
},{rootMargin:"500px 0px"})
load.observe(box)
