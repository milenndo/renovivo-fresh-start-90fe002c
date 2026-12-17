import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {homes} from './homes.js'

const host=document.querySelector('#explore')
const q=new URLSearchParams(host.dataset.scroll==='true'?'':location.search)
const h=homes.find(t=>t.id===(q.get('home')||host.dataset.home))||homes[0]
const {rooms,openings,furniture,colors:C}=h
const $=sel=>host.querySelector(sel), all=sel=>[...host.querySelectorAll(sel)]
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
const rad=Math.PI/180
const num=n=>(Math.round(n*100)/100).toLocaleString('bg-BG')
const roomLabel=r=>r.title+' · '+num(r.area||r.w*r.d)+' м²'
const roomAt=(x,z)=>rooms.find(r=>x>=r.x&&x<=r.x+r.w&&z>=r.z&&z<=r.z+r.d)
const initRoom=rooms.find(r=>r.id===q.get('room'))||rooms.find(r=>r.id==='living')||rooms[0]
const dims=[...rooms,...(h.outdoor||[])]
const xmin=Math.min(...dims.map(r=>r.x)),zmin=Math.min(...dims.map(r=>r.z))
const xmax=Math.max(...dims.map(r=>r.x+r.w)),zmax=Math.max(...dims.map(r=>r.z+r.d))
const W=xmax-xmin,D=zmax-zmin,cx=xmin+W/2,cz=zmin+D/2,H=2.8
const phases=['План','Стени','Ел. и ВиК','Тавани','Подове','Мебели']
const roomOpts=rooms.map(r=>'<option value="'+r.id+'">'+roomLabel(r)+'</option>').join('')
host.innerHTML=`
 <div class="ev-top">
  <select aria-label="Изберете жилище" id="evHome">${homes.map(t=>'<option value="'+t.id+'">'+t.id+'  /  '+t.area+' м² · '+t.title+'</option>').join('')}</select>
  <div class="ev-switch"><button data-mode="plan">План</button><button data-mode="model">Модел</button><button data-mode="walk">Вътре</button></div>
  <div class="ev-tools"><button data-night>Вечер</button><button class="ev-icon" data-reset aria-label="Начален изглед" title="Начален изглед"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 10A8.3 8.3 0 1 1 5 17M4 3v7h7"/></svg></button><button class="ev-icon" data-full aria-label="Цял екран" title="Цял екран"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 9V2h7M15 2h7v7M22 15v7h-7M9 22H2v-7"/></svg></button></div>
 </div>
 <div class="ev-canvas" tabindex="0" role="region" aria-label="Интерактивен модел на жилището">
  <canvas aria-label="Триизмерен модел"></canvas>
  <svg class="ev-plan" aria-label="План на помещенията"></svg>
  <div class="ev-magnify"><button data-zoom="1" aria-label="Приближаване">+</button><button data-zoom="-1" aria-label="Отдалечаване">−</button></div>
  <div class="ev-move" hidden><button data-key="ArrowUp" aria-label="Напред">↑</button><button data-key="ArrowLeft" aria-label="Наляво">←</button><button data-key="ArrowDown" aria-label="Назад">↓</button><button data-key="ArrowRight" aria-label="Надясно">→</button></div>
  <div class="ev-focus" hidden></div>
 </div>
 <div class="ev-lights" hidden><span style="background:#c96e22"></span>Осветление<span style="background:#9e3b46"></span>Контакти<span style="background:#1b859c"></span>ВиК</div>
 <div class="ev-controls">
  <button class="ev-primary" data-play>Изграждане</button>
  <div class="ev-phases">${phases.map((s,i)=>'<button data-phase="'+i+'">'+s+'</button>').join('')}</div>
  <select aria-label="Влезте в стая" id="evRoom"><option value="">Изберете стая</option>${roomOpts}</select>
 </div>
 <div class="ev-bottom"><span aria-live="polite"></span><a href="/portfolio/apartment-${h.area}">Интериор · ${h.area} м²</a><a href="/metra?home=${h.id}">Вижте в Metra</a></div>
`
const panel=$('.ev-canvas'),canvas=$('canvas'),plan=$('.ev-plan')
if(host.dataset.scroll==='true')panel.inert=true
$('#evHome').value=h.id
$('#evHome').onchange=e=>location.assign('/model?home='+e.target.value)
const edges=new Map()
const coord=(axis,fixed,s)=>axis==='x'?[s,fixed]:[fixed,s]
function addEdge(axis,fixed,s,e){
 const id=axis+fixed.toFixed(3)
 if(!edges.has(id))edges.set(id,{axis,fixed,ranges:[],cuts:[]})
 edges.get(id).ranges.push([s,e])
}
for(const {x,z,w,d} of rooms){
 for(const a of [z,z+d])addEdge('x',a,x,x+w)
 for(const a of [x,x+w])addEdge('z',a,z,z+d)
}
const solids=[],barriers=[]
for(const o of openings){
 const fixed=o.axis==='x'?o.z:o.x
 const line=edges.get(o.axis+fixed.toFixed(3))
 if(line)line.cuts.push([o[o.axis]-o.w/2,o[o.axis]+o.w/2,o.kind])
}
for(const {axis,fixed,ranges,cuts} of edges.values()){
 const pts=[...new Set([...ranges,...cuts].flatMap(([s,e])=>[s,e]).map(x=>+x.toFixed(4)))].sort((a,b)=>a-b)
 for(let i=1;i<pts.length;i++){
  const a=pts[i-1],b=pts[i],middle=(a+b)/2
  const contains=([s,e])=>s<middle&&middle<e
  const count=ranges.filter(contains).length
  if(!count||b-a<.004)continue
  const opening=cuts.find(contains)
  const [x,z]=coord(axis,fixed,middle)
  const wall={x,z,w:axis==='x'?b-a:.14,d:axis==='z'?b-a:.14,axis}
  if(!opening)solids.push(wall)
  if(!opening||count===1||opening[2]==='window')barriers.push(wall)

 }
}
const rect=({x,z,w,d},fill,extras='')=>`<rect x="${x}" y="${z}" width="${w}" height="${d}" fill="${fill}" ${extras}/>`
const centered=(o,fill,extras='')=>rect({...o,x:o.x-o.w/2,z:o.z-o.d/2},fill,extras)
const wet=r=>/^(bath|laundry|wc)/.test(r.id)
function drawPlan(){
 const edge=Math.max(W,D)*.05
 plan.setAttribute('viewBox',[xmin-edge,zmin-edge,W+2*edge,D+2*edge].join(' '))
 const regions=rooms.map(r=>`<g role="button" aria-label="Влезте в ${r.title}" tabindex="0" data-room="${r.id}">${rect(r,wet(r)?'#d8e0de':'#fbfaf6','stroke="#999488" stroke-width=".023"')}</g>`)
 const outdoor=(h.outdoor||[]).map(o=>rect(o,o.kind==='pool'?'#9dbbc3':o.kind==='garden'?'#b6c3ac':'#dfd1c0'))
 const furniturePlan=furniture.map(f=>{
  const {kind:k,x,z,w,d}=f
  const pad=(u,v,a,b,rx=.034)=>centered({x:u,z:v,w:a,d:b},'#f5f2eb','rx="'+rx+'"')
  let detail=''
  if(k==='bed')detail=pad(-w*.237,-d*.31,w*.427,d*.23,.088)+pad(w*.237,-d*.31,w*.427,d*.23,.088)+pad(0,d*.15,w-.076,d*.64)
  if(['sofa','armchair','bench','chair'].includes(k))detail=pad(0,d*.08,w*.82,d*.74,.051)
  if(['sink','basin','bath','toilet'].includes(k))detail=pad(0,0,w*.72,d*.71,.095)
  if(k==='stove')for(const a of [-1,1])for(const b of [-1,1])detail+=pad(a*w*.21,b*d*.21,w*.29,w*.29,w*.15)
  if(k==='shower')detail='<path d="M'+[-w/2,-d/2]+'l'+[w,d]+'m'+[-w,0]+'l'+[w,-d]+'"/>'
  const body=centered({w,d,x:0,z:0},k==='plant'?'#91a388':'#e5ded2','rx="'+(['roundTable','plant'].includes(k)?w/2:.065)+'"')
  return '<g stroke="#887e70" stroke-width=".023" transform="translate('+x+' '+z+') rotate('+(-f.r||0)+')">'+body+detail+'</g>'
 })
 const labels=rooms.map((r,i)=>{
  const x=r.x+r.w/2,z=r.z+r.d/2,size=Math.min(Math.max(W,D)*.028,Math.min(r.w,r.d)*.43)
  return `<circle cx="${x}" cy="${z}" r="${size}" fill="#38382f"/><text x="${x}" y="${z+size*.36}" text-anchor="middle" fill="#ffffff" font-size="${size}">${String(i+1).padStart(2,'0')}</text>`
 })
 const sills=openings.filter(o=>['window','french'].includes(o.kind)).map(o=>centered({...o,w:o.axis==='x'?o.w:.08,d:o.axis==='z'?o.w:.08},'#7698a3'))
 plan.innerHTML=outdoor.join('')+regions.join('')+'<g pointer-events="none">'+[...furniturePlan,...solids.map(o=>centered(o,'#38382f')),...sills,...labels].join('')+'</g>'
 $('#evRoom').innerHTML='<option value="">Изберете стая</option>'+rooms.map((r,i)=>'<option value="'+r.id+'">'+String(i+1).padStart(2,'0')+' · '+roomLabel(r)+'</option>').join('')
}
drawPlan()
const clamp01=v=>clamp(v,0,1)
let renderer,world,cam,sun,sky,roof,shell,service,finished,frame,furn,deck,lighting,outside,grade,evening=false
let mode='plan',phase=0,progress=0,auto=0,preAuto=0,nowR=initRoom
let angle=.38,elevation=.98,zoom=1,yaw=0,pitch=-.07,px=0,pz=0,target=null,scheduled=0,clock=0
let lamps=[],glow=[],blocks=[]
const pointer=new Set()
const can3D=!!canvas.getContext('webgl2',{alpha:true,antialias:true})
const vec=(x,y,z)=>new T.Vector3(x,y,z)
const rectDist=(x,z,o)=>Math.hypot(Math.max(0,Math.abs(x-o.x)-o.w/2),Math.max(0,Math.abs(z-o.z)-o.d/2))
const group=()=>{const g=new T.Group();world.add(g);return g}
function build(){
 renderer=new T.WebGLRenderer({antialias:true,canvas,alpha:true})
 renderer.setPixelRatio(Math.min(1.7,devicePixelRatio))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 world=new T.Scene()
 cam=new T.PerspectiveCamera(42,1,.04,180)
 sky=new T.HemisphereLight('#fff8e9','#d5cbc2',1.8)
 sun=new T.DirectionalLight('#fff0d6',2.2)
 sun.position.set(cx-6,16,cz+8)
 const s=Math.max(W,D)*.8
 sun.target.position.set(cx,0,cz)
 Object.assign(sun.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:.5,far:65})
 sun.shadow.mapSize.set(1536,1536)
 sun.shadow.bias=-.0002;sun.shadow.normalBias=.018;sun.shadow.radius=3
 sun.castShadow=true
 world.add(sky,sun,sun.target)
 roof=group();shell=group();service=group();finished=group();frame=group();furn=group()
 deck=group();lighting=group();outside=group();grade=group()
 const merged=new Map(),paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.78})
 const emission=new T.MeshBasicMaterial({vertexColors:true})
 const glass=new T.MeshStandardMaterial({color:'#aacbd6',transparent:true,opacity:.18,depthWrite:false})
 function add(parent,geo,x,y,z,color,mat=paint,rot=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.rotateY(rot);geo.translate(x,y,z)
  const c=new T.Color(color)
  const count=geo.attributes.position.count,buffer=new Float32Array(count*3)
  for(let n=0;n<count;n++)c.toArray(buffer,n*3)
  geo.setAttribute('color',new T.BufferAttribute(buffer,3))
  if(!merged.has(parent))merged.set(parent,new Map())
  const map=merged.get(parent)
  if(!map.has(mat))map.set(mat,[])
  map.get(mat).push(geo)
 }
 function box(g,x,y,z,w,t,d,c,r=0,m=paint){
  const geom=r?new RoundedBoxGeometry(w,t,d,1,Math.min(w/2,t/2,d/2,r)):new T.BoxGeometry(w,t,d)
  add(g,geom,x,y,z,c,m)
 }
 const cyl=(g,x,y,z,r,t,c,rt=r,m=paint)=>add(g,new T.CylinderGeometry(rt,r,t,18),x,y,z,c,m)
 const pipe=(x,y,z,a,b,d,color)=>{
  const start=vec(x,y,z),end=vec(a,b,d),dir=end.clone().sub(start),mid=start.lerp(end,.5)
  if(dir.length()<.001)return
  const tube=new T.CylinderGeometry(.032,.032,dir.length()+.01,8)
  tube.applyQuaternion(new T.Quaternion().setFromUnitVectors(vec(0,1,0),dir.normalize()))
  add(service,tube,mid.x,mid.y,mid.z,color)
 }
 const ink='#332e27', linen='#f5efe5', white='#fdfcf8', brass='#a38455'
 const {wood,wall,stone,fabric,accent,floor}=C

 const seed=Number(h.id)
 let rng=seed
 const rand=()=>{rng=(rng*1664525+1013904223)>>>0;return rng/4294967296}
 for(const r of rooms){
  const x=r.x+r.w/2,z=r.z+r.d/2,w=r.w,d=r.d
  box(grade,x,-.18,z,w,.3,d,'#afa89e')
  box(roof,x,H+.05,z,w,.11,d,linen)
  const spacing=wet(r)?.68:.205,count=Math.ceil(w/spacing),dx=w/count
  for(let i=0;i<count;i++){
   const n=wet(r)?Math.ceil(d/.7):1
   for(let j=0;j<n;j++){
    const c=new T.Color(wet(r)?stone:floor).multiplyScalar(.89+rand()*.16)
    box(deck,r.x+dx*(i+.5),-.014,r.z+(j+.5)*d/n,dx-.003,.029,d/n-.003,c)
   }
  }
  for(let i=.28;i<w-.18;i+=.57)box(frame,r.x+i,H-.08,z,.045,.055,d,'#767976')
  for(let j=.24;j<d-.18;j+=1.1)box(frame,x,H-.035,r.z+j,w,.038,.045,'#767976')
  // Symbolic service drops terminate at uninterrupted sections of each room wall.
  const sides=[]
  for(const a of solids){
   const horizontal=a.axis==='x'
   const sameWall=horizontal?Math.abs(a.z-r.z)<.001||Math.abs(a.z-r.z-d)<.001:Math.abs(a.x-r.x)<.001||Math.abs(a.x-r.x-w)<.001
   const inRange=horizontal?a.x>r.x&&a.x<r.x+w:a.z>r.z&&a.z<r.z+d
   const span=horizontal?a.w:a.d
   if(!sameWall||!inRange||span<.42)continue
   const i=a.x+(horizontal?0:Math.sign(x-a.x)*.112)
   const j=a.z+(horizontal?Math.sign(z-a.z)*.112:0)
   const doorDist=Math.min(100,...openings.filter(o=>['door','entry','open'].includes(o.kind)).map(o=>Math.hypot(i-o.x,j-o.z)))
   sides.push({i,j,span,doorDist,horizontal})
  }
  const route=({i,j,horizontal},y,end,color)=>{
   const a=horizontal?x:i,b=horizontal?j:z
   pipe(x,y,z,a,y,b,color)
   pipe(a,y,b,i,y,j,color)
   pipe(i,y,j,i,end,j,color)
   box(service,i,end,j,horizontal?.166:.07,.13,horizontal?.07:.166,color)
  }
  const luz='#e58827'
  const first=sides.sort((a,b)=>a.doorDist-b.doorDist).shift()
  if(first)route(first,H-.28,1.1,luz)
  cyl(service,x,H-.28,z,.105,.065,luz)
  if(!wet(r)){
   const sockets=sides.sort((a,b)=>b.span-a.span).slice(0,r.w*r.d>18?2:1)
   for(const socket of sockets)route(socket,H-.18,.31,'#af4053')
  }
  const lj=new T.Mesh(new T.CylinderGeometry(.10,.10,.043,18),new T.MeshBasicMaterial({color:white}))
  lj.position.set(x,H-.03,z);roof.add(lj);glow.push(lj.material)
 }
 for(const o of solids){
  box(shell,o.x,H/2,o.z,o.w,H,o.d,wall)
  box(finished,o.x,.055,o.z,o.w+.017,.11,o.d+.017,wood)
 }
 for(const o of openings){
  const {x,z,w,kind}=o
  function section(s,y,width,height,depth,c,m=paint){
   const [u,v]=coord(o.axis,o.axis==='x'?z:x,o[o.axis]+s)
   box(shell,u,y,v,o.axis==='x'?width:depth,height,o.axis==='x'?depth:width,c,0,m)
  }
  const glazed=['french','window'].includes(kind), top=glazed?2.54:2.27,bottom=kind==='window'?.68:0
  if(kind==='open')continue
  section(0,(top+H)/2,w,H-top,.14,wall)
  if(bottom)section(0,bottom/2,w,bottom,.14,wall)
  if(glazed||kind==='entry')section(0,(top+bottom)/2,w,top-bottom,.045,glazed?white:wood,glazed?glass:paint)
  const color=glazed?ink:wood
  const steps=glazed?Math.ceil(w/1.26):1
  for(let i=0;i<=steps;i++)section(-w/2+i*w/steps,(top+bottom)/2,.046,top-bottom,.153,color)
  section(0,top-.022,w,.046,.16,color)
  if(glazed)section(0,bottom+.025,w,.05,.16,color)
  if(kind==='entry')section(-w*.32,1.15,.036,.64,.14,ink)
 }
 const tex=document.createElement('canvas');tex.width=tex.height=128
 const ctx=tex.getContext('2d')
 const grad=ctx.createRadialGradient(64,64,4,64,64,64)
 grad.addColorStop(0,'#1c130d99');grad.addColorStop(.58,'#1c130d50');grad.addColorStop(1,'#1c130d00')
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
 const shade=new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(tex),depthWrite:false})
 function tree(g,x,z,width,height,flowerpot){
  if(flowerpot)cyl(g,x,height*.14,z,width*.24,height*.28,stone,width*.29)
  cyl(g,x,height*.38,z,width*.05,height*.71,wood,width*.026)
  for(let n=0;n<12;n++){
   const a=n*2.39,y=height*(.45+n*.042)
   const leaf=new T.IcosahedronGeometry(1,0)
   leaf.scale(width*.085,width*.31,width*.15);leaf.rotateZ(.75);leaf.rotateY(a)
   add(g,leaf,x-Math.cos(a)*width*.18,y,z+Math.sin(a)*width*.18,n%2?'#526245':'#78865f')
  }
 }
 for(const v of h.outdoor||[]){
  const x=v.x+v.w/2,z=v.z+v.d/2
  box(outside,x,v.kind==='pool'?-.087:-.105,z,v.w,.19,v.d,v.kind==='pool'?'#699da3':v.kind==='garden'?'#88946a':'#d0c3b2')
  if(v.kind==='garden'){
   const pool=h.outdoor.find(t=>t.kind==='pool')
   tree(outside,pool?v.x+v.w*.77:x,z,Math.min(v.w,v.d)*.43,3.8,false)
   for(let i=0;i<32;i++){
    const a=x+(rand()-.5)*v.w*.8,b=z+(rand()-.5)*v.d*.8
    if(pool&&a>pool.x-.4&&a<pool.x+pool.w+.4&&b>pool.z-.4&&b<pool.z+pool.d+.4)continue
    add(outside,new T.IcosahedronGeometry(.2+rand()*.16,0),a,.04,b,'#718063')
   }
  }
  if(v.kind==='terrace'){
   for(let i=1;i<v.w/.67;i++)box(outside,v.x+i*.67,-.009,z,.012,.004,v.d,'#b09f8b')
   for(let i=1;i<v.d/.67;i++)box(outside,x,-.009,v.z+i*.67,v.w,.004,.012,'#b09f8b')
  }
 }
 for(const f of furniture){
  const {kind:k,x,z,w,d,r=0}=f
  const g=new T.Group();g.rotation.y=r*rad;g.position.set(x,0,z);furn.add(g)
  const side=Math.abs(r%180)===90
  if(k!=='shower')blocks.push({x,z,w:side?d:w,d:side?w:d})
  const b=(u,y,v,a,t,l,c,round=0,m)=>box(g,u,y,v,a,t,l,c,round,m)
  const c=(u,y,v,r,t,color,top,mat)=>cyl(g,u,y,v,r,t,color,top,mat)
  const legs=(y,l=.035)=>{
   for(const a of [-1,1])for(const e of [-1,1])b(a*w*.41,y/2,e*d*.38,l,y,l,wood)
  }
  const ao=new T.PlaneGeometry(w*1.6,d*1.6).rotateX(-Math.PI/2)
  add(g,ao,0,.005,0,white,shade)
  if(['sink','washer','shower','basin','toilet','bath'].includes(k)){
   const room=rooms.find(t=>t.id===f.room)||roomAt(x,z)
   const y=k==='shower'?2.08:k==='toilet'?.55:.87
   const i=x-Math.sin(g.rotation.y)*(d/2-.06),j=z-Math.cos(g.rotation.y)*(d/2-.06)
   pipe(i,.09,j,i,y,j,'#1b859c')
   pipe(i,.09,j,room.x+.18,.09,j,'#1b859c')
   pipe(room.x+.18,.09,j,room.x+.18,.09,room.z+.18,'#1b859c')
   cyl(service,i,y,j,.072,.16,'#1b859c')
  }
  if(k==='plant')tree(g,0,0,Math.min(w,d),1.6,true)
  else if(['sofa','armchair','bench'].includes(k)){
   const arms=k!=='bench',tint=k==='armchair'?accent:fabric
   b(0,.19,0,w,.26,d,tint,.065)
   b(0,.55,-d*.38,w,.56,d*.23,tint,.09)
   const n=Math.max(1,Math.round(w/.89))
   for(let i=0;i<n;i++){
    const t=w-(arms?.31:.04),u=t*((i+.5)/n-.5)
    b(u,.38,d*.095,t/n-.01,.18,d*.79,tint,.068)
    b(u,.62,-d*.215,t/n-.025,.39,d*.21,tint,.073)
   }
   if(arms)for(const e of [-1,1])b(e*(w/2-.078),.43,0,.165,.49,d,tint,.063)
   if(k==='sofa'){
    // Hang an abstract diptych only when there is a solid wall behind the sofa.
    const ax=Math.sin(g.rotation.y),az=Math.cos(g.rotation.y)
    const gap=d/2+.102
    const against=[-.24,0,.24].every(e=>solids.some(o=>rectDist(x+az*e*w-ax*gap,z-ax*e*w-az*gap,o)<.079))
    if(against)for(const side of [-1,1]){
     const u=w*.15*side
     b(u,1.58,-d/2-.009,w*.27,.79,.023,wood)
     b(u,1.58,-d/2+.007,w*.25,.74,.012,linen)
     b(u,1.55,-d/2+.017,w*.19,.45,.012,side===1?accent:stone)
     add(g,new T.CircleGeometry(w*.064,24),u,1.68,-d/2+.025,side===1?stone:accent)
    }
   }
   if(w>1.3)for(const e of [-1,1])b(e*(w/2-.42),.63,-d*.07,.39,.33,.2,e===1?linen:accent,.09)
  }
  else if(k==='bed'){
   b(0,.22,0,w,.34,d,wood,.04)
   b(0,.49,-d*.46,w,.97,.11,wood,.035)
   b(0,.455,.045,w-.03,.22,d-.12,linen,.06)
   b(0,.56,d*.151,w-.01,.105,d*.68,white,.05)
   b(0,.635,d*.285,w,.054,d*.18,accent,.022)
   for(const e of [-1,1])b(e*w*.234,.62,-d*.292,w*.435,.126,.42,white,.063)
  }
  else if(k==='chair'){
   legs(.42);b(0,.45,0,w,.076,d,fabric,.035);b(0,.63,-d*.44,w,.43,.06,wood,.027)
  }
  else if(['table','desk','coffee','roundTable'].includes(k)){
   const ht=k==='coffee'?.38:.75,tint=k==='coffee'?stone:wood
   if(k==='roundTable'){c(0,ht-.03,0,w/2,.065,wood);c(0,ht/2,0,w*.21,ht,wood,w*.136)}
   else{b(0,ht-.03,0,w,.065,d,tint,.031);legs(ht-.05,k==='desk'?.04:.076)}
   if(k!=='desk'){
    c(0,ht+.08,0,.079,.153,accent,.045)
    c(0,ht+.197,0,.04,.08,accent)
   }
   if(k==='roundTable'||k==='table'){
    const fixture=w>1.5
    b(0,2.4,0,.014,.8,.014,ink)
    if(fixture)b(0,2,0,w*.7,.056,.076,brass)
    else c(0,2,0,.215,.19,stone,.075)
    b(0,fixture?1.965:1.9,0,fixture?w*.69:.24,.02,.065,'#fff0c1',0,emission)
    pipe(x,H-.28,z,x,2,z,'#e58827')
    const room=roomAt(x,z)
    if(room){
     pipe(x,H-.28,z,room.x+room.w/2,H-.28,z,'#e58827')
     pipe(room.x+room.w/2,H-.28,z,room.x+room.w/2,H-.28,room.z+room.d/2,'#e58827')
    }
   }
   if(k==='coffee')b(0,.008,0,w*1.6,.01,d*1.72,'#e5d6be')
  }
  else if(k==='wardrobe'||k==='fridge'){
   const ht=k==='fridge'?2.19:2.59,n=Math.ceil(w/.6)
   b(0,ht/2,0,w,ht,d,wood)
   for(let i=0;i<n;i++){
    const x=(i+.5)*w/n-w/2
    b(x,ht/2,d/2,w/n-.013,ht-.04,.035,k==='fridge'?stone:wood)
    b(x-w/n*.32,1.14,d/2+.033,.018,.39,.02,brass)
   }
  }
  else if(k==='tv'){
   b(0,.26,0,w,.39,d,wood);b(0,1.16,-d*.28,w*.86,Math.min(1.09,w*.48),.05,'#1f2221',.018)
  }
  else if(k==='shower'){
   b(0,.024,0,w,.036,d,stone)
   b(-w*.45,1.02,0,.016,2.03,d,white,0,glass)
   b(0,1.37,-d*.42,.023,1.63,.023,brass)
   b(0,2.18,-d*.24,.021,.022,d*.37,brass)
   c(0,2.154,-d*.075,.13,.025,brass)
   b(0,.049,-d*.38,w*.64,.01,.045,ink)
  }
  else if(k==='toilet'||k==='bath'){
   const ht=k==='bath'?.49:.43
   b(0,ht/2,0,w,ht,d,white,.15)
   b(0,ht,0,w*.78,.022,d*.72,'#c7cecb',.01)
   if(k==='toilet')b(0,.55,-d*.4,w,.44,d*.2,white,.045)
  }
  else{
   b(0,.439,0,w-.017,.84,d,k==='washer'?white:wood)
   b(0,.878,0,w,.06,d+.022,stone)
   if(k==='sink'||k==='basin'){
    b(0,.904,.046,w*.72,.034,d*.56,k==='sink'?ink:linen,.013)
    c(0,1.028,-d*.3,.014,.25,brass);b(0,1.15,-d*.18,.023,.023,d*.26,brass)
   }
   if(k==='stove'){
    b(0,.918,0,w*.88,.018,d*.8,ink)
    for(const a of [-1,1])for(const t of [-1,1])c(w*a*.21,.931,d*t*.18,.079,.008,'#564e45')
   }
   if(k==='washer'){
    add(g,new T.CylinderGeometry(.19,.19,.04,24).rotateX(Math.PI/2),0,.41,d/2,ink)
   }
   if(['counter','sink','stove'].includes(k))b(0,2.04,-d*.22,w-.012,.89,d*.55,linen)
   if(k==='basin')b(0,1.59,-d*.42,w*.83,.81,.032,'#abbbb9',.013)
  }
 }
 // Surrounding landscape is visible from within only.
 for(let i=0;i<48;i++){
  const a=i/48*Math.PI*2
  const ring=Math.max(W,D)*.8+9+rand()*5
  const x=cx+Math.sin(a),z=cz+Math.cos(a)
  const pos=scale=>[cx+(x-cx)*scale,cz+(z-cz)*scale]
  const [u,v]=pos(ring)
  const [q,t]=pos(48)
  const hill=new T.IcosahedronGeometry(1,1)
  hill.scale(9+rand()*7,4+rand()*8,8)
  add(roof,hill,q,-1,t,i%2?'#96acb1':'#a4b8bb')
  const size=1.36+rand()*1.75
  cyl(roof,u,size*.44,v,.105,size,wood,.054)
  const crown=new T.IcosahedronGeometry(1,1)
  crown.scale(size*.68,size*.92,size*.74)
  add(roof,crown,u,size*1.16,v,['#849365','#677859','#879c76'][i%3])
 }
 for(const [parent,map] of merged){
  for(const [mat,geos] of map){
   const geo=mergeGeometries(geos)
   for(const g of geos)g.dispose()
   const mesh=new T.Mesh(geo,mat)
   mesh.receiveShadow=mat===paint
   mesh.castShadow=mat===paint&&parent!==roof
   parent.add(mesh)
  }
 }
 for(let i=0;i<3;i++){const light=new T.PointLight('#ffd495',0,6,1.3);lighting.add(light);lamps.push(light)}
 const dome=new T.SphereGeometry(76,36,22)
 const atmosphere=new T.MeshBasicMaterial({color:'#e4ecf1',side:T.BackSide})
 const skySphere=new T.Mesh(dome,atmosphere);skySphere.position.set(cx,0,cz);roof.add(skySphere)
 const lawn=new T.Mesh(new T.PlaneGeometry(125,125).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:'#90977f'}))
 lawn.position.set(cx,-.54,cz);roof.add(lawn)
 renderer.shadowMap.needsUpdate=true
 resize()
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const smooth=t=>t*t*(3-2*t)
const info=$('.ev-bottom span')
const defaults=['Изберете номер от плана, за да влезете в стая.','Преградите оформят стаите, отворите и проходите.','Условни трасета в демонстрационния модел. Схемата не служи за монтаж.','Вижте как конструкцията на тавана следва разпределението.','Подовете и преходите свързват помещенията.','Плъзнете за завъртане или изберете стая от модела.']
let fly=0,flight=null,shadowProgress=-1,inside=false
function refresh(){
 const walk=mode==='walk',flat=mode==='plan'
 host.classList.toggle('night',evening&&!flat)
 host.dataset.mode=mode
 plan.style.display=flat?'block':'none'
 canvas.hidden=flat
 $('.ev-move').hidden=!walk
 $('.ev-magnify').hidden=flat||walk
 $('.ev-focus').hidden=flat
 $('.ev-focus').textContent=walk?roomLabel(nowR):phase+' / '+phases[phase]
 $('.ev-lights').hidden=phase!==2
 $('[data-night]').textContent=evening?'Ден':'Вечер'
 $('[data-night]').disabled=flat
 $('[data-play]').textContent=auto?'Спрете':'Изграждане'
 $('[data-play]').classList.toggle('playing',!!auto)
 $('#evRoom').value=walk?nowR.id:''
 all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)))
 all('[data-phase]').forEach(b=>{if(+b.dataset.phase===phase)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
 info.textContent=can3D?walk?'Плъзнете за оглед. Използвайте стрелките или посочете място на пода.':defaults[phase]:'За триизмерния изглед активирайте WebGL 2 в браузъра.'
}
const free=(x,z)=>roomAt(x,z)&&!barriers.some(b=>rectDist(x,z,b)<.14)&&!blocks.some(b=>rectDist(x,z,b)<.115)
function positionFor(r){
 const x=r.x+r.w/2,z=r.z+r.d/2
 let best=-Infinity,choice
 for(let i=1;i<12;i++)for(let j=1;j<12;j++){
  const a=r.x+r.w*i/12,b=r.z+r.d*j/12
  if(!free(a,b))continue
  const gap=Math.min(...barriers.map(m=>rectDist(a,b,m)),...blocks.map(m=>rectDist(a,b,m)))
  const score=Math.min(gap,.60)+Math.hypot(a-x,b-z)*.34+(b-z)*.09
  if(score>best){best=score;choice=[a,b]}
 }
 const [a,b]=choice||[x,z]
 return {x:a,z:b,yaw:Math.atan2(a-x,b-z)}
}
function enter(room,animate=false){
 nowR=room
 const a=positionFor(room)
 px=a.x;pz=a.z;yaw=a.yaw;pitch=-.17
 fly=animate&&!reduced.matches?performance.now():0
 flight=fly?{position:cam.position.clone(),orientation:cam.quaternion.clone(),fov:cam.fov}:null
}
function change(n,room=nowR,animate=false,keepAuto=false){
 if(!keepAuto)auto=0
 if(!can3D)n=0
 const oldPhase=phase
 phase=Math.min(5,n)
 mode=n===6?'walk':n===0?'plan':'model'
 target=null;fly=0;pointer.clear()
 if(n&&!renderer)build()
 if(n===6)enter(room,animate)
 if(n===0)progress=0
 if(oldPhase===0&&n>1||n===6||reduced.matches)progress=phase
 refresh()
 if(renderer){
  renderer.shadowMap.needsUpdate=true
  resize()
 }
 wake()
}
function resize(){
 if(!renderer||mode==='plan')return
 const w=panel.clientWidth,d=panel.clientHeight
 if(!w||!d)return
 renderer.setSize(w,d,false)
 cam.aspect=w/d
 wake()
}
function show(t){
 const walk=mode==='walk',cut=walk&&(!fly||t-fly>=880)
 if(!walk){
  const co=Math.cos(angle),si=Math.sin(angle)
  const spanX=Math.abs(co)*W+Math.abs(si)*D,spanZ=Math.abs(si)*W+Math.abs(co)*D
  const spanY=spanZ*Math.sin(elevation)+H*Math.cos(elevation)
  cam.fov=27
  const distance=(Math.max(spanX/cam.aspect,spanY)*.525/Math.tan(cam.fov*rad/2)+spanZ*Math.cos(elevation)*.35)/zoom
  cam.position.set(cx+distance*Math.cos(elevation)*si,H*.42+distance*Math.sin(elevation),cz+distance*Math.cos(elevation)*co)
  cam.lookAt(cx,H*.42,cz)
 }else{
  cam.position.set(px,1.56,pz)
  cam.lookAt(px-Math.sin(yaw),1.56+Math.tan(pitch),pz-Math.cos(yaw))
  cam.fov=cam.aspect<1?79:68
  if(fly){
   const f=smooth(clamp01((t-fly)/1230))
   cam.position.lerp(flight.position,1-f)
   cam.quaternion.slerp(flight.orientation,1-f)
   cam.fov=flight.fov*(1-f)+cam.fov*f
   if(f>=1)fly=0
  }
 }
 cam.updateProjectionMatrix()
 // A low cut plane reveals rooms when viewed from above.
 const height=smooth(clamp01(progress))
 shell.scale.y=Math.max(.001,height*(walk?1:1-.41*clamp01(progress-4)))
 shell.visible=height>.01
 service.visible=progress>1.13&&progress<3.75
 service.scale.y=Math.max(.001,clamp01(progress-1))
 frame.visible=progress>2.12&&progress<3.85
 frame.position.y=(1-clamp01(progress-2))*.73
 roof.visible=cut
 deck.visible=progress>3.32
 deck.position.y=(clamp01(progress-3)-1)*.025
 finished.visible=progress>=4
 furn.visible=progress>4.01
 furn.scale.y=Math.max(.0001,smooth(clamp01(progress-4)))
 if(shadowProgress!==progress||inside!==cut){
  renderer.shadowMap.needsUpdate=true;shadowProgress=progress;inside=cut
 }
 sun.intensity=evening?.2:cut?1.4:2.1
 sun.color.set(evening?'#bccfe7':'#fff3dc')
 sky.color.set(evening?'#dce1ff':'#fff8ed')
 sky.intensity=evening?.69:cut?2.16:1.75
 roof.children.find(m=>m.geometry?.type==='SphereGeometry').material.color.set(evening?'#344459':'#e2edf0')
 const near=walk?[...rooms].sort((a,b)=>(a===nowR?-1:b===nowR?1:Math.hypot(a.x+a.w/2-px,a.z+a.d/2-pz)-Math.hypot(b.x+b.w/2-px,b.z+b.d/2-pz))):[initRoom,...rooms.filter(r=>r!==initRoom).sort((a,b)=>b.w*b.d-a.w*a.d)]
 lamps.forEach((lamp,i)=>{
  const r=near[i]
  if(!r)return
  lamp.position.set(r.x+r.w/2,2.38,r.z+r.d/2)
  lamp.intensity=evening?(walk?9:15):cut?1.8:0
 })
 glow.forEach(m=>m.color.set(evening?'#ffcd79':'#fff8ed'))
 renderer.render(world,cam)
}
function shift(dx,dz){
 const x=px,z=pz
 if(free(x+dx,z))px=x+dx
 if(free(px,z+dz))pz=z+dz
 const r=roomAt(px,pz)
 if(r&&nowR!==r){nowR=r;refresh()}
 return x!==px||z!==pz
}
function step(dt){
 if(mode!=='walk'||fly)return
 const down=(a,b)=>Number(pointer.has(a)||pointer.has(b))
 const x=down('ArrowRight','KeyD')-down('ArrowLeft','KeyA'),z=down('ArrowUp','KeyW')-down('ArrowDown','KeyS')
 if(x||z){
  target=null
  const a=Math.sin(yaw),b=Math.cos(yaw)
  const step=1.5*dt/Math.hypot(x,z)
  shift((x*b-z*a)*step,(-x*a-z*b)*step)
 }else if(target){
  const x=target.x-px,z=target.z-pz,len=Math.hypot(x,z)
  if(len<.08||!shift(x*dt*1.52/len,z*dt*1.52/len))target=null
 }
}
function wake(){if(!scheduled)scheduled=requestAnimationFrame(tick)}
function tick(t){
 scheduled=0
 const dt=clamp((t-clock)/1000,0,.048);clock=t
 if(auto){
  const n=clamp(Math.floor((t-auto)/1850),0,6)
  if(n!==preAuto){preAuto=n;change(n,initRoom,n===6,n<6)}
 }
 const delta=phase-progress
 if(Math.abs(delta)<.002)progress=phase
 else progress+=clamp(delta,-1,1)*Math.min(.33,dt*7)
 if(mode!=='plan'){
  step(dt)
  show(t)
 }
 if(auto||phase!==progress||fly||pointer.size||target)wake()
}
function point(ev){
 const bounds=canvas.getBoundingClientRect()
 const ndc=new T.Vector2((ev.clientX-bounds.left)/bounds.width*2-1,1-(ev.clientY-bounds.top)/bounds.height*2)
 const ray=new T.Raycaster();ray.setFromCamera(ndc,cam)
 const p=ray.ray.intersectPlane(new T.Plane(vec(0,1,0),0),new T.Vector3())
 if(!p)return
 const r=roomAt(p.x,p.z)
 if(mode==='model'&&r){change(6,r,true);panel.focus({preventScroll:true})}
 else if(mode==='walk'&&r&&free(p.x,p.z)){
  target=p;wake()
 }
}
let drag=null
canvas.onpointerdown=e=>{
 if(fly||e.button!==0)return
 canvas.setPointerCapture(e.pointerId)
 drag={x:e.clientX,y:e.clientY,yaw,pitch,angle,elevation,id:e.pointerId}
 target=null
}
canvas.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(mode==='walk'){yaw=drag.yaw+dx*.006;pitch=clamp(drag.pitch+dy*.004,-1.02,1.04)}
 else{angle=drag.angle-dx*.006;elevation=clamp(drag.elevation+dy*.005,.26,1.54)}
 wake()
}
canvas.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return
 if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)point(e)
 drag=null
}
canvas.onlostpointercapture=()=>drag=null
for(const button of all('[data-key]')){
 button.onpointerdown=e=>{
  e.preventDefault()
  button.setPointerCapture(e.pointerId)
  pointer.add(button.dataset.key);wake()
 }
 button.onlostpointercapture=()=>pointer.delete(button.dataset.key)
 button.onclick=e=>{
  if(e.detail!==0||mode!=='walk'||fly)return
  pointer.add(button.dataset.key);step(.18);pointer.delete(button.dataset.key);wake()
 }
}
host.addEventListener('keydown',e=>{
 if(e.target===panel&&mode==='model'&&/^Arrow(Left|Right|Down|Up)$/.test(e.code)){
  e.preventDefault()
  angle+=e.code==='ArrowRight'?.13:e.code==='ArrowLeft'?-.13:0
  elevation=clamp(elevation+(e.code==='ArrowUp'?.09:e.code==='ArrowDown'?-.09:0),.26,1.54)
  wake()
 }
 if(mode==='walk'&&e.target.tagName!=='SELECT' &&/^(Arrow(Left|Right|Down|Up)|Key[WASD])$/.test(e.code)){
  e.preventDefault();pointer.add(e.code);wake()
 }
})
addEventListener('keyup',e=>pointer.delete(e.code))
addEventListener('blur',()=>pointer.clear())
function reset(){angle=.38;elevation=.98;zoom=1;evening=false}
$('[data-reset]').onclick=()=>{reset();change(5,initRoom)}
$('[data-play]').onclick=()=>{
 if(auto){auto=0;refresh();return}
 reset();preAuto=0;auto=performance.now();change(0,initRoom,false,true)
}
$('[data-night]').onclick=()=>{evening=!evening;refresh();wake()}
const full=$('[data-full]')
if(!document.fullscreenEnabled||!host.requestFullscreen)full.hidden=true
else full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await host.requestFullscreen()}catch{full.hidden=true}}
for(const b of all('[data-zoom]'))b.onclick=()=>{zoom=clamp(zoom*Math.pow(1.23,+b.dataset.zoom),.64,3.8);wake()}
for(const b of all('[data-mode]'))b.onclick=()=>change({plan:0,model:5,walk:6}[b.dataset.mode],nowR,mode==='model')
for(const b of all('[data-phase]'))b.onclick=()=>change(+b.dataset.phase)
function goRoom(id){
 const r=rooms.find(r=>r.id===id)
 if(!r)return
 change(6,r,mode==='model'&&phase===5)
 panel.focus({preventScroll:true})
}
$('#evRoom').onchange=e=>goRoom(e.target.value)
for(const b of all('[data-room]')){
 b.onclick=()=>goRoom(b.dataset.room)
 b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.onclick()}}
}
if(!can3D){
 all('[data-phase],[data-mode],[data-play],#evRoom').forEach(el=>el.disabled=true)
}
if(host.dataset.scroll==='true'){
 host.inert=true
 if(!can3D)host.classList.add('ev-flat')
}
new ResizeObserver(resize).observe(panel)
window.showBuildStage=n=>{
 n=clamp(Math.round(Number(n)||0),0,6)
 if(host.dataset.scroll==='true'&&(mode==='walk'?6:phase)===n)return
 if(n===0)reset()
 change(n,initRoom,n===6&&mode==='model')
}
change(host.dataset.scroll==='true'?0:q.get('room')?6:q.get('stage')==='plan'?0:5)
