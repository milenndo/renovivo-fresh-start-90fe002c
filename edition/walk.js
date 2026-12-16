
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';

const $=id=>document.getElementById(id);
const MJ=JSON.parse(document.getElementById('mj').textContent);   // единствен източник на данни
const COARSE=matchMedia('(pointer:coarse)').matches;const H=MJ.object.H,EYE=1.6,PR=.22;
const fmt=v=>v.toFixed(2).replace('.',',');
const cv=$('c');
if(!cv.getContext('webgl2',{antialias:true})){
 document.body.innerHTML='<div style="padding:20px;text-align:center"><img src="/studio/model.webp" style="max-width:100%;max-height:70vh" alt="Модел на жилището"/><p>За движение в модела отворете страницата в браузър с включен WebGL 2.</p></div>'
 throw Error('WebGL unavailable')
}
const ren=new THREE.WebGLRenderer({canvas:cv,antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.35));
ren.outputColorSpace=THREE.SRGBColorSpace;
ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.15;
ren.shadowMap.enabled=!COARSE;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const sc=new THREE.Scene();sc.background=new THREE.Color('#efebe4');
const pm=new THREE.PMREMGenerator(ren);sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
const cam=new THREE.PerspectiveCamera(40,1,.05,200);cam.rotation.order='YXZ';
const ambient=new THREE.HemisphereLight('#f5f7ff','#c9bba8',0.85);sc.add(ambient);
const sun=new THREE.DirectionalLight('#fff1dc',1.1);sun.position.set(-4,10,6);sc.add(sun);sun.castShadow=true;sun.shadow.mapSize.set(COARSE?768:1024,COARSE?768:1024);sun.shadow.camera.left=-15;sun.shadow.camera.right=15;sun.shadow.camera.top=15;sun.shadow.camera.bottom=-15;sun.shadow.camera.far=50;sun.shadow.normalBias=.025;sun.shadow.bias=-.00015;sun.shadow.radius=3;
const headL=new THREE.PointLight('#ffe2bd',0,7,1.4);cam.add(headL);sc.add(cam);

/* ---------- материали ---------- */
const TL=new THREE.TextureLoader(),TX={},MC={};
const aniso=Math.min(8,ren.capabilities.getMaxAnisotropy());
function tex(n){if(TX[n])return TX[n];const t=TL.load(window.__B.tex[n]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;return TX[n]=t;}
function mat(id){if(MC[id])return MC[id];const d=MJ.materials[id]||{color:'#ff00ff'};
 const o={color:d.color||'#ffffff',roughness:d.rough??.8,metalness:d.metal??0,envMapIntensity:.38};
 if(d.tex){o.map=tex(d.tex);if(['oak','slats','linen','boucle','parquet','travertine','terrazzo','gres','gres_wood'].includes(d.tex)){o.bumpMap=o.map;o.bumpScale=['linen','boucle'].includes(d.tex)?.0015:.001;}}if(d.opacity!=null){o.transparent=true;o.opacity=d.opacity;o.depthWrite=false;}
 if(d.double)o.side=THREE.DoubleSide;if(d.emissive){o.emissive=new THREE.Color(d.emissive);o.emissiveIntensity=d.emI||1;}
 const m=new THREE.MeshStandardMaterial(o);m.userData.texM=d.texM;return MC[id]=m;}

/* ---------- геометрия (всичко в метри; план x→X, y→Z, височина→Y) ---------- */
const root=new THREE.Group();sc.add(root);
const gWalls=new THREE.Group(),gFloor=new THREE.Group(),gCeil=new THREE.Group(),gItems=new THREE.Group();root.add(gWalls,gFloor,gCeil,gItems);
function scaleUV(g,sx,sy){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*sx,uv.getY(i)*sy);}
function box(x0,y0,x1,y1,z0,z1,m,r=0,g=gItems){const w=Math.abs(x1-x0),d=Math.abs(y1-y0),h=z1-z0;if(w<=0||d<=0||h<=0)return null;
 const geo=r>0?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2-1e-3,h/2-1e-3,d/2-1e-3)):new THREE.BoxGeometry(w,h,d);
 if(m.map){const s=m.userData.texM||1;scaleUV(geo,Math.max(w,d)/s,h/s);}
 const o=new THREE.Mesh(geo,m);o.position.set((x0+x1)/2,(z0+z1)/2,(y0+y1)/2);g.add(o);return o;}
function cyl(x,y,d,z0,z1,m,seg=48,g=gItems){const o=new THREE.Mesh(new THREE.CylinderGeometry(d/2,d/2,z1-z0,seg),m);o.position.set(x,(z0+z1)/2,y);g.add(o);return o;}
function ring(x,y,z,R,r,m,plane,g=gItems){const o=new THREE.Mesh(new THREE.TorusGeometry(R,r,10,48),m);o.position.set(x,z,y);if(plane==='h')o.rotation.x=Math.PI/2;g.add(o);return o;}
function disc(x,y,z,r,face,m,g=gItems){const o=new THREE.Mesh(new THREE.CircleGeometry(r,32),m);o.position.set(x,z,y);if(face==='-y')o.rotation.y=Math.PI;else if(face==='down')o.rotation.x=Math.PI/2;g.add(o);return o;}
function cabinet(p,g){const [x0,y0,x1,y1]=p.rect,[z0,z1]=p.z,n=p.n,m=mat(p.mat);box(x0,y0,x1,y1,z0,z1,mat(p.body||'creamMatte'),0,g);
 const f=p.face,along=f==='+y'||f==='-y',L=along?Math.abs(x1-x0):Math.abs(y1-y0),st=L/n,A=along?Math.min(x0,x1):Math.min(y0,y1);const T=.018,e=.0015;
 for(let i=0;i<n;i++){const a=A+i*st+e,b=a+st-2*e;
  if(f==='+y')box(a,y1,b,y1+T,z0+.003,z1-.003,m,.004,g);else if(f==='-y')box(a,y0-T,b,y0,z0+.003,z1-.003,m,.004,g);
  else if(f==='+x')box(x1,a,x1+T,b,z0+.003,z1-.003,m,.004,g);else box(x0-T,a,x0,b,z0+.003,z1-.003,m,.004,g);
  if(p.handles!==false){const tall=z1-z0>1.2,hz0=tall?z0+.8:z1-.14,hz1=tall?z0+1.4:z1-.04,hc=(i%2?a+.03:b-.03),k=mat('black');
   if(f==='+y')box(hc-.006,y1+T,hc+.006,y1+.03,hz0,hz1,k,0,g);else if(f==='-y')box(hc-.006,y0-.03,hc+.006,y0-T,hz0,hz1,k,0,g);
   else if(f==='+x')box(x1+T,hc-.006,x1+.03,hc+.006,hz0,hz1,k,0,g);else box(x0-.03,hc-.006,x0-T,hc+.006,hz0,hz1,k,0,g);}}}
function chair(p,g){const gr=new THREE.Group(),b=mat(p.mat),o=mat(p.leg||'oak');
 const loc=(x0,y0,x1,y1,z0,z1,m,r)=>box(x0,y0,x1,y1,z0,z1,m,r,gr);
 loc(-.22,-.21,.22,.21,.44,.52,b,.04);loc(-.21,.12,.21,.20,.52,.90,b,.05);
 [[-.18,-.17],[.18,-.17],[-.18,.16],[.18,.16]].forEach(q=>loc(q[0]-.015,q[1]-.015,q[0]+.015,q[1]+.015,0,.44,o,.006));
 gr.position.set(p.pos[0],0,p.pos[1]);gr.rotation.y=THREE.MathUtils.degToRad(p.rot||0);g.add(gr);}
function rtable(p,g){const [x,y]=p.pos,d=p.d,h=p.h,o=mat('oak'),k=mat('black');cyl(x,y,d,h-.03,h,o,48,g);ring(x,y,h-.04,d/2-.02,.007,k,'h',g);ring(x,y,.02,d/2-.04,.007,k,'h',g);
 for(let a=0;a<3;a++){const t=a*2*Math.PI/3;cyl(x+Math.cos(t)*(d/2-.03),y+Math.sin(t)*(d/2-.03),.014,.02,h-.04,k,8,g);}}
function curtain(p,g){const m=mat(p.mat),[z0,z1]=p.z;for(let i=0;i<p.count;i++){const q=p.from+i*.09,dz=((i+(p.phase||0))%2)?.03:0;
 if(p.axis==='y')box(p.at+dz,q,p.at+dz+.012,q+.095,z0,z1,m,0,g);else box(q,p.at+dz,q+.095,p.at+dz+.012,z0,z1,m,0,g);}}
function arch(p,g){const W=p.w,Hh=p.h,r=W/2,s=new THREE.Shape();s.moveTo(0,0);s.lineTo(W,0);s.lineTo(W,Hh-r);s.absarc(r,Hh-r,r,0,Math.PI,false);s.lineTo(0,0);
 const o=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.012,bevelEnabled:false}),mat(p.mat));o.rotation.y=-Math.PI/2;o.position.set(p.wallX-.013,0,p.at);g.add(o);}
function floorlamp(p,g){const [x,y]=p.pos,k=mat('black');cyl(x,y,.3,0,.03,k,32,g);cyl(x,y,.022,.03,1.9,k,12,g);
 const c=new THREE.Mesh(new THREE.TorusGeometry(.7,.011,8,40,Math.PI/2),k);c.position.set(x+.7,1.9,y);g.add(c);
 const sh=new THREE.Mesh(new THREE.SphereGeometry(.2,28,14,0,Math.PI*2,0,Math.PI/2),k);sh.position.set(x+1.4,1.88,y);g.add(sh);disc(x+1.4,y,1.879,.17,'down',mat('led'),g);}
function faucet(p,g){const a=new THREE.Mesh(new THREE.TorusGeometry(.1,.012,8,24,Math.PI),mat('black'));a.position.set(p.pos[0],p.z,p.pos[1]);a.rotation.y=Math.PI/2;g.add(a);}

/* ---------- GLB (из JSON → assets) ---------- */
const GL=new GLTFLoader();GL.setMeshoptDecoder(MeshoptDecoder);const GC={};
function glbLoad(id){if(GC[id])return GC[id];const a=MJ.assets.glb[id];return GC[id]=fetch(window.__B.glb[a.export]).then(r=>r.arrayBuffer()).then(buf=>new Promise((res,rej)=>{GL.parse(buf,'',g=>{g.scene.traverse(o=>{if(o.isMesh&&o.material){['aoMap','lightMap'].forEach(k=>{const t=o.material[k];if(t&&t.channel===1&&!o.geometry.attributes.uv1){o.material[k]=null;o.material.needsUpdate=true;}});}});res(g.scene);},rej);}));}
const glbJobs=[];
function glb(p,g){glbJobs.push(glbLoad(p.model).then(src=>{const o=src.clone(true);
 o.traverse(m=>{if(m.isLight)m.visible=false;if(m.isMesh){const nm=m.material&&m.material.name||'';
  if(p.hide&&new RegExp(p.hide,'i').test(nm))m.visible=false;
  if(p.retex&&new RegExp(p.retex.match,'i').test(nm)){const mm=m.material.clone(),rm=mat(p.retex.mat);mm.map=rm.map;mm.color=rm.color.clone();m.material=mm;}}});
 const s=p.scale||1;o.scale.set(s,s,s);o.rotation.y=THREE.MathUtils.degToRad(p.rot||0);o.position.set(p.pos[0],p.z||0,p.pos[1]);g.add(o);}).catch(e=>console.warn('glb',p.model,e)));}

function part(p,g){switch(p.k){
 case 'box':box(p.rect[0],p.rect[1],p.rect[2],p.rect[3],p.z[0],p.z[1],mat(p.mat),p.round||0,g);break;
 case 'cyl':cyl(p.c[0],p.c[1],p.d,p.z[0],p.z[1],mat(p.mat),p.seg||48,g);break;
 case 'ring':ring(p.c[0],p.c[1],p.z,p.R,p.r,mat(p.mat),p.plane,g);break;
 case 'disc':disc(p.c[0],p.c[1],p.z,p.r,p.face,mat(p.mat),g);break;
 case 'cabinet':cabinet(p,g);break;case 'chair':chair(p,g);break;case 'roundtable':rtable(p,g);break;case 'curtain':curtain(p,g);break;
 case 'arch':arch(p,g);break;case 'floorlamp':floorlamp(p,g);break;case 'faucetarc':faucet(p,g);break;case 'glb':glb(p,g);break;}}

/* ---------- стени, отвори ---------- */
function shapeOf(poly,holes){const s=new THREE.Shape(poly.map(q=>new THREE.Vector2(q[0],-q[1])));(holes||[]).forEach(h=>s.holes.push(new THREE.Path(h.map(q=>new THREE.Vector2(q[0],-q[1])))));return s;}
function extr(poly,holes,z0,z1,m){const g=new THREE.ExtrudeGeometry(shapeOf(poly,holes),{depth:z1-z0,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,z0,0);const o=new THREE.Mesh(g,m);gWalls.add(o);return o;}
MJ.walls.forEach(w=>{extr(w.poly,w.holes,w.z[0],w.z[1],mat(w.mat));extr(w.poly,w.holes,w.z[1],w.z[1]+.01,mat('cap'));extr(w.poly,w.holes,-.2,0,mat('slab'));});
function winFrame(a,y0,b,y1,z0,z1){const horiz=(b-a)>(y1-y0),fw=.06,ft=.07,fm=mat('frame'),gm=mat('glass');
 const mk=(x0,x1,c0,c1,h0,h1)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,h1-h0,c1-c0),fm);o.position.set((x0+x1)/2,(h0+h1)/2,(c0+c1)/2);gWalls.add(o);};
 if(horiz){const yc=(y0+y1)/2;mk(a,b,yc-ft/2,yc+ft/2,z0,z0+fw);mk(a,b,yc-ft/2,yc+ft/2,z1-fw,z1);mk(a,a+fw,yc-ft/2,yc+ft/2,z0,z1);mk(b-fw,b,yc-ft/2,yc+ft/2,z0,z1);if(b-a>1.1){const m=(a+b)/2;mk(m-fw/2,m+fw/2,yc-ft/2,yc+ft/2,z0,z1);}
  const g=new THREE.Mesh(new THREE.BoxGeometry(b-a,z1-z0,.01),gm);g.position.set((a+b)/2,(z0+z1)/2,yc);gWalls.add(g);}
 else{const xc=(a+b)/2;mk(xc-ft/2,xc+ft/2,y0,y1,z0,z0+fw);mk(xc-ft/2,xc+ft/2,y0,y1,z1-fw,z1);mk(xc-ft/2,xc+ft/2,y0,y0+fw,z0,z1);mk(xc-ft/2,xc+ft/2,y1-fw,y1,z0,z1);if(y1-y0>1.1){const m=(y0+y1)/2;mk(xc-ft/2,xc+ft/2,m-fw/2,m+fw/2,z0,z1);}
  const g=new THREE.Mesh(new THREE.BoxGeometry(.01,z1-z0,y1-y0),gm);g.position.set(xc,(z0+z1)/2,(y0+y1)/2);gWalls.add(g);}}
const DOORS=[];const wm=mat('wall'),cap=mat('cap');
MJ.openings.forEach(o=>{const [x0,y0,x1,y1]=o.rect,top=o.sill+o.h;
 if(o.kind==='window'){if(o.sill>0)box(x0,y0,x1,y1,0,o.sill,wm,0,gWalls);box(x0,y0,x1,y1,top,H,wm,0,gWalls);box(x0,y0,x1,y1,H,H+.01,cap,0,gWalls);winFrame(Math.min(x0,x1),Math.min(y0,y1),Math.max(x0,x1),Math.max(y0,y1),o.sill,top);}
 else{box(x0,y0,x1,y1,top,H,wm,0,gWalls);box(x0,y0,x1,y1,H,H+.01,cap,0,gWalls);
  if(o.leaf!=='none')addDoor(o);}});
function addDoor(o){const k=o.swing,w=o.w,h=o.h,ax=o.axis,[a0,b0,a1,b1]=o.rect;
 const cx=(a0+a1)/2,cy=(b0+b1)/2;
 const px=ax==='y'?(o.leaf==='glass'?o.hinge[0]:cx):o.hinge[0],pz=ax==='x'?cy:o.hinge[1];
 const piv=new THREE.Group();piv.position.set(px,0,pz);gWalls.add(piv);
 const bx=(wd,ht,dp,x,y,z,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(wd,ht,dp),m);q.position.set(x,y,z);piv.add(q);return q;};
 const lm=[];
 if(o.leaf==='glass'){const f=mat('black');bx(w,h,.01,w/2,h/2,0,mat('glass'));bx(.04,h,.05,.02,h/2,0,f);bx(.04,h,.05,w-.02,h/2,0,f);
  [0,.52,1.04,1.56,h-.04].forEach(z=>bx(w,.04,.05,w/2,z+.02,0,f));bx(.03,h,.05,w/2,h/2,0,f);}
 else{const m=mat(o.leafMat||'cream');bx(w,h,.04,w/2,h/2,0,m);bx(.12,.02,.05,w-.14,1.01,0,mat('black'));}
 // затворено → отворено (ъгли около оста Y; локално крилото е по +X)
 const T0=ax==='x'?0:-Math.PI/2,T1=ax==='x'?-k*Math.PI/2:(k>0?0:-Math.PI);
 piv.rotation.y=T0;DOORS.push({piv,T0,T1,t:0,c:[cx,cy]});}

/* ---------- помещения ---------- */
const bbox=p=>{const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];};
const rooms=MJ.rooms.map(r=>{const b=bbox(r.poly);return Object.assign({},r,{b,w:b[2]-b[0],d:b[3]-b[1],c:[(b[0]+b[2])/2,(b[1]+b[3])/2]});});
const floors=[];
rooms.forEach(r=>{const fm=mat(r.floor),ts=fm.userData.texM||1;
 const fg=new THREE.ShapeGeometry(shapeOf(r.poly));fg.rotateX(-Math.PI/2);const pos=fg.attributes.position,uv=fg.attributes.uv;for(let i=0;i<pos.count;i++)uv.setXY(i,pos.getX(i)/ts,pos.getZ(i)/ts);
 const f=new THREE.Mesh(fg,fm);f.position.y=.001;f.userData.room=r;gFloor.add(f);floors.push(f);
 const cg=new THREE.ShapeGeometry(shapeOf(r.poly));cg.rotateX(-Math.PI/2);const ce=new THREE.Mesh(cg,new THREE.MeshStandardMaterial({color:'#f1ede4',roughness:1,side:THREE.BackSide}));ce.position.y=r.h;if(!r.open)gCeil.add(ce);
 const sg=new THREE.Mesh(new THREE.BoxGeometry(r.w,.2,r.d),mat('slab'));sg.position.set(r.c[0],-.1,r.c[1]);gFloor.add(sg);
 const l=document.createElement('div');l.className='lbl';l.innerHTML='<b>'+r.name+'</b><span>'+fmt(r.w)+' × '+fmt(r.d)+' m</span>';l.onclick=()=>enterRoom(r);$('labels').appendChild(l);r.el=l;r.v=new THREE.Vector3(r.c[0],.05,r.c[1]);});
MJ.items.forEach(it=>{const g=new THREE.Group();g.name=it.name;g.userData={id:it.id,layer:it.layer,ifc:it.ifc,room:it.room};gItems.add(g);it.parts.forEach(p=>part(p,g));});
// Rendering-only enhancement; model geometry and navigation remain unchanged.
function applySurfaceShadows(){root.traverse(o=>{if(!o.isMesh)return;const ms=Array.isArray(o.material)?o.material:[o.material];o.receiveShadow=true;o.castShadow=!ms.some(m=>m.transparent||m.opacity<1)&&!gCeil.children.includes(o);});}
applySurfaceShadows();Promise.allSettled(glbJobs).then(applySurfaceShadows);
// Soft window-local daylight, derived from existing opening coordinates.
const daylight=[];for(const w of MJ.openings.filter(o=>o.kind==='window')){const [a,b,c,d]=w.rect;const x=(a+c)/2,z=(b+d)/2;const l=new THREE.PointLight('#edf4ff',5,4.5,2);l.position.set(x,w.sill+w.h*.65,z);sc.add(l);daylight.push(l);l.visible=false;}
const chip=$('chip');chip.style.display='block';Promise.all(glbJobs).then(()=>chip.style.display='none');

/* ---------- колизии: ръбове на стени + рамки на прозорци ---------- */
const SEG=[];const ring2=(pts)=>{for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];SEG.push([a[0],a[1],b[0],b[1]]);}};
MJ.walls.forEach(w=>{ring2(w.poly);(w.holes||[]).forEach(ring2);});
MJ.openings.filter(o=>o.kind==='window').forEach(o=>{const [a,b,c,d]=o.rect;ring2([[a,b],[c,b],[c,d],[a,d]]);});
function inRooms(x,y){return rooms.some(r=>x>=r.b[0]-.4&&x<=r.b[2]+.4&&y>=r.b[1]-.4&&y<=r.b[3]+.4);}
const COL=(MJ.colliders||[]).map(c=>c.rect),PF=.17;
function push(p){for(let it=0;it<3;it++){for(const r of COL){const cx=Math.max(r[0],Math.min(p.x,r[2])),cy=Math.max(r[1],Math.min(p.y,r[3])),ex=p.x-cx,ey=p.y-cy,d=Math.hypot(ex,ey);if(d<PF){if(d>1e-6){p.x+=ex/d*(PF-d);p.y+=ey/d*(PF-d);}else{const l=p.x-r[0],rr=r[2]-p.x,t=p.y-r[1],b=r[3]-p.y,m=Math.min(l,rr,t,b);if(m===l)p.x=r[0]-PF;else if(m===rr)p.x=r[2]+PF;else if(m===t)p.y=r[1]-PF;else p.y=r[3]+PF;}}}
 for(const s of SEG){const dx=s[2]-s[0],dy=s[3]-s[1],l2=dx*dx+dy*dy;let t=l2?((p.x-s[0])*dx+(p.y-s[1])*dy)/l2:0;t=Math.max(0,Math.min(1,t));
  const cx=s[0]+t*dx,cy=s[1]+t*dy,ex=p.x-cx,ey=p.y-cy,d=Math.hypot(ex,ey);if(d<PR&&d>1e-6){p.x+=ex/d*(PR-d);p.y+=ey/d*(PR-d);}}}}
function tryMove(dx,dy){const o={x:P.x,y:P.y};const n={x:P.x+dx,y:P.y+dy};push(n);if(!inRooms(n.x,n.y)){n.x=o.x;n.y=o.y;}
 const moved=Math.hypot(n.x-o.x,n.y-o.y);P.x=n.x;P.y=n.y;return moved;}

/* ---------- състояние ---------- */
const P={x:MJ.start.pos[0],y:MJ.start.pos[1]};window.__metra={sc,THREE,P,get yaw(){return yaw},get mode(){return mode}};let yaw=0,pitch=0,mode='dh',target=null,curRoom=null;
const faceTo=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1]);
yaw=faceTo(MJ.start.pos,MJ.start.look);
const ctl=new OrbitControls(cam,cv);ctl.enableDamping=true;ctl.maxPolarAngle=Math.PI*.49;ctl.minDistance=3;ctl.maxDistance=45;
const bb=bbox(MJ.rooms.flatMap(r=>r.poly));const mid=[(bb[0]+bb[2])/2,(bb[1]+bb[3])/2];
let dhPos=new THREE.Vector3(mid[0]-5,17,mid[1]+11),dhTgt=new THREE.Vector3(mid[0],0,mid[1]);
cam.position.copy(dhPos);ctl.target.copy(dhTgt);ctl.update();
const marker=new THREE.Mesh(new THREE.SphereGeometry(.16,16,12),new THREE.MeshBasicMaterial({color:'#c8102e'}));marker.visible=false;sc.add(marker);

function roomAt(x,y){return rooms.find(r=>x>=r.b[0]-.02&&x<=r.b[2]+.02&&y>=r.b[1]-.02&&y<=r.b[3]+.02)||null;}
let bob=0,bobT=0;
function setCam(){cam.position.set(P.x,EYE+bob,P.y);cam.rotation.set(pitch,yaw+Math.PI,0);}
function card(){const r=roomAt(P.x,P.y)||curRoom;if(r===curRoom&&card.done)return;curRoom=r;card.done=1;
 $('card').innerHTML=r?'Вие сте в: <b>'+r.name+'</b><br><i>'+fmt(r.w)+' × '+fmt(r.d)+' m · '+String(r.area).replace('.',',')+' m² · '+(r.open?'открита, условни размери':'таван '+fmt(r.h)+' m')+'</i>':'';}
function msg(t){const m=$('msg');m.textContent=t;m.style.opacity=1;clearTimeout(msg.t);msg.t=setTimeout(()=>m.style.opacity=0,4200);}

/* ---------- режими ---------- */
let tourI=0,tourT=0,tourV=null,tourOn=false;
function setMode(m){
 if(mode==='dh'&&m!=='dh'){dhPos.copy(cam.position);dhTgt.copy(ctl.target);}
 mode=m;target=null;tourOn=false;document.body.className=m==='dh'?'dh':m;
 document.querySelectorAll('#bar [data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
 const dh=m==='dh';ctl.enabled=dh;gCeil.visible=true;marker.visible=dh;rooms.forEach(r=>r.el.style.display=dh?'':'none');
 headL.intensity=0;ambient.intensity=dh?1.15:.85;sun.intensity=dh?1.5:.65;daylight.forEach(l=>l.visible=!dh);cam.fov=dh?modelFov():70;cam.updateProjectionMatrix();
 if(dh){cam.rotation.order='XYZ';cam.position.copy(dhPos);ctl.target.copy(dhTgt);ctl.update();marker.position.set(P.x,1.75,P.y);}
 else{cam.rotation.order='YXZ';card.done=0;setCam();}
 if(m==='walk')msg(COARSE?'Ляв палец: напред / назад · десен палец: завой':'Влачи за гледане · докосни пода за придвижване · WASD');
 if(m==='tour'){tourOn=true;tourI=0;tourT=0;bob=0;startStop();msg('Обиколка — докосни екрана, за да поемеш управлението');}
 else bob=0;
 if(!dh)$('mapw').style.display=mapHidden?'none':'',$('mapo').style.display=mapHidden?'block':'none';
}
function enterRoom(r){const v=MJ.views.find(v=>v.room===r.id);if(v){P.x=v.pos[0];P.y=v.pos[1];yaw=faceTo(v.pos,v.look);}else{P.x=r.c[0];P.y=r.c[1];}pitch=0;setMode('walk');}
/* ---- обиколка: човек, който ходи (A* + изглаждане) ---- */
const TOUR=MJ.tour&&MJ.tour.length?MJ.tour:MJ.views;
function freeAt(x,y,m){if(!inRooms(x,y))return false;const a=PR+m,b=PF+m;
 for(const s of SEG){const dx=s[2]-s[0],dy=s[3]-s[1],l2=dx*dx+dy*dy;let t=l2?((x-s[0])*dx+(y-s[1])*dy)/l2:0;t=Math.max(0,Math.min(1,t));if(Math.hypot(x-s[0]-t*dx,y-s[1]-t*dy)<a)return false;}
 for(const r of COL){if(Math.hypot(x-Math.max(r[0],Math.min(x,r[2])),y-Math.max(r[1],Math.min(y,r[3])))<b)return false;}return true;}
function clearSeg(a,b,m){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.ceil(d/.05));for(let i=0;i<=n;i++){if(!freeAt(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,m))return false;}return true;}
function planPath(a,b){for(const m of [.08,.04,0,-.05]){const r=planPath1(a,b,m);if(r)return r;}console.error('no path');return [a,b];}
function planPath1(a,b,M){const G=.05,K=(i,j)=>i*1000+j;
 const si=Math.round(a.x/G),sj=Math.round(a.y/G),ei=Math.round(b.x/G),ej=Math.round(b.y/G);
 const H=[],push=n=>{H.push(n);let i=H.length-1;while(i>0){const p=(i-1)>>1;if(H[p].f<=H[i].f)break;[H[p],H[i]]=[H[i],H[p]];i=p;}},
  pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let m=i,L=2*i+1,R=L+1;if(L<H.length&&H[L].f<H[m].f)m=L;if(R<H.length&&H[R].f<H[m].f)m=R;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m;}}return t;};
 const gm=new Map([[K(si,sj),0]]),done=new Set(),fc=new Map(),fr=(i,j)=>{const k=K(i,j);let v=fc.get(k);if(v===undefined){v=freeAt(i*G,j*G,M);fc.set(k,v);}return v;};
 push({i:si,j:sj,g:0,f:0,par:null});let found=null;
 while(H.length){const c=pop(),ck=K(c.i,c.j);if(done.has(ck))continue;done.add(ck);if(c.i===ei&&c.j===ej){found=c;break;}
  for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){if(!di&&!dj)continue;const ni=c.i+di,nj=c.j+dj,nk=K(ni,nj);if(done.has(nk))continue;
   if(!(ni===ei&&nj===ej)&&!fr(ni,nj))continue;if(di&&dj&&(!fr(c.i+di,c.j)||!fr(c.i,c.j+dj)))continue;
   const g=c.g+(di&&dj?1.414:1)*G;if(gm.has(nk)&&gm.get(nk)<=g)continue;gm.set(nk,g);push({i:ni,j:nj,g,f:g+Math.hypot(ni-ei,nj-ej)*G,par:c});}}
 if(!found)return null;const pts=[];for(let c=found;c;c=c.par)pts.push({x:c.i*G,y:c.j*G});pts.reverse();pts[0]={x:a.x,y:a.y};pts[pts.length-1]={x:b.x,y:b.y};
 const out=[pts[0]];let anc=0;while(anc<pts.length-1){let far=anc+1;for(let q=pts.length-1;q>anc+1;q--){if(clearSeg(pts[anc],pts[q],M-.03)){far=q;break;}}out.push(pts[far]);anc=far;}return out;}
let tw=null;
function startStop(){tourV=TOUR[tourI%TOUR.length];const from={x:P.x,y:P.y},to={x:tourV.pos[0],y:tourV.pos[1]};
 tw={path:planPath(from,to),seg:1,phase:'walk',t:0,sweep:0,look:tourV.look};card.done=0;if(!tourI&&!tw.path.length)tw.phase='stand';}
function tourStep(dt){if(!tw)return;
 if(tw.phase==='walk'){const p=tw.path;if(tw.seg>=p.length){tw.phase='stand';tw.t=0;tw.base=yaw;tw.face=faceTo(tourV.pos,tw.look);return;}
  const tgt=p[tw.seg],dx=tgt.x-P.x,dy=tgt.y-P.y,d=Math.hypot(dx,dy),st=1.05*dt;
  // поглед към посоката на ходене (с леко изпреварване към следващата точка)
  let da=Math.atan2(dx,dy)-yaw;da=Math.atan2(Math.sin(da),Math.cos(da));yaw+=da*Math.min(1,dt*4);
  if(d<=st){P.x=tgt.x;P.y=tgt.y;tw.seg++;}else{P.x+=dx/d*st;P.y+=dy/d*st;}
  tw.ph=(tw.ph||0)+dt*6.6;bob=Math.sin(tw.ph)*.022;pitch+=(-.03-pitch)*Math.min(1,dt*3);}
 else{tw.t+=dt;bob*=1-Math.min(1,dt*6);const D=6.5;
  // обръща се към обекта, после плавно огледва наляво и надясно
  let da=tw.face-yaw;da=Math.atan2(Math.sin(da),Math.cos(da));
  if(tw.t<1.2){yaw+=da*Math.min(1,dt*3.5);}else{const u=(tw.t-1.2)/(D-1.2);const tg=tw.face+Math.sin(u*Math.PI*2)*.75;let d2=tg-yaw;d2=Math.atan2(Math.sin(d2),Math.cos(d2));yaw+=d2*Math.min(1,dt*3);}
  pitch+=(-.04-pitch)*Math.min(1,dt*3);
  if(tw.t>=D){tourI++;startStop();}}}
document.querySelectorAll('#bar [data-m]').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
$('fs').onclick=()=>{try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>msg('Цял екран не е позволен тук'));}catch(e){msg('Цял екран не е позволен тук');}};
$('ib').onclick=()=>{const c=$('credits');c.style.display=c.style.display==='block'?'none':'block';};
let mapHidden=false;$('mapx').onclick=()=>{mapHidden=true;$('mapw').style.display='none';$('mapo').style.display='block';};$('mapo').onclick=()=>{mapHidden=false;$('mapw').style.display='';$('mapo').style.display='none';};

/* ---------- вход: Walk ---------- */
const keys={};addEventListener('keydown',e=>{keys[e.code]=1;if(tourOn&&/^(Key[WASD]|Arrow)/.test(e.code))setMode('walk');});addEventListener('keyup',e=>keys[e.code]=0);
const ray=new THREE.Raycaster(),pt=new THREE.Vector2();
const ST={mv:null,lk:null,drag:null},SR=58;let mvAxis=0,lkAxis=0;
const stkL=$('stkL'),stkR=$('stkR');
function showStick(el,x,y){el.style.display='block';el.style.left=x+'px';el.style.top=y+'px';el.firstElementChild.style.transform='translate(-50%,-50%)';}
function knob(el,dx,dy){el.firstElementChild.style.transform='translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px))';}
function tapMove(e){pt.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);ray.setFromCamera(pt,cam);const h=ray.intersectObjects(floors,false)[0];if(h&&inRooms(h.point.x,h.point.z))target={x:h.point.x,y:h.point.z};}
cv.addEventListener('pointerdown',e=>{if(mode==='dh')return;if(tourOn)setMode('walk');try{cv.setPointerCapture(e.pointerId);}catch(_){}
 const o={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now(),moved:0,touch:e.pointerType==='touch'};
 if(o.touch){const left=e.clientX<innerWidth*.5;o.role=left?'mv':'lk';if(ST[o.role]){return;}ST[o.role]=o;showStick(left?stkL:stkR,e.clientX,e.clientY);}
 else ST.drag=o;});
cv.addEventListener('pointermove',e=>{if(mode==='dh')return;
 for(const r of ['mv','lk']){const o=ST[r];if(!o||o.id!==e.pointerId)continue;let dx=e.clientX-o.sx,dy=e.clientY-o.sy;if(Math.hypot(e.clientX-o.sx,e.clientY-o.sy)>8)o.moved=1;
  const l=Math.hypot(dx,dy);if(l>SR){dx*=SR/l;dy*=SR/l;}knob(r==='mv'?stkL:stkR,dx,dy);
  if(r==='mv')mvAxis=Math.abs(dy)<6?0:-dy/SR;else{lkAxis=Math.abs(dx)<6?0:-dx/SR;const ddy=e.clientY-o.y;o.y=e.clientY;pitch=Math.max(-1.2,Math.min(1.2,pitch-ddy*.004));}}
 const d=ST.drag;if(d&&d.id===e.pointerId){const dx=e.clientX-d.x,dy=e.clientY-d.y;d.x=e.clientX;d.y=e.clientY;if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)>6)d.moved=1;
  if(d.moved){yaw-=dx*.0052;pitch=Math.max(-1.2,Math.min(1.2,pitch-dy*.0042));}}});
function endPtr(e){for(const r of ['mv','lk']){const o=ST[r];if(!o||o.id!==e.pointerId)continue;ST[r]=null;(r==='mv'?stkL:stkR).style.display='none';if(r==='mv')mvAxis=0;else lkAxis=0;
  if(e.type==='pointerup'&&!o.moved&&performance.now()-o.t<350)tapMove(e);}
 const d=ST.drag;if(d&&d.id===e.pointerId){ST.drag=null;if(e.type==='pointerup'&&!d.moved&&performance.now()-d.t<400)tapMove(e);}}
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',endPtr);
$('map').addEventListener('pointerdown',e=>{const c=$('map').getBoundingClientRect();const x=(e.clientX-c.left-mp.ox)/mp.s,y=(e.clientY-c.top-mp.oy)/mp.s;
 if(inRooms(x,y)&&roomAt(x,y)){if(tourOn)setMode('walk');P.x=x;P.y=y;target=null;}e.stopPropagation();});

/* ---------- мини-план ---------- */
const mc=$('map'),mx=mc.getContext('2d');const mp={s:1,ox:0,oy:0};
function mapSetup(){const dpr=Math.min(devicePixelRatio,1.35),w=150,h=166;mc.width=w*dpr;mc.height=h*dpr;mx.setTransform(dpr,0,0,dpr,0,0);
 const pad=6,s=Math.min((w-2*pad)/(bb[2]-bb[0]+.5),(h-2*pad)/(bb[3]-bb[1]+.5));mp.s=s;mp.ox=pad-(bb[0]-.25)*s;mp.oy=pad-(bb[1]-.25)*s;}
mapSetup();
function drawMap(){const {s,ox,oy}=mp,X=x=>ox+x*s,Y=y=>oy+y*s;mx.clearRect(0,0,150,166);
 rooms.forEach(r=>{mx.beginPath();r.poly.forEach((q,i)=>i?mx.lineTo(X(q[0]),Y(q[1])):mx.moveTo(X(q[0]),Y(q[1])));mx.closePath();mx.fillStyle=r===curRoom?'#f3d9cf':'#efe9dd';mx.fill();});
 mx.fillStyle='#3a3733';MJ.walls.forEach(w=>{mx.beginPath();[w.poly,...(w.holes||[])].forEach(pl=>{pl.forEach((q,i)=>i?mx.lineTo(X(q[0]),Y(q[1])):mx.moveTo(X(q[0]),Y(q[1])));mx.closePath();});mx.fill('evenodd');});
 mx.fillStyle='#8fb4c4';MJ.openings.filter(o=>o.kind==='window').forEach(o=>mx.fillRect(X(o.rect[0]),Y(o.rect[1]),(o.rect[2]-o.rect[0])*s,(o.rect[3]-o.rect[1])*s));
 const px=X(P.x),py=Y(P.y),a=Math.atan2(Math.cos(yaw),Math.sin(yaw)),fv=.62;
 mx.beginPath();mx.moveTo(px,py);mx.arc(px,py,34,a-fv/2,a+fv/2);mx.closePath();mx.fillStyle='rgba(200,16,46,.28)';mx.fill();
 mx.beginPath();mx.arc(px,py,4.2,0,7);mx.fillStyle='#c8102e';mx.fill();mx.strokeStyle='#fff';mx.lineWidth=1.5;mx.stroke();}

/* ---------- цикъл ---------- */
function modelFov(){return Math.max(40,2*Math.atan(.385*innerHeight/innerWidth)*180/Math.PI)}
function rs(){const w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;if(mode==="dh")cam.fov=modelFov();cam.updateProjectionMatrix();}
addEventListener('resize',rs);rs();
const v3=new THREE.Vector3();let last=performance.now(),fadeBusy=false;
function labels(){for(const r of rooms){v3.copy(r.v).project(cam);const ok=v3.z<1&&Math.abs(v3.x)<1.1&&Math.abs(v3.y)<1.1;r.el.style.visibility=ok?'visible':'hidden';if(ok)r.el.style.transform='translate('+((v3.x*.5+.5)*innerWidth)+'px,'+((-v3.y*.5+.5)*innerHeight)+'px) translate(-50%,-50%)';}}
function frame(){requestAnimationFrame(frame);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 if(mode==='dh'){ctl.update();labels();}
 else{
  if(mode==='walk'){if(!(mvAxis||keys.KeyW||keys.KeyS||keys.ArrowUp||keys.ArrowDown))bob*=1-Math.min(1,dt*8);let fx=Math.sin(yaw),fy=Math.cos(yaw),rx=-Math.cos(yaw),ry=Math.sin(yaw),mxv=0,myv=0;
   if(mvAxis){mxv+=fx*mvAxis;myv+=fy*mvAxis;}if(lkAxis)yaw+=lkAxis*Math.abs(lkAxis)*2.2*dt;if(keys.KeyW||keys.ArrowUp){mxv+=fx;myv+=fy;}if(keys.KeyS||keys.ArrowDown){mxv-=fx;myv-=fy;}if(keys.KeyD||keys.ArrowRight){mxv+=rx;myv+=ry;}if(keys.KeyA||keys.ArrowLeft){mxv-=rx;myv-=ry;}
   if(mxv||myv){target=null;const l=Math.hypot(mxv,myv),sp=1.7*Math.min(1,l);const mv=tryMove(mxv/l*sp*dt,myv/l*sp*dt);bobT+=mv*5.2;bob=Math.sin(bobT)*.018;}
   else if(target){const dx=target.x-P.x,dy=target.y-P.y,d=Math.hypot(dx,dy);if(d<.08)target=null;else{const st=Math.min(d,1.7*dt);const mv=tryMove(dx/d*st,dy/d*st);if(mv<st*.25)target=null;
     let da=Math.atan2(dx,dy)-yaw;da=Math.atan2(Math.sin(da),Math.cos(da));yaw+=da*Math.min(1,dt*3);}}
  }else if(tourOn&&tourV){tourStep(dt);}
  setCam();card();drawMap();}
 DOORS.forEach(d=>{const near=mode!=='dh'&&Math.hypot(P.x-d.c[0],P.y-d.c[1])<1.3;d.t+=((near?1:0)-d.t)*Math.min(1,dt*5);d.piv.rotation.y=d.T0+(d.T1-d.T0)*d.t;});
 ren.render(sc,cam);}
window.__metra.t={planPath,clearSeg,tourStep,startStop,freeAt,get tourI(){return tourI},get tw(){return tw},setTour(){tourOn=true;tourI=0;startStop();},setYaw(v){yaw=v}};
$('load').style.display='none';frame();
