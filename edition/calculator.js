import {readInput,toQuery,fromQuery,describe} from './calculator-options.js'
import {track} from './events.js'
const $=id=>document.getElementById(id),form=$('calculator'),result=$('cx-result'),panels=[...form.querySelectorAll('[data-panel]')]
const next=$('cx-next'),back=$('cx-back'),error=$('cx-error')
const fields=[['condition'],['area','rooms','baths'],['standard'],['extras']]
let step=0,busy=false,started=false
function answers(){
 const d=new FormData(form),get=k=>d.get(k)||''
 return {condition:get('condition'),area:String(get('area')).replace(',','.'),rooms:get('rooms'),baths:get('baths'),standard:get('standard'),extras:d.getAll('extras')}
}
function go(n,focus=true){
 step=n;panels.forEach((p,i)=>p.hidden=i!==n);back.hidden=!n;error.textContent=''
 next.textContent=n===3?form.dataset.finish:'Напред'
 $('cx-now').textContent='Стъпка '+(n+1)+' от 4'
 form.querySelector('.cx-progress b').style.width=(n+1)*25+'%'
 if(focus){panels[n].querySelector('legend').focus({preventScroll:true});form.scrollIntoView({block:'start'})}
}
function complain(field,message){
 const target=fields.findIndex(f=>f.includes(field));if(target>=0&&target!==step)go(target,false)
 error.textContent=message;form.querySelector('[name="'+field+'"]')?.focus()
}
// Checks only the current step: later answers are filled with valid placeholders.
function stepProblem(){
 const r=readInput({...answers(),...(step<1?{area:'80',rooms:'2',baths:'1'}:{}),...(step<2?{standard:'basic'}:{})})
 return r.ok?null:r
}
const item=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el}
const list=(id,items)=>$(id).replaceChildren(...items.map(t=>item('li',t)))
const number=n=>new Intl.NumberFormat('fr-FR').format(n),span=({low,high})=>'от '+number(low)+' до '+number(high)+' €'
async function finish(){
 const checked=readInput(answers());if(!checked.ok)return complain(checked.field,checked.message)
 busy=true;next.disabled=true;next.textContent='Пресмятаме…'
 try{
  const response=await fetch('/api/estimate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(checked.value),signal:AbortSignal.timeout(12000)})
  const view=await response.json()
  if(response.status===400)return complain(view.field,view.message)
  if(!response.ok)throw Error()
  const ready=view.status==='READY'
  $('cx-draft').hidden=!view.provisional
  $('cx-heading').textContent=ready?'Вашият ориентир':'Вашето задание'
  $('cx-range').textContent=ready?span(view.range):'Цена след оглед и уточняване на обхвата.'
  $('cx-range').classList.toggle('cx-words',!ready)
  $('cx-tax').textContent=ready?'Ориентир, а не оферта. Точната цена даваме след оглед и замер. '+view.tax:view.included.length?'Това е задание за разговор. Конкретните работи, количества и цени се потвърждават в офертата.':'Формата на имота изисква замер на място.'
  $('cx-lines').replaceChildren(...[...view.lines.map(l=>[l.label,span(l)]),...view.pending.map(l=>[l,'уточнява се отделно'])].map(([a,b])=>{const row=document.createElement('div');row.append(item('dt',a),item('dd',b));return row}))
  $('cx-lines').hidden=view.lines.length+view.pending.length<2
  list('cx-summary',[checked.value.area+' м²',...describe(checked.value)])
  list('cx-included',view.included);$('cx-included').parentElement.hidden=!view.included.length
  list('cx-excluded',view.excluded);list('cx-assumptions',view.assumptions)
  $('cx-consult').href='/konsultacia?'+toQuery(checked.value)+'#forma'
  track('calculator_complete',{condition:checked.value.condition,standard:checked.value.standard,result:ready?'range':'consultation'})
  form.hidden=true;result.hidden=false;$('cx-heading').focus({preventScroll:true});result.scrollIntoView({block:'start'})
 }catch{
  error.textContent='Не успяхме да пресметнем. Опитайте пак или се обадете на +359 89 371 29 19.'
 }finally{busy=false;next.disabled=false;if(step===3)next.textContent=form.dataset.finish}
}
form.addEventListener('submit',e=>{e.preventDefault();if(busy)return;const p=stepProblem();if(p)return complain(p.field,p.message);step===3?finish():go(step+1)})
back.onclick=()=>go(step-1)
$('cx-edit').onclick=()=>{result.hidden=true;form.hidden=false;go(0)}
form.addEventListener('change',()=>{error.textContent='';if(!started){started=true;track('calculator_start')}})
form.addEventListener('click',e=>{
 const type=e.target.closest('[data-area]'),b=e.target.closest('[data-step]')
 if(type){$('cx-area').value=type.dataset.area;$('cx-rooms').value=type.dataset.rooms;error.textContent=''}
 if(!b)return
 const input=$(b.dataset.for);input.value=Math.min(Number(input.max),Math.max(1,(Number(input.value)||0)+Number(b.dataset.step)))
 error.textContent=''
})
// Links from services, interiors and the consultation page can bring known answers.
const query=new URLSearchParams(location.search),saved=fromQuery(query)
const preset=saved||{condition:{new:'shell',full:'old'}[query.get('work')],area:Number(query.get('area'))>0?query.get('area'):'',standard:['basic','medium','signature'][query.get('level')]}
for(const [name,value] of Object.entries(preset))if(value&&!Array.isArray(value)){const el=form.elements[name];if(el)el.value=value}
for(const box of form.querySelectorAll('[name=extras]'))if(saved?.extras.includes(box.value))box.checked=true
go(0,false)
