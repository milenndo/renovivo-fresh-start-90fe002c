import {roomSize,sofa,coffee,dining,chairs,hearth,entry,points,routes,services,colors} from './layout.js'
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
 sun.position.set(7,6,3)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.2,far:23})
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
 const wiring=Object.fromEntries(services.map(k=>[k,group(pipes)]))
 const terminals=group(),soffit=group(),ceilingGrid=group()
 const H=roomSize.h, D=roomSize.z, W=roomSize.x
 box(slab,0,-.116,0,W+.32,.23,D+.32,rock,'stone')
 box(slab,0,-.257,0,W+.24,.052,D+.24,black)
 box(slab,0,-.30,0,W+.28,.034,D+.28,bronze)
 ao(world,0,-1.25,0,17,11.8)
 const [start,end]=entry
 function shell(g,delta,depth,c,tex){
  const x=-W/2+delta-depth/2,z=-D/2+delta-depth/2
  box(g,0,H/2,z,W+(delta===0?.32:0),H,depth,c,tex)
  for(const [a,b,y,h] of [[-3+delta,start,H/2,H],[start,end,2.795,.81],[end,3,H/2,H]])
   box(g,x,y,(a+b)/2,depth,h,b-a,c,tex)
 }
 shell(base,0,.16,rock,'stone')
 for(let n=0;n<7;n++)box(base,-3.6+n*1.2,H/2,-2.997,.008,H,.004,0x928d82)
 for(let n=0;n<3;n++)for(let j=0;j<15;j++)box(base,-4.2+j*.6,.45+n*1.11,-2.995,.025,.025,.006,0x89857e)
 for(let i=0;i<5;i++){
  const z=-2.975+i*1.49
  box(glass,4.52,H/2,z,.085,H,.052,black)
  box(glass,4.475,H/2,z,.006,H,.014,bronze)
 }
 for(const y of [.034,H-.034])box(glass,4.52,y,0,.1,.068,D,black)
 const pane=new T.MeshPhysicalMaterial({color:0xc9dce8,transparent:true,opacity:.08,roughness:.18,depthWrite:false})
 box(glass,4.53,H/2,0,.005,3.10,5.94,pane).castShadow=false
 const steel=0x9ca5a7
 // Service void, full height studs either side of the door and short studs above.
 for(let x=-4.25;x<4.5;x+=.6){
  box(frame,x,1.58,-2.95,.046,3.16,.06,steel)
  box(frame,x+.015,1.58,-2.918,.009,3.16,.004,0xe6e1d8)
 }
 for(const z of [-2.73,-2.19,-1.6,-1.01,-.43,.17,.77,1.37,1.97,2.57,2.96]){
  const over=z>start&&z<end
  box(frame,-4.45,over?2.795:1.6,z,.055,over?.81:H,.05,steel)
 }
 box(frame,-4.45,2.414,-1.6,.06,.048,1.18,steel)
 for(const y of [.03,3.17]){
  box(frame,0,y,-2.95,9,.058,.068,steel)
  for(const [a,b] of [[-2.95,start],[end,3]])box(frame,-4.45,y,(a+b)/2,.068,.058,b-a,steel)
 }
 // Ceiling stays open to the viewer in cutaway. Staggered rails, hangers, lighting recess.
 for(let j=0;j<10;j++){
  const z=-2.52+j*.58
  box(ceilingGrid,.06,3.005,z,8.52,.038,.045,steel)
  for(const x of [-3.72,-1.97,-.21,1.46,3.63])rod(ceilingGrid,[x,3.027,z],[x,3.198,z],.007,steel)
 }
 for(const x of [-3.72,-1.97,-.21,1.46,3.63])box(ceilingGrid,x,3.046,.10,.045,.032,5.60,steel)
 // Each path terminates in an actual fixture, switch, socket or network outlet.
 for(const {kind,vertices} of routes){
  const g=wiring[kind],c=colors[kind]
  for(let i=1;i<vertices.length;i++)rod(g,vertices[i-1],vertices[i],.021,c)
  for(const v of vertices)obj(g,new T.SphereGeometry(.023,8,6),mat(c),...v)
 }
 for(const [i,[kind,[x,y,z],host]] of points.entries()){
  const g=wiring[kind],c=colors[kind]
  if(host==='ceiling'){
   box(g,x,y,z,.135,.064,.135,c)
   if(i<=4){
    rod(soffit,[x,2.925,z],[x,2.963,z],.082,black,.082,24)
    box(soffit,x,2.92,z,.092,.008,.092,gold)
   }
  }else{
   const side=host==='left'
   box(g,x,y,z,side?.09:.20,.14,side?.20:.09,c)
   if(i===6)continue
   const face=group(terminals)
   face.position.set(x+(side?.065:0),y,z+(side?0:.018))
   face.rotation.y=side?Math.PI/2:0
   box(face,0,0,0,.172,.095,.023,0x393834)
   for(const dx of [-.04,.04]){
    if(kind==='power'){
     rod(face,[dx,0,.012],[dx,0,.016],.032,0x191917,.032,18)
     for(const a of [-.01,.01])box(face,dx+a,0,.017,.007,.007,.003,0x81796a)
    }else box(face,dx,0,.015,.065,kind==='data'?.029:.073,.011,kind==='data'?0x141819:0x75624b)
   }
  }
 }
 shell(boards,.164,.022,0xdedbcf)
 for(let x=-3.6;x<4.5;x+=1.2)box(boards,x,1.6,-2.834,.007,3.2,.005,steel)
 shell(plaster,.18,.014,0xfff3e3,'stone')
 // The full ceiling is cut away, with a section left at its edges and light points.
 box(soffit,-4.11,2.973,.07,.29,.032,5.79,cream)
 box(soffit,-4.263,3.005,.07,.016,.02,5.79,gold)
 box(soffit,4.17,2.973,.07,.30,.032,5.79,cream)
 for(const x of [-2.72,2.72]){
  box(soffit,x,2.973,-2.594,3,.032,.24,cream)
  box(soffit,x,2.997,-2.739,3,.018,.014,gold)
 }
 const planks=[]
 for(let i=0;i<44;i++){
  const g=group(floor),cut=rnd()*1.7-2.14,x=-4.3+i*.202
  const ends=[-2.82,cut,cut+2.35,3]
  for(let j=1;j<ends.length;j++){
   const a=ends[j-1],b=ends[j]
   const o=box(g,x,.023,(a+b)/2,b-a-.003,.045,.20,[0xc69463,0xcf9f70,0xb8895a,0xca9a67][(i+j)%4],'wood')
   o.rotation.y=Math.PI/2
  }
  planks.push(g)
 }
 // Slim cut sections of the recessed ceiling over the two rows of downlights.
 for(const x of [-2.71,2.71]){
  box(soffit,x,2.973,-1.40,2.56,.032,.285,cream)
 }
 box(soffit,2.52,2.973,.36,.19,.032,1.34,cream)
 // Fireplace is on the centreline. No sofa, rug or dining furniture crosses its frontage.
 const stone=0xdec19c
 box(trim,0,1.58,-2.52,2.42,3.10,.58,stone,'stone')
 box(trim,hearth[0],.17,hearth[1],hearth[2],.247,hearth[3],stone,'stone',.012)
 box(trim,0,.60,-2.217,1.62,.586,.038,black)
 box(trim,0,.60,-2.19,1.552,.521,.02,0x191510)
 const amber=new T.MeshBasicMaterial({color:0xff9f40})
 for(let i=0;i<30;i++){
  const x=-.68+i*.046
  box(trim,x,.375,-2.166,.047,.049,.048,0x6a4830).rotation.y=rnd()
  const flame=obj(trim,new T.ConeGeometry(.025,.055+rnd()*.116,7),i%3?amber:gold,x,.435,-2.165)
  flame.rotation.z=(rnd()-.5)*.51
 }
 // Built-in lit walnut library and display cabinet on either side.
 const walnut=0x825332
 box(trim,-2.76,1.50,-2.777,3.05,2.93,.074,walnut,'wood')
 box(trim,-2.76,.385,-2.595,3.05,.69,.45,walnut,'wood')
 for(let j=0;j<4;j++)box(trim,-3.89+j*.757,.39,-2.355,.749,.66,.032,walnut,'wood')
 for(const x of [-4.25,-1.26])box(trim,x,1.837,-2.568,.05,2.23,.38,walnut,'wood')
 for(let row=0;row<4;row++){
  const y=.749+row*.542
  box(trim,-2.76,y,-2.565,3.04,.046,.388,walnut,'wood')
  box(trim,-2.76,y-.028,-2.417,2.91,.013,.012,gold)
  const x=row%2?-2.37:-3.86
  for(let j=0;j<7;j++){
   const h=.214+rnd()*.115
   box(trim,x+j*.064,y+.024+h/2,-2.54,.056,h,.196,[0xbc8a60,0xe2d6c1,0x413029,0xdbcdb3][j%4])
  }
  const bowl=row%2?-3.51:-2.06
  rod(trim,[bowl,y+.024,-2.54],[bowl,y+.157,-2.54],.091,row%2?stone:bronze,.194,24)
 }
 box(trim,2.78,.40,-2.58,2.04,.68,.44,walnut,'wood')
 for(let j=0;j<4;j++)box(trim,2.018+j*.509,.4,-2.347,.503,.657,.025,walnut,'wood')
 box(trim,2.79,1.72,-2.771,1.63,1.65,.055,bronze)
 box(trim,2.79,1.72,-2.736,1.59,1.61,.02,0xe8c7a2,'fabric')
 for(const [x,y,w,h,c] of [[2.52,1.42,.84,.83,0xbd9068],[3.32,1.31,.45,.6,0x9b775a],[2.67,1.97,.45,.53,0xf5dfc2],[2.38,1.69,.55,.13,0x805941]])
  box(trim,x,y,-2.713+rnd()*.005,w,h,.008,c,'stone')
 for(let i=0;i<101;i++){
  const z=-2.78+i*.057
  if(z>start-.025&&z<end+.025)continue
  if(Math.abs(z+.87)<.106||Math.abs(z+.7)<.106||Math.abs(z-2.77)<.109)continue
  box(trim,-4.297,1.5,z,.04,2.91,.045,walnut,'wood')
 }
 for(const z of [start,end])box(trim,-4.372,1.2,z,.336,2.40,.061,walnut,'wood')
 box(trim,-4.372,2.426,-1.6,.336,.074,1.16,walnut,'wood')
 // Lounge and oak coffee table. The entry and the whole central aisle stay open.
 const [sx,sz,sw,sd]=sofa
 box(furn,-2.89,.058,.97,2.72,.023,3.67,0xdac6a9,'fabric',.009)
 ao(furn,sx,.073,sz,2,4.32)
 box(furn,sx,.135,sz,sw-.13,.144,sd-.15,black)
 box(furn,sx,.265,sz,sw,.322,sd,cream,'fabric',.105)
 for(let i=-1;i<=1;i++){
  const z=sz+i*.905
  box(furn,sx+.112,.43,z,.86,.216,.898,cream,'fabric',.085)
  box(furn,sx-.369,.652,z,.312,.592,.915,cream,'fabric',.135).rotation.z=.15
 }
 for(const i of [-1,1]){
  box(furn,sx,.48,sz+i*1.441,1.08,.54,.212,cream,'fabric',.105)
  box(furn,sx-.108,.735,sz+i*1.078,.202,.456,.492,i===1?0xd4a87e:0xf9e4c8,'fabric',.098).rotation.set(.08,-i*.27,.33)
 }
 const [cx,cz,cr]=coffee
 ao(furn,cx,.072,cz,1.64,1.47)
 rod(furn,[cx,.07,cz],[cx,.394,cz],.353,walnut,.353,48)
 rod(furn,[cx,.394,cz],[cx,.45,cz],cr,walnut,cr,48)
 box(furn,cx,.473,cz+.24,.311,.044,.213,cream).rotation.y=.14
 function vase(x,y,z,scale){
  const g=group(furn)
  g.position.set(x,y,z);g.scale.setScalar(scale)
  const bowl=obj(g,new T.SphereGeometry(.148,24,16),mat(0xb49874,'stone'),0,.144,0)
  bowl.scale.y=1.125
  rod(g,[0,.24,0],[0,.348,0],.08,0xb0916a,.056,24)
  for(let i=0;i<13;i++){
   const a=2.4*i,x=.32*Math.sin(a),z=.26*Math.cos(a),y=.61+rnd()*.39
   rod(g,[0,.301,0],[x,y,z],.004,0x62563a,.002,5)
   for(let j=1;j<6;j++){
    const t=.42+j*.11
    const l=obj(g,new T.SphereGeometry(.032,5,4),mat(i%2?0xa78a4f:0x78764b),x*t,.301+(y-.301)*t,z*t)
    l.scale.set(.53,1.19,.39);l.rotation.z=j
   }
  }
 }
 vase(cx,.451,cz-.13,.7)
 const [dx,dz,dw,dd]=dining
 ao(furn,dx,.05,dz,2.92,4.01)
 for(const s of [-1,1])rod(furn,[dx,.05,dz+s*.567],[dx,.774,dz+s*.567],.238,walnut,.216,36)
 const top=rod(furn,[dx,.757,dz],[dx,.815,dz],dw/2,oak,dw/2,60)
 top.scale.z=dd/dw
 vase(dx,.815,dz,1)
 for(const [x,z,r] of chairs){
  const chair=group(furn)
  chair.position.set(x,0,z);chair.rotation.y=r
  for(const a of [-1,1])for(const b of [-1,1])rod(chair,[a*.21,.046,b*.207],[a*.177,.482,b*.172],.015,walnut,.024,8)
  box(chair,0,.482,0,.484,.095,.467,0xa9683c,'fabric',.043)
  for(const a of [-1,1])rod(chair,[a*.17,.49,-.18],[a*.182,.816,-.232],.018,walnut)
  box(chair,0,.773,-.219,.49,.263,.083,0xb97644,'wood',.041).rotation.x=-.14
 }
 box(light,dx,2.945,dz,.085,.043,1.10,bronze)
 for(const s of [-1,1])rod(light,[dx,2.927,dz+s*.46],[dx,1.727,dz+s*.46],.006,black)
 box(light,dx,1.705,dz,.061,.061,1.63,bronze)
 box(light,dx,1.666,dz,.043,.019,1.605,gold)
 const fire=new T.PointLight(0xff9d55,1.4,1.85)
 fire.position.set(0,.63,-1.9);light.add(fire)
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
 // Merge stable components once, leaving the movable layers independent.
 for(const g of [base,slab,frame,boards,plaster,furn,trim,glass,light,terminals,soffit,ceilingGrid,...Object.values(wiring)])batch(g)
 let image=new T.Texture(photo)
 image.colorSpace=T.SRGBColorSpace;image.needsUpdate=true
 const print=new T.MeshBasicMaterial({map:image,transparent:true,depthWrite:false})
 const view=obj(world,new T.PlaneGeometry(),print,0,1.56,3.19)
 view.castShadow=view.receiveShadow=false;view.renderOrder=10
 const jambs=[]
 for(const s of [-1,1]){
  const g=group(portal);jambs.push(g)
  box(g,s*1.6,1.5,4.4,3.2,4.4,.28,0x6d4129,'wood')
  for(let n=0;n<11;n++)box(g,s*(n*.049+.027),1.5,4.57,.039,4.4,.084,0x815439,'wood')
  box(g,s*.005,1.5,4.58,.008,4.4,.071,gold)
  batch(g)
 }
 function replacePhoto(source){
  image.dispose()
  image=new T.Texture(source)
  image.colorSpace=T.SRGBColorSpace
  print.map=image
  image.needsUpdate=true
  resize()
 }
 const tan=Math.tan(eye.fov*Math.PI/360)
 function resize(){
  const {clientWidth:w,clientHeight:h}=canvas
  renderer.setPixelRatio(Math.min(1.4,devicePixelRatio,Math.sqrt(1820000/(w*h))))
  renderer.setSize(w,h,false)
  eye.aspect=w/h;eye.updateProjectionMatrix()
  const height=2*(6.4-view.position.z)*tan*1.01,ratio=image.image.naturalWidth/image.image.naturalHeight
  view.scale.set(height*Math.max(eye.aspect,ratio),height*Math.max(eye.aspect/ratio,1),1)
 }
 function draw(p,turn,entry=0){
  const portrait=eye.aspect<=1.1
  const edge=Math.min(p,7-p),outside=ramp(edge,.04,.96)
  const open=ramp(edge,0,.32),e=ramp(p,5.55,5.98)*(1-ramp(p,6.03,6.59))
  const rot=[0,.29,-.09,.49,.11,.14,.7,0]
  const tilt=[0,.545,.69,.63,.54,.36,.50,0]
  function blend(list){
   const i=Math.min(6,Math.floor(p))
   return lerp(list[i],list[i+1],smooth(p-i))
  }
  const approach = Math.max(1-smooth(Math.abs(p-3.5)*2),1-smooth(Math.abs(p-5.5)*2))
  const a=lerp(blend(rot)+turn*outside,p<4?.81:.012,approach),b=lerp(blend(tilt),p<4?.09:.05,approach)
  const radius=(portrait?Math.max(28,16.9/eye.aspect):Math.max(17,28/eye.aspect))*(1+.43*e)
  const dist=lerp(lerp(6.4,radius,Math.pow(outside,1.52)),p<4?4.5:5.86,approach)-entry*.19
  const center=lerp(1.56,1.32,outside)+.44*e
  const tx=p<4?-4.32*approach:0,tz=p<4?-.85*approach:0,ty=p<4?lerp(center,1.54,approach):center
  eye.position.set(tx+Math.sin(a)*dist*Math.cos(b)+turn*(1-outside),ty+Math.sin(b)*dist,tz+Math.cos(a)*dist*Math.cos(b))
  eye.lookAt(tx,ty,tz)
  const offset=outside*(1-approach)
  eye.setViewOffset(1000*eye.aspect,1000,portrait?0:-1000*eye.aspect*.179*offset,portrait?185*offset:0,1000*eye.aspect,1000)
  print.opacity=1-ramp(edge,.075,.22)
  view.visible=print.opacity>0
  for(const g of [base,slab,floor])g.visible=print.opacity<1
  portal.visible=edge<.39
  jambs.forEach((g,i)=>g.position.x=(i?1:-1)*(1.96*tan*eye.aspect*(1.025+open*6-entry*.64)))
  const finished=1-ramp(p,1.05,1.68)+ramp(p,4.09,4.91)
  const present=finished*(1-e)
  const build=(from,to)=>Math.max(1-ramp(p,1.12,1.98),ramp(p,from,to))
  const show=(obj,t)=>{obj.visible=t>.001;obj.scale.y=Math.max(.001,t)}
  show(boards,build(3.55,3.78));show(plaster,build(3.71,3.95))
  show(frame,build(2.04,2.52));show(pipes,build(2.55,2.99))
  frame.visible=frame.visible&&(plaster.scale.y<.995||e>.02)
  pipes.visible=pipes.visible&&(plaster.scale.y<.995||e>.02)
  ceilingGrid.visible=frame.visible
  ceilingGrid.scale.y=frame.scale.y
  ceilingGrid.position.y=e*1.83
  show(trim,present);show(furn,present);light.visible=present>.01
  if(print.opacity===1){trim.visible=furn.visible=light.visible=false;boards.visible=plaster.visible=false}
  terminals.visible=soffit.visible=plaster.scale.y>.99&&e<.02&&print.opacity<1
  light.position.y=2.965*(1-present);light.scale.y=Math.max(.001,present)
  glass.visible=e<.85;glass.position.x=e*1.4
  for(const [i,g] of planks.entries()){
   const t=Math.max(1-ramp(p,1.23,1.78),ramp(p,3.59+i*.006,3.73+i*.006))
   g.visible=t>.002;g.scale.z=Math.max(.001,t);g.position.z=(1-t)*-2.82
  }
  for(const [i,g] of [base,frame,pipes,boards,plaster].entries()){
   g.position.set(e*(i-2)*.995,(4-i)*e*.39,e*(i-2)*1.038)
  }
  floor.position.y=e*.1;slab.position.y=-e*.73
  renderer.render(world,eye)
 }
 function dispose(){
  world.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
  Object.values(maps).forEach(m=>m.dispose())
  image.dispose();sun.shadow.dispose();renderer.dispose()
 }
 return {resize,draw,dispose,replacePhoto}
}
