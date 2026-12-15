import * as T from 'three'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {parts} from './geometry'
gsap.registerPlugin(ScrollTrigger)
export function start(canvas,context,room,diagram,onStep){
 const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(1.5,devicePixelRatio))
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,4,-4,.1,80)
 const sun=new T.DirectionalLight(0xfff5e1,2.1),lamp=new T.PointLight(0xffaf47,0,6)
 sun.position.set(-2,8,4)
 lamp.position.set(4,1.5,1.5)
 scene.add(sun,lamp,new T.HemisphereLight(0xffffff,0xbec5ce,1.85))
 const cube=new T.BoxGeometry(),solid=new T.MeshStandardMaterial(),line=new T.MeshBasicMaterial()
 const batches=[solid,line,new T.MeshBasicMaterial({transparent:true,opacity:.08,depthWrite:false})].map(mat=>{
   const batch=new T.InstancedMesh(cube,mat,200)
   batch.frustumCulled=false
   batch.count=0
   scene.add(batch)
   return batch
 })
 const tmp=new T.Object3D(),color=new T.Color()
 let stage=0,tween
 function draw(){renderer.render(scene,camera)}
 function resize(){
  const {clientWidth:w,clientHeight:h}=diagram
  if(!w||!h)return
  renderer.setSize(w,h,false)
  const half=Math.max(stage===8?5.15:3.58,(stage===8?4.5:3)*w/h)
  camera.left=-half;camera.right=half;camera.top=half*h/w;camera.bottom=-camera.top
  camera.updateProjectionMatrix()
  draw()
 }
 function render(n,focus){
  tween?.kill()
  const entering=n!==stage,items=parts(n,focus)
  stage=n
  lamp.intensity=n===7?9:0
  camera.position.set(10,8.5,10)
  camera.lookAt(2.5,n===8?1.26:1.13,2)
  function frame(t){
    batches.forEach(b=>b.count=0)
    items.forEach(({x,y,z,w,h,d,c,group,faded},i)=>{
      const b=batches[faded?2:group===2?1:0]
      const f=group===n&&n>0?Math.max(.001,Math.min(1,t*1.6-.6*i/items.length)):1
      const spread=n===8&&!(group===0&&h===.21)?(1-t)*(group-2)*.62:0
      tmp.position.set(x+w/2-(group<5?spread:0),y+h*f/2-(n===8&&group<5&&h!==.21?(1-t)*(4-group)*.25:0)+(group===5&&n===8?(1-t)*.95:0),z+d/2-(group<5?spread:0))
      tmp.scale.set(w,h*f,d)
      tmp.updateMatrix()
      b.setColorAt(b.count,color.set(c))
      b.setMatrixAt(b.count++,tmp.matrix)
    })
    for(const b of batches){b.instanceMatrix.needsUpdate=true;if(b.instanceColor)b.instanceColor.needsUpdate=true}
    draw()
  }
  resize()
  if(!entering)return frame(1)
  const state={t:0}
  tween=gsap.to(state,{t:1,duration:.55,ease:'power2.out',onUpdate:()=>frame(state.t)})
 }
 const lenis=new Lenis({anchors:true,smoothWheel:true,lerp:.18})
 const tick=t=>lenis.raf(t*1000)
 gsap.ticker.add(tick)
 lenis.on('scroll',ScrollTrigger.update)
 room.classList.add('enhanced')
 diagram.replaceChildren(canvas)
 const ro=new ResizeObserver(resize)
 ro.observe(diagram)
 const trigger=ScrollTrigger.create({trigger:room,start:'top top',end:'bottom bottom',onUpdate:self=>onStep(Math.round(self.progress*8))})
 lenis.resize()
 return {render,move:n=>lenis.scrollTo(trigger.start+(trigger.end-trigger.start)*n/8,{immediate:true}),
 stop(){tween?.kill();ro.disconnect();trigger.kill();gsap.ticker.remove(tick);lenis.destroy();room.classList.remove('enhanced')
 batches.forEach(b=>{b.dispose();b.material.dispose()});cube.dispose();renderer.dispose()}}
}
