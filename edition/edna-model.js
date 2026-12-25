import {Scene,PerspectiveCamera,WebGLRenderer,Mesh,MeshBasicMaterial,TextureLoader,SRGBColorSpace,LinearMipmapLinearFilter,Vector2,Vector3,Raycaster,Plane,Shape,ShapeGeometry,BufferGeometry,BufferAttribute,CatmullRomCurve3,TubeGeometry,CanvasTexture,PlaneGeometry,Group,DoubleSide,Spherical} from "three"
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls.js"
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js"
import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js"
import {stops,small} from "./edna-text.js"
import plan from "./edna-plan.json"

const LIFT=6.6,Z2=plan.z2/100,CHERRY=0x8c1d2c
const at=(x,y,z)=>new Vector3(x/100-8.6,z,-(y/100-2.6))
const inside=(p,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [a,b]=poly[i],[d,e]=poly[j];if(b>p[1]!==e>p[1]&&p[0]<(d-a)*(p[1]-b)/(e-b)+a)c=!c}return c}
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2

export async function start(box,{calm}){
 const $=s=>box.querySelector(s),stage=$(".stage"),wait=$(".wait"),picks=$(".picks"),card=$(".card")
 const say=t=>{wait.textContent=t}
 say("Зареждане на модела…")
 const renderer=new WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"})
 const scene=new Scene(),camera=new PerspectiveCamera(24,1,1,140),canvas=renderer.domElement
 canvas.tabIndex=0
 canvas.setAttribute("role","img")
 canvas.setAttribute("aria-label","3D модел на двата етажа. Със стрелките го завъртате, а с бутоните отдолу избирате стая.")
 const big=innerWidth>900&&renderer.capabilities.maxTextureSize>=4096,size=big?4096:2048
 const textures=new TextureLoader(),share={}
 const picture=async(name,px)=>{const t=await textures.loadAsync(`/edna/${name}-${px}.webp`);t.flipY=false;t.colorSpace=SRGBColorSpace;t.minFilter=LinearMipmapLinearFilter;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t}
 const progress=e=>{if(e.total){share.p=e.loaded/e.total;say(`Зареждане на модела… ${Math.round(share.p*100)} %`)}}
 const [gltf,low,mid,up]=await Promise.all([new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync("/edna/model.glb",progress),picture("dolu",size),picture("sreda",1024),picture("gore",size)])

 /* части */
 const group={},pics={dolu:low,sreda:mid,gore:up}
 for(const name in pics){
  const g=group[name]=new Group()
  gltf.scene.traverse(o=>{if(o.isMesh&&(o.name===name||o.parent?.name===name)){const m=new Mesh(o.geometry,new MeshBasicMaterial({map:pics[name],side:DoubleSide}));o.updateWorldMatrix(true,false);m.applyMatrix4(o.matrixWorld);g.add(m)}})
  scene.add(g)
 }
 const fade=(g,v)=>{g.visible=v>.01;g.children.forEach(m=>{const t=v<.99;if(m.material.transparent!==t){m.material.transparent=t;m.material.needsUpdate=true}m.material.opacity=v})}
 // мека сянка под долния етаж
 const rooms=Object.entries(plan.rooms),paper=document.createElement("canvas");paper.width=512;paper.height=512
 const ink=paper.getContext("2d");ink.filter="blur(16px)";ink.fillStyle="#1f1a14"
 rooms.filter(([,r])=>r.fl===1).forEach(([,r])=>{ink.beginPath();r.p.forEach(([x,y],i)=>ink[i?"lineTo":"moveTo"](256+(x-860)*.21,256-(y-260)*.21));ink.closePath();ink.lineWidth=16;ink.strokeStyle="#1f1a14";ink.stroke();ink.fill()})
 const ground=new Mesh(new PlaneGeometry(512/21,512/21),new MeshBasicMaterial({map:new CanvasTexture(paper),transparent:true,opacity:.3,depthWrite:false}))
 ground.rotation.x=-Math.PI/2;ground.position.y=-.34;scene.add(ground)

 /* линията: долният ѝ край стои при долния етаж, горният се качва с горния */
 const cherry=new MeshBasicMaterial({color:CHERRY}),loop=plan.line.loop,line=new Mesh(new BufferGeometry(),cherry)
 const tube=(pts,n)=>new TubeGeometry(new CatmullRomCurve3(pts,false,"catmullrom",.5),n,.032,8)
 const flat=["hall","cross"].map(k=>{const m=new Mesh(tube(plan.line[k].map(p=>at(p[0],p[1],p[2]/100)),4),cherry);scene.add(m);return m})
 scene.add(line)
 function stretch(lift,base){
  const a=loop[0][2],b=loop.at(-1)[2]
  line.geometry.dispose()
  line.geometry=tube(loop.map(p=>at(p[0],p[1],p[2]/100+lift*(base+(1-base)*ease(Math.min(1,Math.max(0,(p[2]-a)/(b-a))))))),220)
 }

 /* избрана стая */
 const mark=new Mesh(new BufferGeometry(),new MeshBasicMaterial({color:CHERRY,transparent:true,opacity:.34,side:DoubleSide,depthWrite:false}));mark.visible=false;scene.add(mark)
 const hover=mark.clone();hover.material=mark.material.clone();hover.material.opacity=.2;scene.add(hover)
 const cover=(mesh,id)=>{
  mesh.visible=Boolean(id);mesh.userData.id=id;if(!id)return
  const r=plan.rooms[id],s=new Shape(r.p.map(([x,y])=>new Vector2(x/100-8.6,y/100-2.6)))
  mesh.geometry.dispose();mesh.geometry=new ShapeGeometry(s);mesh.rotation.x=-Math.PI/2;mesh.position.y=level(r.fl)+.03
 }

 /* състояние и камера */
 const VIEWS={open:{lift:1,low:1,up:1,base:0},low:{lift:0,low:1,up:0,base:0},up:{lift:1,low:0,up:1,base:1},shut:{lift:0,low:1,up:1,base:0}}
 const now={lift:1,low:1,up:1,base:0};let view="open",room="",queued=false,turn=null
 const level=fl=>fl===1?0:Z2+now.lift*LIFT
 const orbit=new OrbitControls(camera,canvas)
 Object.assign(orbit,{enablePan:false,enableZoom:false,enableDamping:false,minPolarAngle:.12,maxPolarAngle:1.22,rotateSpeed:.7})
 canvas.style.touchAction="pan-y"
 orbit.addEventListener("change",paint)
 function paint(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;renderer.render(scene,camera)})}}
 function apply(){
  group.gore.position.y=now.lift*LIFT;fade(group.gore,now.up);fade(group.dolu,now.low);fade(group.sreda,now.low*now.up*Math.max(0,1-now.lift*5))
  flat.forEach(m=>{m.visible=now.low>.5});line.visible=true;ground.material.opacity=.3*now.low
  stretch(now.lift*LIFT,now.base)
  for(const m of [mark,hover])if(m.visible)m.position.y=level(plan.rooms[m.userData.id].fl)+.03
 }
 const bounds=(v,id)=>{
  const pts=[],put=(p,a,b)=>p.forEach(([x,y])=>pts.push(at(x,y,a),at(x,y,b))),lift=VIEWS[v].lift*LIFT
  if(id){const r=plan.rooms[id],z=r.fl===1?0:Z2+lift;put(r.p,z-.2,z+2.2);return pts}
  rooms.forEach(([,r])=>{const z=r.fl===1?0:Z2+lift;if(r.fl===1?VIEWS[v].low:VIEWS[v].up)put(r.p,z-.2,z+2.4)})
  return pts
 }
 function frame(pts,dir,pad=1.06,side=0){
  // най-малкото разстояние, от което всички точки влизат в кадъра
  const c=pts.reduce((s,p)=>s.add(p),new Vector3()).multiplyScalar(1/pts.length),r=new Vector3().crossVectors(new Vector3(0,1,0),dir).normalize(),u=new Vector3().crossVectors(dir,r),t=Math.tan(camera.fov*Math.PI/360)/pad
  let lo=[1e9,1e9],hi=[-1e9,-1e9];pts.forEach(p=>{const v=p.clone().sub(c),a=v.dot(r),b=v.dot(u);lo=[Math.min(lo[0],a),Math.min(lo[1],b)];hi=[Math.max(hi[0],a),Math.max(hi[1],b)]})
  c.addScaledVector(r,(lo[0]+hi[0])/2).addScaledVector(u,(lo[1]+hi[1])/2)
  let d=0;pts.forEach(p=>{const v=p.clone().sub(c);d=Math.max(d,v.dot(dir)+Math.max(Math.abs(v.dot(u))/t,Math.abs(v.dot(r))/(t*camera.aspect)))})
  if(side)c.addScaledVector(r,side*d*t*pad*camera.aspect)
  return {c,d}
 }
 function go(v,id,instant){
  view=v;room=id||"";cover(hover,"")
  box.querySelectorAll("[data-view]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.view===v)))
  const dir=camera.position.clone().sub(orbit.target).normalize(),f=frame(bounds(v,id),dir,id?1.7:1.05,id&&innerWidth>760?.2:0),from={...now},p=orbit.target.clone(),q=camera.position.distanceTo(orbit.target),t0=performance.now(),long=instant||calm?0:850,mine=turn={}
  cover(mark,id||"")
  const step=t=>{
   if(turn!==mine)return
   const k=long?Math.min(1,(t-t0)/long):1,e=ease(Math.max(0,k)),d=camera.position.clone().sub(orbit.target).normalize()
   for(const n in now)now[n]=from[n]+(VIEWS[v][n]-from[n])*e
   orbit.target.lerpVectors(p,f.c,e);camera.position.copy(orbit.target).addScaledVector(d,q+(f.d-q)*e)
   apply();orbit.update();paint()
   if(k<1)requestAnimationFrame(step)
  }
  step(t0)
 }
 function fit(){
  const w=stage.clientWidth,h=stage.clientHeight
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();go(view,room,true)
 }

 /* стаи: бутони и натискане върху модела */
 const info=id=>{const s=stops.find(s=>s.plan===id&&s.id!=="ogan");return s?{...s,go:s.id}:small[id]&&{...small[id]}}
 const order=["entry","lobby","kitchen","cinema","master","mbath","wc","service","living","store","gallery","roomA","ward","bath2","roomB"]
 const titles={entry:"Вход",kitchen:"Кухня",cinema:"Тих хол",master:"Спалня",mbath:"Баня",living:"Дневна",gallery:"Галерия",roomA:"Стая с ъглов прозорец",roomB:"Стая със стъклен ъгъл",bath2:"Баня горе"}
 const title=id=>titles[id]||small[id].title
 function pick(id){
  // при затваряне от клавиатурата фокусът се връща на бутона на стаята
  if(!id&&card.contains(document.activeElement))picks.querySelector(`[data-id=${room}]`)?.focus({preventScroll:true})
  picks.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.id===id)))
  card.hidden=!id;card.replaceChildren()
  if(!id){go(view==="low"||view==="up"?"open":view);return}
  const s=info(id),add=(tag,props,parent=card)=>{const el=Object.assign(document.createElement(tag),props);parent.append(el);return el}
  if(s.img)add("img",{src:`/edna/${s.img}-s.webp`,alt:s.alt,width:800,height:533,decoding:"async"})
  const text=add("div",{})
  add("h3",{textContent:title(id)},text);add("p",{textContent:s.text},text)
  if(s.go)add("a",{className:"more",href:"#"+s.go,textContent:"Вижте кадъра"},text)
  const x=add("button",{type:"button",className:"x",textContent:"×"});x.setAttribute("aria-label","Затворете стаята");x.onclick=()=>pick("")
  go(plan.rooms[id].fl===1?"low":"up",id)
  // на телефон картата е под модела: показваме двете заедно
  if(innerWidth<=760)stage.scrollIntoView({block:"start",behavior:calm?"auto":"smooth"})
 }
 order.forEach(id=>{const b=document.createElement("button");b.type="button";b.dataset.id=id;b.textContent=title(id);b.setAttribute("aria-pressed","false");b.onclick=()=>pick(b.getAttribute("aria-pressed")==="true"?"":id);picks.append(b)})
 const ray=new Raycaster(),floor=new Plane(new Vector3(0,1,0)),hit=new Vector3()
 function under(e){
  const r=canvas.getBoundingClientRect();ray.setFromCamera(new Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera)
  for(const fl of [2,1]){
   if((fl===2?now.up:now.low)<.5)continue
   floor.constant=-(level(fl)+.4)
   if(!ray.ray.intersectPlane(floor,hit))continue
   const p=[(hit.x+8.6)*100,(2.6-hit.z)*100],found=rooms.find(([,q])=>q.fl===fl&&inside(p,q.p))
   if(found)return found[0]
  }
  return ""
 }
 let down=null
 canvas.addEventListener("pointerdown",e=>{down=[e.clientX,e.clientY];turn=null})
 canvas.addEventListener("pointerup",e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6){const id=under(e);if(id)pick(id)}down=null})
 canvas.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"||e.buttons)return;const id=under(e);if(id!==hover.userData.id){cover(hover,id===room?"":id);hover.userData.id=id;canvas.style.cursor=id?"pointer":"grab";paint()}})
 canvas.addEventListener("pointerleave",()=>{cover(hover,"");paint()})
 const nudge=(a,b)=>{const s=new Spherical().setFromVector3(camera.position.clone().sub(orbit.target));s.theta+=a;s.phi=Math.min(orbit.maxPolarAngle,Math.max(orbit.minPolarAngle,s.phi+b));camera.position.copy(orbit.target).add(new Vector3().setFromSpherical(s));orbit.update();paint()}
 const zoom=k=>{turn=null;const d=camera.position.clone().sub(orbit.target);d.setLength(Math.min(90,Math.max(9,d.length()*k)));camera.position.copy(orbit.target).add(d);orbit.update();paint()}
 canvas.addEventListener("keydown",e=>{const k={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key];if(k){e.preventDefault();nudge(...k)}else if(e.key==="+"||e.key==="=")zoom(.85);else if(e.key==="-")zoom(1.18)})
 box.addEventListener("keydown",e=>{if(e.key==="Escape"&&room)pick("")})
 box.querySelectorAll("[data-view]").forEach(b=>{b.onclick=()=>{if(room)pick("");go(b.dataset.view)}})
 box.querySelectorAll("[data-zoom]").forEach(b=>{b.onclick=()=>zoom(b.dataset.zoom==="1"?.82:1.22)})
 canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();stage.classList.remove("live");say("Моделът спря. Презаредете страницата, за да го видите отново.")})

 camera.position.set(-11,22,14);orbit.target.set(0,0,0)
 stage.append(canvas);fit();renderer.render(scene,camera)
 new ResizeObserver(()=>{if(stage.clientWidth!==fit.w||stage.clientHeight!==fit.h){fit.w=stage.clientWidth;fit.h=stage.clientHeight;fit()}}).observe(stage)
 stage.classList.add("live");$(".controls").hidden=$(".e-model .t p").hidden=false;say("")
}
