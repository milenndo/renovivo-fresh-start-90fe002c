(()=>{
 const $=s=>document.querySelector(s)
 const all=s=>[...document.querySelectorAll(s)]
 const menu=$('.menu')
 function toggle(open){
  menu.setAttribute('aria-expanded',String(open))
  $('header').classList.toggle('open',open)
  if(open)$('#nav a').focus()
 }
 menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}})
 document.addEventListener('click',e=>{if(!e.target.closest('header'))toggle(false)})
 document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggle(false)})
 all('[data-photo]').forEach(d=>d.addEventListener('toggle',()=>{
  if(!d.open)return
  all('[data-photo]').forEach(other=>{if(d!==other)other.open=false})
  const img=$('.process img')
  img.src=d.dataset.photo
  img.alt=d.querySelector('summary').lastChild.textContent
 }))
 all('[data-report]').forEach((el,i)=>el.onclick=()=>{
  all('[data-report]').forEach(b=>b.setAttribute('aria-pressed',String(el===b)))
  all('[data-screen]').forEach((r,j)=>r.hidden=i!==j)
  all('.report').forEach((r,j)=>r.hidden=i!==j)
 })
 const calc=$('.calc')
 if(calc){
  const {areas,sums,extra,works,standardNotes,defaults}=JSON.parse(calc.dataset.budget),query=new URLSearchParams(location.search)
  const area=$('#area'),out=$('output'),cta=$('.calc a'),pick=name=>$('.calc [name='+name+']:checked').value,boxes=all('.calc [type=checkbox]')
  const size=Number(query.get('area'));if(size>0)area.value=size
  for(const name of ['work','baths','level'])all('.calc [name='+name+']').forEach(r=>{if(r.value===query.get(name))r.checked=true})
  let chosen=boxes.some(b=>query.has(b.name))
  if(chosen)boxes.forEach(b=>b.checked=query.get(b.name)==='1')
  const number=n=>new Intl.NumberFormat('fr-FR').format(n),money=([low,high])=>'от '+number(low)+' до '+number(high)+' €'
  function between(row,size){
   const i=Math.max(1,areas.findIndex(a=>a>=size)),t=(size-areas[i-1])/(areas[i]-areas[i-1])
   return [0,1].map(k=>Math.round((row[i-1][k]+(row[i][k]-row[i-1][k])*t)/500)*500)
  }
  function recalc(){
   const size=area.valueAsNumber,kind=pick('work'),level=pick('level'),baths=pick('baths'),known=area.validity.valid,valid=size>0&&size<=1000
   // Базов стига до мебелите; от Стандарт нагоре мебелите по поръчка са включени, докато клиентът не избере друго.
   if(!chosen)boxes.forEach(b=>b.checked=defaults[level].includes(b.name))
   $('#levelNote').textContent=standardNotes[level];$('#workIn').textContent=works.find(w=>w.id===kind).included
   cta.href='/konsultacia?'+(valid?'area='+size+'&':'')+'work='+kind+'&level='+level+'&baths='+baths+boxes.map(b=>'&'+b.name+'='+(b.checked?1:0)).join('')+'&type='+(kind==='new'?'new':'old')+'&goal=turnkey#forma'
   $('.calc-sums').hidden=!known
   if(!known){out.textContent=valid?'Смятаме след оглед':'Въведете площта';return}
   const total=between(sums[kind][level][baths-1],size)
   $('[data-sum=works]').textContent=money(total)
   boxes.forEach(b=>{
    const cell=$('[data-sum='+b.name+']');cell.parentNode.hidden=!b.checked
    if(!b.checked)return
    const part=between(extra[b.name][level],size);cell.textContent=money(part);total[0]+=part[0];total[1]+=part[1]
   })
   out.textContent=money(total)
  }
  calc.addEventListener('input',e=>{if(e.target.type==='checkbox')chosen=true;recalc()});recalc()
 }
 const pins=all('[data-pin]'),decisions=all('[data-decision]')
 function focusDecision(i){
   pins.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
   decisions.forEach((el,k)=>el.open=i===k)
 }
 pins.forEach((b,i)=>b.onclick=()=>focusDecision(i))
 decisions.forEach((d,i)=>d.querySelector('summary').onclick=e=>{e.preventDefault();focusDecision(i)})
 all('[data-screen]').forEach(b=>b.onclick=()=>{
  const dialog=$('#portalZoom'),target=dialog.querySelector('img'),source=b.querySelector('img')
  target.src=source.src;target.alt=source.alt;dialog.showModal();target.parentNode.scrollLeft=0
 })
 const walk=$('[data-loadwalk]')
 if(walk)walk.parentNode.onclick=()=>{
  const frame=document.createElement('iframe')
  frame.title='Виртуална разходка в апартамент'
  frame.allowFullscreen=true
  frame.src='/studio/walk/model.html'
  const shell=walk.parentNode
  shell.onclick=null
  shell.replaceChildren(frame)
  shell.scrollIntoView({block:"center",behavior:"instant"})
  frame.focus()
 }
 const gallery=$('.rooms dialog, .rv-images dialog')
 if(gallery){
  const frames=all('.expand img')
  let index=0
  function select(n){
   index=(n+frames.length)%frames.length
   const frame=frames[index],img=$('dialog img')
   img.src=frame.src;img.alt=frame.alt
   $('dialog span').textContent=(index+1)+' / '+frames.length+' · '+frame.alt.split(' — ')[0]
  }
  all('.expand').forEach((btn,i)=>btn.onclick=()=>{select(i);gallery.showModal()})
  $('#close').onclick=()=>gallery.close()
  $('#next').onclick=()=>select(index+1)
  $('#prev').onclick=()=>select(index-1)
  let sx,sy
  gallery.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY}
  gallery.ontouchend=e=>{const t=e.changedTouches[0];if(Math.abs(sx-t.clientX)>48&&Math.abs(sy-t.clientY)<65)select(index+(sx>t.clientX?1:-1))}
  gallery.onkeydown=e=>{
   if(e.key==='ArrowRight')select(index+1)
   if(e.key==='ArrowLeft')select(index-1)
  }
 }
 const space=$('.space')
 if(space){
  const axis=$('.axis'), slider=$('#spread'), panels=all('.leaf')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let angle=-48,auto=!reduced.matches,frame=0
  function move(value){
   const distance=Number(value)/100
   panels.forEach((p,i)=>p.style.transform='translateZ('+((i-2)*(.032+.184*distance)*space.clientWidth)+'px)')
   axis.style.transform='rotateX(-14deg) rotateY('+angle+'deg)'
  }
  function position(){
   frame=0
   if(auto){
    const bounds=space.getBoundingClientRect()
    slider.value=Math.max(0,Math.min(96,(innerHeight-bounds.top-bounds.height*.12)/(innerHeight*.47)*96))
   }
   move(slider.value)
  }
  function refresh(){if(!frame)frame=requestAnimationFrame(position)}
  function interact(){auto=false;window.removeEventListener('scroll',refresh)}
  slider.oninput=()=>{interact();position()}
  all('[data-layer]').forEach((btn,i)=>btn.onclick=()=>{
   interact()
   slider.value=100
   position()
   all('[data-layer]').forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
   panels.forEach((panel,k)=>panel.classList.toggle('dim',i!==k))
   all('.story [aria-live] p').forEach((p,k)=>p.hidden=k!==i)
  })
  function reset(){panels.forEach(p=>p.classList.remove('dim'))}
  slider.addEventListener('input',reset)
  let start
  space.onpointerdown=e=>{
   interact();space.setPointerCapture(e.pointerId)
   start={x:e.clientX,a:angle};reset()
  }
  space.onpointermove=e=>{
   if(!start||!space.hasPointerCapture(e.pointerId))return
   angle=Math.min(65,Math.max(-65,start.a+110*(e.clientX-start.x)/space.clientWidth))
   refresh()
  }
  space.onlostpointercapture=()=>{start=null}
  if(auto)window.addEventListener('scroll',refresh,{passive:true})
  reduced.onchange=()=>{interact();slider.value=87;position()}
  new ResizeObserver(refresh).observe(space)
  position()
 }
})()

;(()=>{
 const story=document.querySelector('#build')
 if(!story)return
 const steps=Array.from(story.querySelectorAll('[data-step]')),ticks=Array.from(story.querySelectorAll('[data-jump]'))
 const range=()=>story.offsetHeight-story.firstElementChild.offsetHeight
 let current=-1,queued=false
 function update(){
  queued=false
  const i=Math.max(0,Math.min(6,Math.round(-story.getBoundingClientRect().top*6/range())))
  if(i===current||!window.showBuildStage)return
  current=i
  steps.forEach((s,j)=>{s.hidden=i!==j;ticks[j].setAttribute('aria-pressed',String(i===j))})
  window.showBuildStage(i)
 }
 function request(){if(!queued){queued=true;requestAnimationFrame(update)}}
 ticks.forEach((b,i)=>b.onclick=()=>window.scrollTo({top:window.scrollY+story.getBoundingClientRect().top+range()*i/6,behavior:'instant'}))
 for(const e of ['load','scroll','resize','pageshow'])window.addEventListener(e,request,{passive:true})
})()
