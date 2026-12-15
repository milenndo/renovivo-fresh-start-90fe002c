import {roomSize,sofa,coffee,dining,chairs,hearth,entry,points,routes} from './layout.js'

// Generate a top view directly from the same world coordinates as the 3D model.
export function setupPlan(root){
 const dialog=root.querySelector('dialog'),buttons=[...dialog.querySelectorAll('[data-view]')]
 const ink='#5d5041',wood='#c9a578',paper='#fbfaf5',stone='#c8c0af'
 const palette={light:'#a86109',power:'#a12e21',data:'#006c73'}
 const rect=([x,z,w,d],fill,rx=.01,stroke=ink)=>'<rect x="'+(x-w/2)+'" y="'+(z-d/2)+'" width="'+w+'" height="'+d+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'"/>'
 const dot=(x,z,r,fill,stroke=ink)=>'<circle cx="'+x+'" cy="'+z+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>'
 const path=(p,c,w)=>'<path d="'+p+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>'
 const label=(x,z,title,size=.22)=>'<text x="'+x+'" y="'+z+'" text-anchor="middle" fill="#362b20" font-size="'+size+'">'+title+'</text>'
 const [dx,dz,dw,dd]=dining,[sx,sz,sw,sd]=sofa
 const room=rect([0,0,9,6],'#f4f0e7',0)+rect([0,-3.08,9.3,.16],ink)+
  [[-3,entry[0]],[entry[1],3]].map(([a,b])=>rect([-4.58,(a+b)/2,.16,b-a],ink)).join('')+
  rect([4.55,0,.09,6],'#c2d2ce')+path('M4.6 -3 v6',ink,.02)+
  rect(hearth,stone)+rect([0,-2.61,2.4,.74],'#dad2c5')+rect([0,-2.215,1.58,.075],ink)+
  label(0,-2.54,'Камина')+label(-4.05,-1.52,'Вход')+
  label(0,-3.53,roomSize.x+' м')+path('M-4.5 -3.58 v.21 m0 -.1 H4.5 m0 -.11 v.21',ink,.014)+
  '<g transform="rotate(90)">'+label(0,-4.98,roomSize.z+' м')+path('M-3 -4.95 v.21 m0 -.1 H3 m0 -.11 v.21',ink,.014)+'</g>'
 const furniture=rect([-2.76,-2.595,3.05,.45],wood)+rect([2.78,-2.58,2.04,.44],wood)+
  rect([-2.89,.97,2.72,3.67],'#e8dfcd',.02,'#c7bca9')+
  rect(sofa,paper,.11)+[-1,0,1].map(n=>rect([sx+.126,sz+n*.91,sw-.27,.9],paper,.072)).join('')+
  dot(...coffee,wood)+dot(coffee[0],coffee[1]-.12,.135,stone)+
  '<ellipse cx="'+dx+'" cy="'+dz+'" rx="'+dw/2+'" ry="'+dd/2+'" fill="'+wood+'" stroke="'+ink+'"/>'+
  chairs.map(([x,z,r])=>'<g transform="translate('+x+' '+z+') rotate('+(-r*180/Math.PI)+')">'+rect([0,0,.48,.46],'#dab78d',.077)+rect([0,-.214,.48,.065],ink,.032)+'</g>').join('')
 const notes={
  furniture:'Входът води към свободната зона пред камината. Диванът е вляво, а масата за шестима е до прозорците.',
  light:'Ключове при входа, четири луни, пендел по оста на масата и отделни изводи за библиотеката и скритото осветление.',
  power:'Два блока с контакти в двата края на дивана и два до ниския шкаф. Мрежовата розетка е отбелязана в зелено.',
  all:'Охра за осветление, червено за контакти и зелено за мрежа. Вертикалните спускания се виждат в 3D изгледа.'
 }
 function render(mode){
  const show=kind=>kind===mode||mode==='all'||(mode==='power'&&kind==='data')
  const runs=routes.filter(r=>show(r.kind)).map(({vertices,kind})=>path('M'+vertices.map(([x,,z])=>x+' '+z).join(' L'),palette[kind],.048)).join('')
  const terminals=points.map(([kind,[x,,z],host,title],i)=>{
   if(!show(kind))return ''
   const color=palette[kind]
   const symbol=host==='ceiling'?dot(x,z,.117,paper,color)+dot(x,z,.049,color,color):
    rect([x,z,.21,.15],color,.024,paper)
   return '<g><title>'+title+'</title>'+symbol+(i===5?path('M'+x+' '+(z-.78)+'v1.56',color,.058):'')+'</g>'
  }).join('')
  const svg=dialog.querySelector('svg')
  svg.innerHTML='<g stroke-width=".017">'+room+'<g opacity="'+(mode==='furniture'?1:.45)+'">'+furniture+'</g>'+runs+terminals+'</g>'
  dialog.querySelector('p').textContent=notes[mode]
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===mode)))
 }
 root.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{render(b.dataset.plan);dialog.showModal()})
 buttons.forEach(b=>b.onclick=()=>render(b.dataset.view))
 dialog.querySelector('.dismiss').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
}
