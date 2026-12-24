import {readInput,toQuery,describe,conditions} from './calculator-options.js'
const $=id=>document.getElementById(id),form=$('calculator'),result=$('cx-result'),panels=[...form.querySelectorAll('[data-panel]')]
const next=$('cx-next'),back=$('cx-back'),error=$('cx-error')
const fields=[['condition','systems'],['area','rooms','baths'],['standard'],['extras']]
let step=0,busy=false
const demo=new URLSearchParams(location.search).get('demo')==='1'
function answers(){
 const d=new FormData(form),get=k=>d.get(k)||''
 return {condition:get('condition'),systems:get('systems'),area:String(get('area')).replace(',','.'),rooms:get('rooms'),baths:get('baths'),standard:get('standard'),extras:d.getAll('extras')}
}
function go(n,focus=true){
 step=n;panels.forEach((p,i)=>p.hidden=i!==n);back.hidden=!n;error.textContent=''
 next.textContent=n===3?'Покажете ориентира':'Напред'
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
 const a=answers(),r=readInput({...a,...(step<1?{area:'80',rooms:'2',baths:'1'}:{}),...(step<2?{standard:'basic'}:{})})
 return r.ok?null:r
}
const list=(id,items)=>$(id).replaceChildren(...items.map(t=>{const li=document.createElement('li');li.textContent=t;return li}))
const money=n=>new Intl.NumberFormat('bg-BG').format(n)
async function finish(){
 const checked=readInput(answers());if(!checked.ok)return complain(checked.field,checked.message)
 busy=true;next.disabled=true;next.textContent='Пресмятаме…'
 try{
  const response=await fetch('/api/estimate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...checked.value,...(demo?{demo:true}:{})}),signal:AbortSignal.timeout(12000)})
  const view=await response.json()
  if(response.status===400)return complain(view.field,view.message)
  if(!response.ok)throw Error()
  const ready=view.status==='READY'
  $('cx-demo').hidden=!view.demo
  $('cx-range').textContent=ready?money(view.range.low)+' – '+money(view.range.high)+' €':'Нужен ни е кратък разговор, за да дадем коректна сума.'
  $('cx-range').classList.toggle('cx-words',!ready)
  $('cx-tax').textContent=ready?view.tax+' Ориентир, а не оферта. Точната цена е след оглед и замер.':'Не показваме приблизителна сума, която не можем да защитим. Ето какво предвиждаме за вашето жилище.'
  list('cx-summary',[checked.value.area+' м²',...describe(checked.value)])
  list('cx-included',view.included);$('cx-included').parentElement.hidden=!view.included.length
  list('cx-excluded',view.excluded);list('cx-assumptions',view.assumptions)
  $('cx-consult').href='/konsultacia?'+toQuery(checked.value)+'#forma'
  form.hidden=true;result.hidden=false;$('cx-heading').focus({preventScroll:true});result.scrollIntoView({block:'start'})
 }catch{
  error.textContent='Не успяхме да пресметнем. Опитайте пак или се обадете на +359 89 371 29 19.'
 }finally{busy=false;next.disabled=false;if(step===3)next.textContent='Покажете ориентира'}
}
form.addEventListener('submit',e=>{e.preventDefault();if(busy)return;const p=stepProblem();if(p)return complain(p.field,p.message);step===3?finish():go(step+1)})
back.onclick=()=>go(step-1)
$('cx-edit').onclick=()=>{result.hidden=true;form.hidden=false;go(0)}
form.addEventListener('change',e=>{
 error.textContent=''
 if(e.target.name==='condition')$('cx-systems').hidden=e.target.value!=='old'
})
form.addEventListener('click',e=>{
 const b=e.target.closest('[data-step]');if(!b)return
 const input=$(b.dataset.for);input.value=Math.min(Number(input.max),Math.max(1,(Number(input.value)||0)+Number(b.dataset.step)))
 error.textContent=''
})
// The browser may restore answers after Back.
const chosen=form.elements.condition.value;if(chosen in conditions)$('cx-systems').hidden=chosen!=='old'
go(0,false)
