import {stops} from "./edna-text.js"
import plan from "./edna-plan.json"
import ways from "./edna-ways.json"

const root=document.querySelector(".edna")
const $=(s,el=root)=>el.querySelector(s)
const all=(s,el=root)=>[...el.querySelectorAll(s)]
const calm=matchMedia("(prefers-reduced-motion:reduce)")
const phone=matchMedia("(max-width:760px)")
const NS="http://www.w3.org/2000/svg"
const make=(tag,attrs,parent)=>{const el=document.createElementNS(NS,tag);for(const k in attrs)el.setAttribute(k,attrs[k]);parent?.append(el);return el}
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))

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

/* ---------- линията ---------- */
// Във всеки кадър линията минава точно по светещата линия от модела (edna-ways.json).
// Между кадрите продължава по страницата, а под тях се скрива.
const figures=all(".e-hero figure,.e-room figure")
const inside=figures.map(f=>all("path",f).map(p=>({el:p,len:0})))
let parts=[],height=0
const page=el=>{const r=el.getBoundingClientRect(),o=root.getBoundingClientRect();return {x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height}}
function rounded(points,radius){
 const p=points.filter((q,i)=>!i||Math.hypot(q[0]-points[i-1][0],q[1]-points[i-1][1])>1)
 let d=`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
 for(let i=1;i<p.length-1;i++){
  const [a,b,c]=[p[i-1],p[i],p[i+1]],u=Math.hypot(b[0]-a[0],b[1]-a[1]),v=Math.hypot(c[0]-b[0],c[1]-b[1]),r=Math.min(radius,u/2,v/2)
  const s=[b[0]+(a[0]-b[0])*r/u,b[1]+(a[1]-b[1])*r/u],e=[b[0]+(c[0]-b[0])*r/v,b[1]+(c[1]-b[1])*r/v],k=.55
  d+=`L${s.map(n=>n.toFixed(1)).join(" ")}C${[s[0]+(b[0]-s[0])*k,s[1]+(b[1]-s[1])*k,e[0]+(b[0]-e[0])*k,e[1]+(b[1]-e[1])*k,e[0],e[1]].map(n=>n.toFixed(1)).join(" ")}`
 }
 return d+`L${p.at(-1).map(n=>n.toFixed(1)).join(" ")}`
}
// точка от кадъра -> точка от страницата (кадърът се изрязва като object-fit:cover)
function onPage(box,way,[x,y]){const k=Math.max(box.w/1000,box.h/way.h);return [box.x+box.w/2+(x-500)*k,box.y+box.h/2+(y-way.h/2)*k]}
const enter={"kino":.2,"spalnya":.78,"banya":.5,"ogan":.3,"staya-a":.7,"staya-b":.3,"banya-gore":.55}
// откъде излиза линията под кадъра, като част от ширината му
const leave={"vhod":.86,"kuhnya":.1,"kino":.88,"spalnya":.12,"banya":.5,"obratno":.975,"ogan":.92,"stalba":-1,"galeria":.03,"staya-a":.06,"staya-b":.9,"banya-gore":.5}
function layout(){
 height=root.scrollHeight
 all(".e-line").forEach(s=>s.remove());parts=[]
 const W=root.clientWidth,narrow=phone.matches,edge=parseFloat(getComputedStyle($(".e-hero .t")).paddingLeft),radius=narrow?26:Math.min(120,W*.07),gutter=narrow?edge*.62:edge*.45
 const boxes=figures.map(page),name=i=>figures[i].dataset.way
 // мястото, където линията пресича ръба на кадъра, и посоката ѝ там: оттам продължава по страницата
 function crossing(i,end){
  const w=ways[name(i)],b=boxes[i],P=(end?w.s.at(-1).toReversed():w.s[0]).map(p=>onPage(b,w,p)),out=p=>p[0]<b.x||p[0]>b.x+b.w||p[1]<b.y||p[1]>b.y+b.h
  let k=0;while(k<P.length-2&&out(P[k]))k++
  if(!k)return {p:P[0],d:null}
  let [o,n]=[P[k-1],P[k]]
  for(let j=0;j<24;j++){const m=[(o[0]+n[0])/2,(o[1]+n[1])/2];if(out(m))o=m;else n=m}
  const q=P[Math.min(P.length-1,k+2)],l=Math.hypot(n[0]-q[0],n[1]-q[1])||1
  return {p:n,d:[(n[0]-q[0])/l,(n[1]-q[1])/l]}
 }
 const run=narrow?22:64
 // точките преди входа в кадъра и след изхода от него
 const into=(i,gap)=>{const b=boxes[i];if(!ways[name(i)])return [[b.x+b.w*(enter[name(i)]??.5),b.y+(narrow?6:Math.min(60,b.h*.1))]];const {p,d}=crossing(i,false);if(!d)return [p];const up=gap!==undefined&&d[1]<-.35,r=up?(p[1]-gap)/-d[1]:run;return [[p[0]+d[0]*r,p[1]+d[1]*r],p]}
 const from=i=>{if(!ways[name(i)])return into(i);const {p,d}=crossing(i,true),r=!d?0:p[1]>boxes[i].y+boxes[i].h-2&&d[1]>.2?20/d[1]:i&&d[0]<-.3&&p[0]-gutter>2?(p[0]-gutter)/-d[0]:run;return d?[p,[p[0]+d[0]*r,p[1]+d[1]*r]]:[p]}
 figures.forEach((figure,i)=>{
  const b=boxes[i],start=b.y+(i?0:-b.h*.2)
  inside[i].forEach(p=>{p.len=p.el.getTotalLength()})
  if(inside[i].length)parts.push({els:inside[i],y0:start,y1:b.y+b.h*(i?.46:.3),fig:i})
  if(i===figures.length-1){tail(b);return}
  const n=boxes[i+1],lead=from(i),a=lead.at(-1),gap=(figureEnd(i)+n.y)/2,entry=into(i+1,gap),z=entry[0],bottom=b.y+b.h
  let bends
  if(!i)bends=narrow?[[-20,a[1]],[-20,b.y+b.h*.7],[gutter,b.y+b.h*.7]]:[[gutter,a[1]]]
  else {
   const k=leave[name(i)]??.5,free=k<0?gutter:narrow?(name(i)==="ogan"?W-gutter:gutter):b.x+b.w*k,x=!narrow&&k>0&&Math.abs(free-z[0])<radius*1.6&&z[0]>b.x+24&&z[0]<b.x+b.w-24?z[0]:free,drop=!narrow&&(k<0||a[1]>bottom)?a[1]:Math.min(Math.max(a[1],b.y+b.h*.65),bottom-16)
   bends=[[a[0],drop],[x,drop]]
  }
  const pts=[...lead,...bends,[bends.at(-1)[0],gap],[z[0],gap],...entry]
  connect(pts,radius,b.y+b.h*(i?.46:.3),n.y)
 })
 function figureEnd(i){return page(figures[i].closest("section")).y+page(figures[i].closest("section")).h}
 function tail(b){
  // краят: линията слиза към модела
  const m=page($(".e-stuff h2")),x=narrow?gutter:b.x+b.w*.5,y=b.y+b.h*.5,end=m.y-(narrow?26:44)
  connect([[x,y],[x,end],[narrow?W-edge:edge,end]],radius,y,m.y)
 }
 function connect(pts,r,y0,y1){
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=Math.min(...xs)-4,y=Math.min(...ys)-4,w=Math.max(...xs)-x+4,h=Math.max(...ys)-y+4
  const svg=make("svg",{class:"e-line",width:w,height:h,viewBox:`0 0 ${w} ${h}`,"aria-hidden":"true"});svg.style.left=x+"px";svg.style.top=y+"px"
  const el=make("path",{d:rounded(pts.map(p=>[p[0]-x,p[1]-y]),r)},svg);root.prepend(svg)
  parts.push({els:[{el,len:el.getTotalLength()}],y0,y1})
 }
 parts.forEach(p=>{p.total=p.els.reduce((s,e)=>s+e.len,0);p.now=-1;p.els.forEach(e=>{e.el.style.strokeDasharray=`${e.len} ${e.len+9}`})})
 draw(true)
}
let head=0,ready=0
function draw(force){
 const target=scrollY-(root.getBoundingClientRect().top+scrollY)+innerHeight*.66
 const goal=calm.matches?Infinity:target+(ready<1?-innerHeight*(1-ready):0)
 head=calm.matches||force&&!ready?goal:head+(goal-head)*.16
 if(!Number.isFinite(head))head=goal
 if(Math.abs(goal-head)<.6)head=goal
 for(const p of parts){
  const k=clamp((head-p.y0)/Math.max(1,p.y1-p.y0))
  if(k===p.now&&!force)continue
  p.now=k
  let left=k*p.total
  for(const e of p.els){const on=clamp(left,0,e.len);e.el.style.strokeDashoffset=String(e.len-on);e.el.style.opacity=on>.5?"1":"0";left-=on}
 }
 return head===goal&&ready>=1
}
let running=false,begun=0
function loop(t){
 if(!begun)begun=t
 ready=calm.matches?1:clamp((t-begun)/1500)
 running=!draw()
 if(running)requestAnimationFrame(loop)
}
const wake=()=>{if(!running){running=true;requestAnimationFrame(loop)}}
addEventListener("scroll",wake,{passive:true})
let timer=0
new ResizeObserver(()=>{if(Math.abs(root.scrollHeight-height)<2&&parts.length&&layout.w===root.clientWidth)return;clearTimeout(timer);timer=setTimeout(()=>{layout.w=root.clientWidth;layout();wake()},60)}).observe(root)
layout.w=root.clientWidth;layout();wake()
document.fonts?.ready.then(()=>{layout();wake()})
calm.addEventListener("change",()=>{layout();wake()})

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
 const line=k=>make("polyline",{points:plan.line[k].map(p=>`${p[0]},${-p[1]}`).join(" ")},svg)
 if(fl===1){line("hall");line("cross")}
 line("loop")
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
