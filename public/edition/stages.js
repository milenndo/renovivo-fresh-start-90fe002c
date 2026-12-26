// The 75 m² project is separate from the eight sample homes in the full portal.
const get=id=>document.getElementById('rv-'+id)
const room=get('room')
if(room){
 const items=[...get('parts').querySelectorAll('details')]
 const evidence=[
  'заснемане и съгласуван план на мебелите.',
  'снимки на изводите и размери от постоянни ориентири.',
  'снимки на конструкцията и усилванията преди обшиване.',
  'одобрена мостра и проверка на финиша при проектното осветление.',
  'протокол за основата и снимки преди полагане на настилката.',
  'приемателен протокол и срокове за отстраняване на забележките.'
 ]
 let current=1
 function update(){
  const option=room.selectedOptions[0], data=option.dataset
  const item=items[current]
  get('count').textContent='Етап '+(current+1)+' от '+items.length+' · '+item.querySelector('summary').lastChild.textContent
  get('meter').value=current
  get('now').textContent=[0,1,5].includes(current)?option.textContent:'Цялото жилище'
  get('report').textContent=({0:data.plan,1:data.install,5:data.check})[current]||['','','Преди обшиването остава да се приемат скритите работи.','Следва проверка при странично осветление.','Следва сверка на преходите при вратите.'][current]
  get('record').textContent='В досието · '+evidence[current]
  get('next').textContent=current===items.length-1?'Отначало ↺':'Следващ етап →'
 }
 function select(){
  const option=room.selectedOptions[0]
  for(const field of ['question','plan','install','check'])get(field).textContent=option.dataset[field]
  const image=get('image')
  image.src='/homes/t-'+option.dataset.image+'-s.webp'
  image.alt=option.textContent+' от примерния проект'
  get('request').href='/konsultacia?goal=turnkey&room='+option.value+'#forma'
  update()
 }
 const jump=document.getElementById('rv-jump')
 function choose(key){
  if(![...room.options].some(o=>o.value===key))return
  room.value=key
  if(jump)jump.textContent='Как се изпълнява · '+room.selectedOptions[0].textContent+' ↓'
  select()
 }
 document.querySelector('[data-book]')?.addEventListener('click',event=>{
  const pick=event.target.closest('[data-pick]')
  if(pick&&pick.closest('[data-page="home"]'))choose(pick.dataset.pick)
 })
 room.onchange=()=>choose(room.value)
 function step(i){
  current=i
  items.forEach((item,k)=>{item.open=k===i})
  update()
 }
 items.forEach((item,i)=>item.addEventListener('toggle',()=>{if(item.open&&i!==current)step(i)}))
 get('next').onclick=()=>step((current+1)%items.length)
 select()
}
