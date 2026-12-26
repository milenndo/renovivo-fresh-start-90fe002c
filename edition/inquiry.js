import {HCAPTCHA_SITE_KEY} from '../src/lib/captcha'
import { getDeliveryConfig, submitInquiry, referenceText, captchaRefused } from './inquiry-delivery'
import {levelNames} from './calculator-options.js'
import {track} from './events.js'
const $=s=>document.querySelector(s)
const form=$('#request'),send=$('#send'),status=$('#status'),draft=$('#draft'),body=$('#draft textarea'),notice=$('#draft p')
const q=new URLSearchParams(location.search),area=Number(q.get('area')),level=levelNames[q.get('level')]
if(area>=1&&area<=100000&&level)form.elements.plan.value='Жилището е '+area+' м². Интересувам се от обхват „'+level+'“. '
const service=new Map([['design','Интересувам се от интериорен проект. '],['build','Имам готов проект и търся екип за изпълнението му. '],['all','Планирам цялостен ремонт с интериорен проект. ']]).get(q.get('service'))
if(service)form.elements.plan.value=service+([56,78,96,126,148,185,240,310].includes(Number(q.get('ref')))?'Харесах интериора на жилището от '+Number(q.get('ref'))+' м². ':'')
const endpoint=import.meta.env.VITE_SUPABASE_URL
const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const production=['renovivo.bg','www.renovivo.bg'].includes(location.hostname)
let config={direct:false,sitekey:HCAPTCHA_SITE_KEY,legacy:{}},enabled=false
let token='',busy=false,widget,completed=false,resetting=false
function show(text,state='info',focus=false){status.textContent=text;status.dataset.state=state;status.style.cssText='padding:14px;margin:12px 0;border:1px solid currentColor;border-radius:8px;font-weight:600;line-height:1.5;color:'+(state==='success'?'#166534':state==='error'?'#9a3412':'#27261f')+';background:'+(state==='success'?'#f0fdf4':state==='error'?'#fff7ed':'#f8f6f0');if(focus){status.tabIndex=-1;status.focus({preventScroll:true});status.scrollIntoView({block:'nearest',behavior:'smooth'})}}
const fields=['person','reply','place','plan'].map(n=>form.elements[n])
form.addEventListener('input',()=>track('consultation_start',{form:'contact'}),{once:true})
const email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
function values(){
 const [name,reply,place,plan]=fields.map(f=>f.value.trim())
 const phone=/^\+?[\d ().-]+$/.test(reply)&&/^\d{7,15}$/.test(reply.replace(/\D/g,''))
 const checks=[name.length>=2,email.test(reply)||phone,place.length>=3,!!plan]
 fields.forEach((f,i)=>f.setCustomValidity(checks[i]?'':i===1?'Въведете валиден телефон или имейл.':'Моля, попълнете полето.'))
 if(form.reportValidity())return {name,reply,place,plan}
}
function prepare({name,reply,place,plan}){
 body.value=['Здравейте,','Моля за оглед в '+place+'.',plan,name,reply].join('\n')
 $('#draft a').href='mailto:office@renovivo.bg?subject='+encodeURIComponent('Оглед за цялостен ремонт')+'&body='+encodeURIComponent(body.value)
 draft.hidden=false;body.focus()
}
form.oninput=e=>{if(busy||resetting||!fields.includes(e.target))return;completed=false;fields.forEach(f=>f.setCustomValidity(''));draft.hidden=true;notice.textContent='';if(enabled)show(token?'Проверката е успешна. Натиснете „Изпратете запитване“.':'Потвърдете проверката за сигурност.');send.disabled=!enabled||!token}
$('#email').onclick=()=>{const data=values();if(data)prepare(data)}
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(body.value);notice.textContent='Текстът е копиран.'}
 catch{body.select();notice.textContent='Изберете „Копиране“ от менюто на устройството.'}
}
function expire(message){
 token='';send.disabled=true
 if(!busy&&!completed&&!resetting)show(message,'error')
}
function unavailable(){expire('Проверката е недостъпна. Подгответе имейл или се обадете по телефона.')}
async function initialize(){
 if(!production){send.hidden=true;show('Използвайте имейл или телефон за оглед.');return}
 show('Проверяваме услугата за изпращане…')
 config=await getDeliveryConfig(HCAPTCHA_SITE_KEY);enabled=config.direct||Boolean(endpoint&&key&&(config.legacy.inspection||config.legacy.contact))
 if(enabled){
 show('Потвърдете проверката за изпращане или подгответе имейл.')
 window.startInquiry=()=>{
  widget=window.hcaptcha.render('captcha',{sitekey:config.sitekey,size:'compact',
    callback:value=>{token=value;send.disabled=busy||completed;if(!busy&&!completed&&!resetting)show('Проверката е успешна. Натиснете „Изпратете запитване“.')},
    'expired-callback':()=>expire('Повторете проверката преди изпращане.'),'error-callback':unavailable})
 }
 const script=document.createElement('script')
 script.src='https://js.hcaptcha.com/1/api.js?render=explicit&hl=bg&onload=startInquiry'
 script.onerror=unavailable
 document.head.append(script)
}else{send.hidden=true;show('Временно автоматичното изпращане е недостъпно. Свържете се директно на +359 89 371 29 19 или office@renovivo.bg.','error')}
}
form.onsubmit=async e=>{
 e.preventDefault()
 if(busy||completed)return
 if(!enabled||!token){show('Първо потвърдете проверката за сигурност.','error',true);return}
 const data=values()
 if(!data)return
 const {name,reply,place,plan}=data
 const byEmail=email.test(reply)
 if(!config.direct&&!(byEmail?config.legacy.contact:config.legacy.inspection)){prepare(data);show('Автоматичното изпращане по този канал е временно недостъпно. Използвайте подготвения имейл или се обадете.','error',true);return}
 const route=byEmail?'send-contact-email':'send-inspection-email'
 const payload=byEmail?{name,email:reply,message:'Оглед в '+place+'\n'+plan}:{client_name:name,client_phone:reply,address:place,project_type:'Цялостен ремонт',notes:plan}
 busy=true;send.disabled=true;draft.hidden=true;$('#email').disabled=true
 fields.forEach(f=>f.readOnly=true)
 show('Изпращаме запитването…')
 try{
  const result=await submitInquiry(config,{source:'contact',name,phone:byEmail?'':reply,email:byEmail?reply:'',message:'Оглед в '+place+'\n'+plan,consent:true,captcha_token:token},{url:endpoint+'/functions/v1/'+route,headers:{'Content-Type':'application/json',apikey:key,Authorization:'Bearer '+key},body:{...payload,captcha_token:token}})
  const response=await result.json()
  if(!result.ok||response.success!==true){const error=new Error('Unconfirmed');error.httpStatus=result.status;throw error}
  completed=true
  track('lead_submit_success',{form:'contact'})
  if(response.emailSent===true){fields.forEach(f=>f.value='');show('Запитването е прието. Пощенската услуга потвърди изпращането на известие до Renovivo.'+referenceText(response)+' Благодарим ви!','success',true)}else{prepare(data);show('Получихме отговор от системата, но изпращането на известие по имейл не е потвърдено. Изпратете копие по имейл или се обадете.','error',true)}
 }catch(error){
  if(config.direct&&captchaRefused(error)){show('Проверката за сигурност изтече или не беше приета. Запитването не е изпратено — потвърдете проверката отново.','error',true);return}
  completed=true;prepare(data);show('Не получихме потвърждение за изпращането.'+(Number.isInteger(error?.httpStatus)?' Код: '+error.httpStatus+'.':'')+' Изпратете текста от своята поща или се обадете.','error',true)
 }finally{
  busy=false;token='';$('#email').disabled=false
  fields.forEach(f=>f.readOnly=false)
  send.disabled=true;resetting=true;try{if(widget!==undefined)window.hcaptcha?.reset(widget)}catch{}finally{resetting=false}
 }
}

initialize()
