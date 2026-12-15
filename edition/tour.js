import {setupPlan} from './plan.js'
const root=document.querySelector('#tour'), panel=root.querySelector('.viewport')
setupPlan(root)
const takes=[...panel.querySelectorAll('.take')],last=takes.length-1
const nav=document.querySelector('header'),dots=[...panel.querySelectorAll('.steps button')]
const prev=panel.querySelector('[data-prev]'),next=panel.querySelector('[data-next]')
const enter=panel.querySelector('.enter'),veil=panel.querySelector('.veil')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const limit=(v,min=0,max=1)=>Math.min(max,Math.max(min,v))
let unit,stage=0,scene,scroll,frame=0,progress=0,goal=0,previous=0,angle=0,turn=0
let dragging=null,entry=0
function resize(){
 unit=Math.round(Math.max(panel.clientHeight*.86,450))
 root.style.height='calc(100dvh + '+unit*last+'px)'
 scene?.resize()
 update()
}
function flat(){
 scroll?.destroy();scroll=null
 scene?.dispose()
 scene=null
 root.classList.remove('spatial')
 root.classList.add('flat')
 enter.querySelector('b').textContent='Разгледайте етапите'
 update()
}
function paint(p){
 const i=Math.round(p),hero=i===0||i===last,near=Math.min(last-p,p)
 stage=i
 const fly=scene?Math.max(0,1-Math.min(Math.abs(p-3.5),Math.abs(p-5.5))*2):0
 const caption=panel.querySelector('.caption')
 const words=p<4?'Ключове при входа':'Дневната отблизо'
 if(caption.textContent!==words)caption.textContent=words
 caption.style.opacity=limit((fly-.59)*3)
 const dock=scrollY<last*unit+4
 nav.classList.toggle('docked',dock)
 nav.classList.toggle('paper',!hero&&dock)

 nav.style.transform=dock?"":"translateY("+last*unit+"px)"
 panel.classList.toggle('paper',!hero)
 panel.classList.toggle('dossier',Math.abs(p-6)<.28&&!!scene)
 panel.classList.toggle('closeup',fly>.42)
 panel.classList.toggle('moving',fly>.22)
 nav.classList.toggle('closeup',fly>.42)
 veil.style.opacity=scene?Math.max(limit(1.7-near*3.5),fly):1
 for(const [j,el] of takes.entries()){
  const show=j===i
  el.inert=!show
  el.style.visibility=show?'visible':'hidden'
  if(show){
   el.style.opacity=scene?limit((.5-Math.abs(j-p))*4)*limit(1.42-fly*2.25):1
   el.style.transform='translate3d(0,calc(-50% + '+(scene?(j-p)*95:0)+'px),0)'
   dots[j].setAttribute('aria-current','step')
  }else dots[j].removeAttribute('aria-current')
 }
 prev.disabled=i===0
 next.setAttribute('aria-label',i===last?'Към информацията за ремонта':'Следващ етап')
 if(scene){if(scrollY<=last*unit+panel.clientHeight)scene.draw(p,angle,entry)}
 else panel.querySelector('picture').style.backgroundImage='url(/edition/'+takes[i].dataset.photoId+'.webp)'
 panel.querySelector('picture').style.backgroundSize='cover'
 panel.querySelector('picture').style.backgroundPosition='center'
 panel.querySelector('picture img').style.opacity=hero?'1':'0'
}
function tick(t){
 frame=0
 if(entry>0)entry=goal>0?0:Math.max(0,entry-(t-previous)/1650)
 const ease=1-Math.exp(-Math.min(t-previous,320)/95)
 previous=t
 progress=scene&&Math.abs(goal-progress)>.0005?progress+(goal-progress)*ease:goal
 angle=Math.abs(angle-turn)>.0005?angle+(turn-angle)*ease:turn
 paint(progress)
 if(progress!==goal||angle!==turn||entry>0)wake()
}
function wake(){if(!frame)frame=requestAnimationFrame(tick)}
function update(){
 goal=limit(scrollY/unit,0,last)
 if(Math.abs(goal-stage)>.55)turn=0
 wake()
}
function go(i){
 const y=i>last?root.offsetHeight:unit*limit(i,0,last)
 if(scroll&&!reduced.matches)scroll.scrollTo(y,{duration:Math.min(3,1+Math.abs(stage-i)*.32),easing:t=>t*t*(3-2*t)})
 else window.scrollTo({top:y,behavior:'instant'})
}
prev.onclick=()=>go(stage-1)
next.onclick=()=>go(stage+1)
panel.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>go(Number(b.dataset.to)))
panel.querySelector('.reset').onclick=()=>{turn=0;wake()}
const canvas=panel.querySelector('canvas')
canvas.onpointerdown=e=>{
 if(!scene||stage===0||stage===last)return
 canvas.setPointerCapture(e.pointerId)
 dragging=[e.clientX,turn]
}
canvas.onpointermove=e=>{
 if(dragging){turn=limit(dragging[1]-(e.clientX-dragging[0])*2/panel.clientWidth,-.84,.84);wake()}
 else if(e.pointerType==='mouse'&&(stage===0||stage===last)){turn=(e.clientX/innerWidth-.5)*.11;wake()}
}
canvas.onlostpointercapture=()=>dragging=null
addEventListener('keydown',e=>{
 if(root.querySelector('dialog').open||scrollY>last*unit+5||e.altKey||e.ctrlKey||e.metaKey||nav.classList.contains('open'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();go(stage+(e.key==='ArrowRight'?1:-1))
 }
})
addEventListener('resize',resize)
addEventListener('scroll',update,{passive:true})
root.classList.add('live')
resize()
flat()
paint(goal)
async function activate(){
 const id=++previousLoad
 if(reduced.matches||navigator.deviceMemory<=2||navigator.connection?.saveData){
  flat();return
 }
 try{
  const {room,Lenis}=await import('./room.js')
  if(id!==previousLoad)return
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!gl)return
  // A <picture> source can change while decoding during rotation.
  // Pin one responsive candidate for the lifetime of this WebGL texture.
  const lead=document.getElementById('lead'),photo=new Image()
  photo.src=lead.currentSrc||lead.src
  await photo.decode()
  if(id!==previousLoad)return
  scene=room(canvas,gl,photo)
  resize()
  entry=goal===0?1:0
  scene.draw(goal,0,entry)
  previous=performance.now()
  scroll=new Lenis({autoRaf:true,lerp:.13,anchors:true,prevent:el=>el.id==='nav'})
  root.classList.remove('flat')
  root.classList.add('spatial')
  enter.querySelector('b').textContent='Разгледайте в 3D'
 }catch(err){console.warn('Резервен изглед',err);flat()}
}
// Source changes on rotation must not leave the tall crop on a wide viewport.
const cover=document.getElementById('lead')
cover.addEventListener('load',()=>{
 if(!scene)return
 const active=scene,img=new Image()
 img.onload=()=>{if(scene===active&&img.src===cover.currentSrc&&cover.isConnected){active.replacePhoto(img);wake()}}
 img.src=cover.currentSrc
})
let previousLoad=0
reduced.addEventListener('change',activate)
canvas.addEventListener('webglcontextlost',flat)
activate()
