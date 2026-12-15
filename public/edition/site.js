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
 const scenes=[['sofia','Дневна с камина и панорама към планината'],['M1','Светла баня с микроцимент'],['M3','Дневна с отворена кухня']]
 let active=0,request=0
 all('[data-slide]').forEach(button=>button.onclick=()=>{
  active=(scenes.length+active+Number(button.dataset.slide))%scenes.length
  const [name,alt]=scenes[active],img=$('#lead'),next=new Image(),id=++request
  next.onload=()=>{
   if(id!==request)return
   $('picture source')?.remove()
   img.src=next.src;img.alt=alt
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.55},{opacity:1}],{duration:420})
   $('#counter').textContent='0'+(active+1)
  }
  next.src='/edition/'+name+'.webp'
 })
 all('[data-photo]').forEach(d=>d.addEventListener('toggle',()=>{
  if(!d.open)return
  all('[data-photo]').forEach(other=>{if(d!==other)other.open=false})
  const img=$('.process img')
  img.src=d.dataset.photo
  img.alt=d.querySelector('summary').lastChild.textContent
 }))
 all('[data-report]').forEach((el,i)=>el.onclick=()=>{
  all('[data-report]').forEach(b=>b.setAttribute('aria-pressed',String(el===b)))
  all('.report').forEach((r,j)=>r.hidden=i!==j)
 })
 const format=n=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(n)
 const calc=$('.calc')
 if(calc){
  const area=$('#area'),out=$('output'),cta=$('.calc a')
  function recalc(){
   const size=area.valueAsNumber,level=Number($('.calc :checked').value)
   if(!area.validity.valid){out.textContent='Въведете валидна площ';cta.href='/nov-dizain/contact';return}
   document.getElementById("levelHint").textContent=["За базови работи, когато голяма част от съществуващото може да се запази.","За цялостно изпълнение до готови за ползване помещения.","За индивидуални детайли, специални покрития и по-сложна координация."][level]
   const [low,high]=[[100,300],[301,500],[500,0]][level]
   out.textContent=(high?format(size*low)+' – '+format(size*high):'от '+format(size*low))+' €'
   cta.href='/nov-dizain/contact?area='+size+'&level='+level
  }
  calc.addEventListener('input',recalc);recalc()
 }
 const form=$('#request')
 if(form){
  const q=new URLSearchParams(location.search),area=Number(q.get('area')),level=['База','До ключ','Премиум'][q.get('level')]
  if(area>=1&&area<=100000&&level)form.elements.plan.value='Планирам цялостен ремонт на '+format(area)+' м². Интересувам се от ниво „'+level+'“. '
  const draft=$('#draft'),body=$('#draft textarea'),notice=$('#draft p')
  form.oninput=()=>{draft.hidden=true;notice.textContent=''}
  form.onsubmit=e=>{
   e.preventDefault()
   const data=new FormData(form)
   body.value=['Здравейте,','Моля за оглед в '+data.get('place')+'.',data.get('plan'),data.get('person'),data.get('reply')].join('\n')
   $('#draft a').href='mailto:office@renovivo.bg?subject='+encodeURIComponent('Оглед за цялостен ремонт')+'&body='+encodeURIComponent(body.value)
   draft.hidden=false;body.focus()
  }
  $('#copy').onclick=async()=>{
   try{await navigator.clipboard.writeText(body.value);notice.textContent='Текстът е копиран.'}
   catch{body.select();notice.textContent='Изберете „Копиране“ от менюто на устройството.'}
  }
 }
 const gallery=$('dialog')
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
