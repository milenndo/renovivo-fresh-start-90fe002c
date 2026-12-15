import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export {default as Lenis} from 'lenis'

const sat=x=>Math.max(0,Math.min(x,1))
const smooth=x=>sat(x)**2*(3-2*sat(x))
const ramp=(t,a,b)=>smooth((t-a)/(b-a))
const lerp=(a,b,t)=>a+(b-a)*t
// Local origin is the centre of the floor. All model dimensions in metres.
export function room(canvas,context,photo){
 const renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true})
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const world=new T.Scene(),eye=new T.PerspectiveCamera(42,1,.04,90)
 const sun=new T.DirectionalLight(0xffe6c6,2.4)
 sun.position.set(6,7,3)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.2,far:23})
 sun.shadow.mapSize.setScalar(innerWidth<=880?768:1536)
 sun.shadow.bias=-.00022
 sun.shadow.normalBias=.012
 const fill=new T.HemisphereLight(0xfffaf0,0xffe9d8,1.78)
 world.add(sun,fill)
 let seed=5050
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function texture(kind){
  const c=document.createElement('canvas'),size=512
  c.width=c.height=size
  const g=c.getContext('2d')
  if(kind==='shade'){
   const gradient=g.createRadialGradient(256,256,5,256,256,256)
   gradient.addColorStop(0,'rgba(49,31,17,.47)')
   gradient.addColorStop(.64,'rgba(50,27,10,.23)')
   gradient.addColorStop(1,'rgba(65,35,18,0)')
   g.fillStyle=gradient;g.fillRect(0,0,size,size)
  }else{
   const data=g.createImageData(size,size)
   for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const u=x+3*Math.sin(.014*y+.05*x)+.7*Math.sin(.05*y+.09*x)
    const n=kind==='wood'?17*Math.sin(.23*u)+9*Math.sin(1.38*u)+12*Math.sin(.09*u)+20*rnd():kind==='fabric'?10*Math.sin(x*3)*Math.sin(y*3)+30*rnd():12*Math.sin(.03*x+.05*y)*Math.cos(.04*y)+43*rnd()
    const offset=(y*size+x)*4
    data.data.fill(220+n,offset,offset+3)
    data.data[offset+3]=255
   }
   g.putImageData(data,0,0)
  }
  const tex=new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=4
  return tex
 }
 const maps={wood:texture('wood'),stone:texture('stone'),fabric:texture('fabric'),shade:texture('shade')}
 const mats=new Map()
 function mat(color,map){
  const id=color+':'+map
  if(!mats.has(id))mats.set(id,new T.MeshStandardMaterial({color,map:maps[map]||null,roughness:.83}))
  return mats.get(id)
 }
 function group(parent=world){
  const g=new T.Group()
  parent.add(g)
  return g
 }
 const base=group(),slab=group(),frame=group(),pipes=group(),boards=group(),plaster=group(),floor=group(),furn=group(),light=group(),trim=group(),glass=group(),portal=group()
 const cube=new T.BoxGeometry()
 function obj(parent,geo,m,x,y,z){
  const o=new T.Mesh(geo,m)
  parent.add(o);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true
  return o
 }
 function box(g,x,y,z,w,h,d,c,tex,r=0){
  const m=typeof c==='object'?c:mat(c,tex)
  const o=obj(g,r?new RoundedBoxGeometry(w,h,d,3,r):cube,m,x,y,z)
  if(!r)o.scale.set(w,h,d)
  return o
 }
 function rod(g,a,b,r,c,top=r,sides=12){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),mid=A.lerp(B,.5)
  const o=obj(g,new T.CylinderGeometry(top,r,v.length(),sides),mat(c),...mid)
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
  return o
 }
 const shade=new T.MeshBasicMaterial({map:maps.shade,transparent:true,depthWrite:false})
 function ao(g,x,y,z,w,d){
  const o=obj(g,new T.PlaneGeometry(w,d),shade,x,y,z)
  o.castShadow=o.receiveShadow=false;o.rotation.x=-Math.PI/2
 }
 const black=0x332b23,oak=0x945c37,bronze=0xad8256,cream=0xffefda,rock=0xc1bcb3
 const gold=new T.MeshBasicMaterial({color:0xffdd9d})
 box(slab,0,-.116,0,5.25,.23,4.2,rock,'stone')
 box(slab,0,-.257,0,5.18,.052,4.13,black)
 box(slab,0,-.30,0,5.22,.034,4.16,bronze)
 ao(world,0,-1.25,0,11,8)
 // Back wall and a return with an opening to the hallway.
 function shell(g,delta,depth,c,tex){
  box(g,0,1.35,-2+delta,5.2,2.7,depth,c,tex)
  box(g,-2.5+delta,1.35,-.84,depth,2.7,2.32,c,tex)
  box(g,-2.5+delta,2.45,.82,depth,.5,1.01,c,tex)
  box(g,-2.5+delta,1.35,1.66,depth,2.7,.68,c,tex)
 }
 shell(base,0,.16,rock,'stone')
 for(let n=0;n<6;n++)box(base,-2.18+n*.875,1.35,-1.917,.008,2.69,.004,0x928d82)
 for(let n=0;n<3;n++)for(let j=0;j<12;j++)box(base,-2.24+j*.412,.43+n*.91,-1.915,.022,.022,.004,0x89857e)
 for(let i=0;i<5;i++){
  const x=2.506,z=-1.935+i*.973
  box(glass,x,1.35,z,.084,2.7,.045,black)
  box(glass,x-.044,1.35,z,.005,2.7,.012,bronze)
 }
 for(const y of [.034,2.666])box(glass,2.51,y,0,.1,.068,4,black)
 const pane=new T.MeshPhysicalMaterial({color:0xbbd8e0,transparent:true,opacity:.115,roughness:.18,depthWrite:false})
 box(glass,2.51,1.35,0,.005,2.6,3.85,pane).castShadow=false
 const steel=0x9ca5a7
 for(let x=-2.36;x<2.5;x+=.48){
  box(frame,x,1.35,-1.85,.052,2.695,.082,steel)
  box(frame,x+.015,1.35,-1.807,.009,2.694,.004,0xe6e1d8)
  box(frame,x,2.666,.055,.047,.062,3.85,steel)
 }
 for(let z=-1.79;z<.38;z+=.51)box(frame,-2.366,1.35,z,.085,2.7,.052,steel)
 for(const y of [.03,2.67]){
  box(frame,0,y,-1.85,4.8,.058,.094,steel)
  box(frame,-2.36,y,-.8,.095,.058,2.18,steel)
 }
 for(const [i,c] of [0x197e96,0xbe562a,0xe1a04e].entries()){
  const y=.22+i*.099,x=1.95-i*.105,z=-1.784
  rod(pipes,[-2.29,y,z],[x,y,z],.021,c)
  rod(pipes,[x,y,z],[x,i===2?2.54:1+i*.12,z],.021,c)
  rod(pipes,[-2.29,y,z],[-2.29,y,.08],.021,c)
  if(i===2)rod(pipes,[x,2.54,z],[x,2.54,1.64],.021,c)
  box(pipes,x,i===2?2.54:1+i*.12,z,.086,.084,.05,black)
 }
 for(let j=0;j<5;j++)box(boards,-1.88+j*.97,1.35,-1.733,.962,2.699,.039,0xf5ebd6)
 box(boards,-2.26,1.35,-.74,.043,2.7,2.08,0xf5ebd6)
 shell(plaster,.31,.033,0xf8efdf,'stone')
 const planks=[]
 for(let i=0;i<25;i++){
  const g=group(floor),cut=rnd()*2.2-1.1,x=-2.39+i*.2
  for(const [a,b] of [[-1.99,cut],[cut,2.05]]){
   const o=box(g,x,.023,(a+b)/2,b-a-.003,.045,.198,[0xd5a676,0xd5a87e,0xc79462,0xc99c70][i%4],'wood')
   o.rotation.y=Math.PI/2
  }
  planks.push(g)
 }
 // Travertine chimney surround with a recessed hearth and firewood niche.
 box(trim,.52,1.36,-1.505,1.64,2.69,.35,0xd5ba98,'stone')
 box(trim,1.52,1.36,-1.595,.36,2.67,.17,black)
 box(trim,1.8,1.36,-1.5,.20,2.69,.36,0xd5ba98,'stone')
 box(trim,.52,.62,-1.319,1.24,.46,.03,0x211c18)
 box(trim,.52,.37,-1.25,1.30,.034,.23,black)
 box(trim,.52,.43,-1.296,1.12,.025,.02,gold)
 for(let row=0;row<8;row++)for(let i=0;i<3;i++){
  const x=1.409+i*.107+(row%2)*.021,y=.132+row*.101
  rod(trim,[x,y,-1.56],[x,y,-1.32+rnd()*.026],.048,oak)
 }
 for(let i=0;i<22;i++)box(trim,-2.137,1.364,-1.64+i*.087,.077,2.65,.067,oak,'wood')
 box(trim,-2.16,1.135,.82,.08,2.2,1.012,oak,'wood')
 box(trim,-2.16,2.475,.82,.08,.428,1.012,oak,'wood')
 box(trim,-2.10,1.08,1.17,.063,.029,.147,bronze)
 box(trim,-2.16,1.36,1.67,.08,2.65,.69,oak,'wood')
 box(trim,-.996,1.49,-1.636,.83,1.42,.048,0x88603e)
 box(trim,-.996,1.49,-1.606,.806,1.399,.025,0xd4b48d,'fabric')
 for(let n=0;n<14;n++)box(trim,-1.36+.056*n,1.49,-1.59,.015,1.31,.011,0xb99670)
 // Low modular sofa with turned cushions, a travertine table and lounge chair.
 box(furn,0,.057,.52,3.94,.019,2.75,0xe9d8c0,'fabric',.009)
 ao(furn,-.4,.069,.17,4.7,3.08)
 for(let i=0;i<3;i++){
  const x=-1.17+i*1.04
  box(furn,x,.125,-.24,.975,.11,.73,black)
  box(furn,x,.30,i===0?.285:-.24,1.04,.398,i===0?2.12:1.04,cream,'fabric',.145)
  box(furn,x,.543,-.645,1.04,.598,.318,cream,'fabric',.125).rotation.x=-.14
 }
 box(furn,-1.55,.47,.23,.33,.514,1.91,cream,'fabric',.155)
 for(const [x,z,c,a] of [[-1.24,-.24,0xcba777,.25],[-.92,-.34,0x805945,-.2],[-.60,-.28,cream,.17],[.75,-.32,0xd1ae87,.26]]){
  const o=box(furn,x,.676,z,.498,.473,.2,c,'fabric',.092)
  o.rotation.set(-.27,a,a*.58)
 }
 ao(furn,.41,.071,.86,2.6,1.46)
 box(furn,.41,.19,.86,1.34,.235,.63,0x655240)
 box(furn,.41,.36,.86,1.46,.133,.74,0xb3997d,'stone',.012)
 for(let i=0;i<3;i++)box(furn,.058,.446+.039*i,.82,.38,.037,.27,i===1?black:cream).rotation.y=i*.083
 rod(furn,[.68,.424,.86],[.68,.54,.86],.047,0x965833,.172,36)
 rod(furn,[.68,.541,.86],[.68,.545,.86],.154,black,.154,36)
 const chair=group(furn)
 chair.position.set(1.90,0,.62);chair.rotation.y=-.91
 ao(chair,0,.072,0,1.46,1.53)
 for(const x of [-.35,.35]){
  for(const z of [-.31,.31])rod(chair,[x,.07,z],[x,.618,z*.69],.019,oak,.029)
  box(chair,x,.62,0,.065,.037,.77,oak,'wood',.018)
 }
 box(chair,0,.395,0,.66,.16,.68,0x995831,'fabric',.068)
 box(chair,0,.61,-.322,.66,.62,.155,0x995831,'fabric',.072).rotation.x=-.28
 // One batched olive tree.
 ao(furn,-1.7,.052,-1.09,1,1)
 rod(furn,[-1.7,.05,-1.09],[-1.7,.55,-1.09],.189,0x9e8369,.254,32)
 rod(furn,[-1.7,.55,-1.09],[-1.7,.56,-1.09],.224,black,.224,32)
 rod(furn,[-1.7,.56,-1.09],[-1.64,1.63,-1.1],.032,oak,.011)
 const leaf=new T.SphereGeometry(1,5,3)
 for(let j=0;j<21;j++){
  const a=j*2.39,b=[-1.64+Math.cos(a)*(.18+rnd()*.31),1.39+rnd()*.981,-1.06+Math.sin(a)*.33]
  rod(furn,[-1.66,.92+rnd()*.48,-1.10],b,.012,oak,.004,5)
  for(let i=0;i<21;i++){
   const l=obj(furn,leaf,mat([0x4b5630,0x867f4d,0x606739][i%3]),b[0]+rnd()*.32-.16,b[1]+rnd()*.35-.17,b[2]+rnd()*.31-.155)
   l.scale.set(.026,.092,.008);l.rotation.set(rnd()*3,rnd()*3,rnd()*3)
  }
 }
 for(const x of [-1.57,1.46])rod(light,[x,2.68,.53],[x,2.27,.53],.005,black)
 box(light,-.055,2.27,.53,3.12,.034,.05,black)
 box(light,-.055,2.249,.53,3.10,.014,.042,gold)
 const fire=new T.PointLight(0xff9442,1.15,1.42)
 fire.position.set(.52,.61,-1.074);light.add(fire)
 // Group opaque parts by material to avoid hundreds of separate draw calls.
 function batch(g){
  const sources=new Map(),remove=[]
  g.updateMatrixWorld()
  const inv=g.matrixWorld.clone().invert()
  g.traverse(o=>{
   if(!o.isMesh||o.material.transparent)return
   if(!sources.has(o.material))sources.set(o.material,[])
   const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
   geo.applyMatrix4(inv.clone().multiply(o.matrixWorld))
   sources.get(o.material).push(geo)
   remove.push(o)
  })
  remove.forEach(o=>o.removeFromParent())
  for(const [m,parts] of sources){
   obj(g,mergeGeometries(parts),m,0,0,0)
   parts.forEach(p=>p.dispose())
  }
 }
 for(const g of [base,slab,frame,pipes,boards,plaster,furn,trim,glass,light])batch(g)
 const image=new T.Texture(photo)
 image.colorSpace=T.SRGBColorSpace;image.needsUpdate=true
 const print=new T.MeshBasicMaterial({map:image,transparent:true,depthWrite:false})
 const view=obj(world,new T.PlaneGeometry(),print,0,1.34,2.074)
 view.castShadow=view.receiveShadow=false;view.renderOrder=10
 // Foreground walnut reveals around the opening, close to the camera.
 const jambs=[]
 for(const s of [-1,1]){
  const g=group(portal);jambs.push(g)
  box(g,s*1.6,1.35,2.71,3.2,3.4,.28,0x6d4129,'wood')
  for(let n=0;n<11;n++)box(g,s*(n*.049+.027),1.35,2.88,.039,3.4,.084,0x815439,'wood')
  box(g,s*.005,1.35,2.89,.008,3.4,.071,gold)
  batch(g)
 }
 const tan=Math.tan(eye.fov*Math.PI/360)
 function resize(){
  const {clientWidth:w,clientHeight:h}=canvas
  renderer.setPixelRatio(Math.min(1.4,devicePixelRatio,Math.sqrt(1820000/(w*h))))
  renderer.setSize(w,h,false)
  eye.aspect=w/h;eye.updateProjectionMatrix()
  const height=2*(3.8-view.position.z)*tan*1.06,ratio=photo.naturalWidth/photo.naturalHeight
  view.scale.set(height*Math.max(eye.aspect,ratio),height*Math.max(eye.aspect/ratio,1),1)
 }
 function draw(p,turn,entry=0){
  const portrait=eye.aspect<=1.1
  const edge=Math.min(p,7-p),outside=ramp(edge,.04,.96)
  const open=ramp(edge,0,.29),e=ramp(p,5.49,5.97)*(1-ramp(p,6.03,6.66))
  const rot=[0,.51,-.15,.24,.055,.59,.78,0]
  const tilt=[0,.445,.64,.25,.54,.345,.51,0]
  function blend(list){
   const i=Math.min(6,Math.floor(p))
   return lerp(list[i],list[i+1],smooth(p-i))
  }
  // Two close passes inside the room, between the still points in the tour.
  const approach = Math.max(1-smooth(Math.abs(p-3.5)*2),1-smooth(Math.abs(p-5.5)*2))
  const a=lerp(blend(rot)+turn*outside,p<4?-.24:.06,approach),b=lerp(blend(tilt),.045,approach)
  const radius=(portrait?Math.max(18,10.6/eye.aspect):Math.max(11.9,17.2/eye.aspect))*(1+.49*e)
  const dist=lerp(lerp(3.8,radius,Math.pow(outside,1.52)),p<4?2.36:3.26,approach)-entry*.19
  const center=lerp(1.34,1.07,outside)
  eye.position.set(Math.sin(a)*dist*Math.cos(b)+turn*(1-outside),center+Math.sin(b)*dist,Math.cos(a)*dist*Math.cos(b))
  eye.lookAt(0,center,0)
  const offset=outside*(1-approach)
  eye.setViewOffset(1000*eye.aspect,1000,portrait?0:-1000*eye.aspect*.179*offset,portrait?(innerHeight<680?196:193)*offset:0,1000*eye.aspect,1000)
  // setViewOffset uses the camera frustum to place the model, keeping actual proportions.
  print.opacity=1-ramp(edge,.075,.22)
  view.visible=print.opacity>0
  for(const g of [base,slab,floor])g.visible=print.opacity<1
  portal.visible=edge<.39
  jambs.forEach((g,i)=>g.position.x=(i?1:-1)*(1.09*tan*eye.aspect*(.97+open*5-entry*.57)))
  const finished=1-ramp(p,1.05,1.68)+ramp(p,4.09,4.91)
  const present=finished*(1-e)
  const build=(from,to)=>Math.max(1-ramp(p,1.12,1.98),ramp(p,from,to))
  const show=(obj,t)=>{obj.visible=t>.001;obj.scale.y=Math.max(.001,t)}
  show(boards,build(3.49,3.72));show(plaster,build(3.69,3.91))
  show(frame,build(2.04,2.61));show(pipes,build(2.45,2.98))
  frame.visible=frame.visible&&(plaster.scale.y<.995||e>.02)
  pipes.visible=pipes.visible&&(plaster.scale.y<.995||e>.02)

  show(trim,present);show(furn,present);light.visible=present>.01
  if(print.opacity===1){trim.visible=furn.visible=light.visible=false;boards.visible=plaster.visible=false}
  light.position.y=(1-present)*1.25;light.scale.setScalar(Math.max(.001,present))
  glass.visible=e<.85;glass.position.x=e*1.4
  for(const [i,g] of planks.entries()){
   const t=Math.max(1-ramp(p,1.23,1.78),ramp(p,3.57+i*.012,3.72+i*.012))
   g.visible=t>.002;g.scale.z=Math.max(.001,t);g.position.z=(1-t)*-1.95
  }
  for(const [i,g] of [base,frame,pipes,boards,plaster].entries()){
   g.position.set(e*(i-2)*.649,(4-i)*e*.28,e*(i-2)*.675)
  }
  floor.position.y=e*.1;slab.position.y=-e*.73
  renderer.render(world,eye)
 }
 function dispose(){
  world.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
  Object.values(maps).forEach(m=>m.dispose())
  image.dispose();sun.shadow.dispose();renderer.dispose()
 }
 return {resize,draw,dispose}
}
