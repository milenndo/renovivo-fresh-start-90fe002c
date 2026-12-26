import { HCAPTCHA_SITE_KEY } from '../src/lib/captcha'
import { getDeliveryConfig, submitInquiry, referenceText, captchaRefused } from './inquiry-delivery'
import {readContext,makeNotes,goals} from './client-scenarios.js'
import {describe,toQuery} from './calculator-options.js'
import {track} from './events.js'
const $=id=>document.getElementById(id)
const form=$('offer-form'), send=$('offer-submit'), fallback=$('offer-fallback'), status=$('offer-result'), draft=$('offer-draft'), message=$('offer-message'), mail=$('offer-mail'), copyStatus=$('offer-copy-status')
const endpoint=import.meta.env.VITE_SUPABASE_URL, key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const production=['renovivo.bg','www.renovivo.bg'].includes(location.hostname)
let config={direct:false,sitekey:HCAPTCHA_SITE_KEY,legacy:{}},enabled=false
let token='', widget, busy=false, completed=false, resetting=false
const editable=new Set(['name','phone','email','description','consent','type','area','goal'])
const context=readContext(location.search)
// Only carry known preferences. Never overwrite a draft or infer the visitor's floor area.
const preference=new URLSearchParams(location.search)
const topic=new Map([['living','осветление на дневната'],['dining','трапезария'],['kitchen','кухня и инсталации'],['hall','обзавеждане на антрето'],['master','спалня'],['kids','детска стая'],['bath','баня'],['terrace','тераса']]).get(preference.get('room'))
const finish=new Map([['microcement','микроцимент'],['stone-carpet','каменен килим'],['terrazzo','терацо'],['flake-floor','Flake Floor'],['decorative-plaster','декоративни мазилки']]).get(preference.get('finish'))
const interests=[topic,finish].filter(Boolean)
const description=form.elements.namedItem('description')
if(context.goal==='finish'&&form.elements.goal&&!form.elements.goal.querySelector('[value="finish"]'))form.elements.goal.add(new Option(goals.finish,'finish'))
if(preference.get('brief')==='apartment'&&description&&!description.value)description.value='Интересувам се от идеен план за целия апартамент. Искам да уточним какви размери и снимки да подготвя.'
if(description&&!description.value&&interests.length)description.value='Искам да обсъдим следното при цялостния ремонт — '+interests.join(' и ')+'.'
for(const field of ['type','area','goal'])if(form.elements[field]&&context[field])form.elements[field].value=context[field]
if(context.calc){const note=document.createElement('p'),edit=document.createElement('a');note.className='of-demo';note.id='offer-calculator';edit.href='/budget?'+toQuery(context.calc)+'#estimator';edit.textContent='Променете ги';note.append('От калкулатора: '+describe(context.calc).join(' · ')+'. Ще ги получим заедно със запитването. ',edit);form.querySelector('.rv-project-fields').before(note)}
form.addEventListener('input',()=>track('consultation_start',{form:'consultation'}),{once:true})
function show(text,state='info',focus=false){status.textContent=text;status.dataset.state=state;status.style.cssText='padding:14px;margin:12px 0;border:1px solid currentColor;border-radius:8px;font-weight:600;line-height:1.5;color:'+(state==='success'?'#166534':state==='error'?'#9a3412':'#27261f')+';background:'+(state==='success'?'#f0fdf4':state==='error'?'#fff7ed':'#f8f6f0');if(focus){status.tabIndex=-1;status.focus({preventScroll:true});status.scrollIntoView({block:'nearest',behavior:'smooth'})}}
function refreshLabel(){send.textContent=busy?'Изпращаме…':completed?(status.dataset.state==='success'?'Запитването е изпратено':'Изпращането не е потвърдено'):'Изпратете запитването'}
function refresh(){send.disabled=!(enabled&&token&&!busy&&!completed);fallback.disabled=busy;refreshLabel()}
function check(){
 const name=form.elements.name, phone=form.elements.phone, p=phone.value.trim()
 name.setCustomValidity(name.value.trim().length>=2?'':'Въведете име.')
 phone.setCustomValidity(/^\+?[\d ().-]+$/.test(p)&&/^\d{7,15}$/.test(p.replace(/\D/g,''))?'':'Въведете валиден телефон.')
}
function values(){
 check();if(!form.reportValidity())return
 const data=new FormData(form), val=k=>String(data.get(k)||'').trim()
 const notes=makeNotes({type:val('type'),area:val('area'),goal:val('goal'),description:val('description')},context)
 if(notes.length>1000){show('Моля, съкратете описанието.','error',true);return}
 return {client_name:val('name'),client_phone:val('phone'),client_email:val('email'),address:'Предстои уточняване с клиента',project_type:'Консултация / ориентировъчна оферта',notes}
}
function prepare(data){
 message.value=['Здравейте,','Бих искал/а безплатна ориентировъчна оферта за ремонт.','','Име: '+data.client_name,'Телефон: '+data.client_phone,'Имейл: '+(data.client_email||'Не е посочено'),data.notes].join('\n')
 mail.href='mailto:office@renovivo.bg?subject='+encodeURIComponent('Запитване за безплатна ориентировъчна оферта')+'&body='+encodeURIComponent(message.value)
 draft.hidden=false;fallback.hidden=false;copyStatus.textContent=''
}
function expire(text){token='';refresh();if(!busy&&!completed&&!resetting)show(text,'error')}
function unavailable(){if(completed||resetting)return;fallback.hidden=false;expire('Временно автоматичното изпращане е недостъпно. Свържете се директно с нас на +359 89 371 29 19 или office@renovivo.bg.')}
form.addEventListener('input',e=>{if(busy||resetting||!editable.has(e.target.name))return;check();completed=false;draft.hidden=true;message.value='';if(enabled)show(token?'Проверката е успешна. Натиснете „Изпратете запитването“.':'Потвърдете проверката за сигурност.');refresh()})
fallback.addEventListener('click',()=>{if(busy)return;const data=values();if(!data)return;prepare(data);status.textContent='Текстът е подготвен. Изпращането по имейл е от вашата поща.';mail.focus()})
$('offer-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);copyStatus.textContent='Текстът е копиран.'}catch{message.focus();message.select();copyStatus.textContent='Копирайте маркирания текст от менюто на устройството.'}})
form.addEventListener('submit',async e=>{
 e.preventDefault();if(busy||completed)return;if(!enabled||!token){show('Първо потвърдете проверката за сигурност.','error',true);return}
 const data=values();if(!data)return
 const controls=[...form.querySelectorAll('input, select, textarea')].filter(el=>!el.disabled&&!el.readOnly&&!el.closest('#offer-draft'))
 busy=true;draft.hidden=true;refresh();controls.forEach(el=>el.disabled=true)
 show('Изпращаме запитването…')
 try{
  const response=await submitInquiry(config,{source:'consultation',name:data.client_name,phone:data.client_phone,email:data.client_email,message:data.notes,consent:true,captcha_token:token},{url:endpoint+'/functions/v1/send-inspection-email',headers:{'Content-Type':'application/json',apikey:key,Authorization:'Bearer '+key},body:{...data,captcha_token:token}})
  const result=await response.json()
  if(!response.ok||result.success!==true){const error=new Error('Unconfirmed');error.httpStatus=response.status;throw error}
  completed=true
  track('lead_submit_success',{form:'consultation'})
  if(result.emailSent===true){
   show('Запитването е прието. Пощенската услуга потвърди изпращането на известие до Renovivo.'+referenceText(result)+' Благодарим ви!','success',true)
  }else{
   prepare(data);show('Запитването е прието, но изпращането на известие по имейл не е потвърдено. Можете да изпратите копие по имейл или да се обадите.','error',true)
  }
 }catch(error){
  if(config.direct&&captchaRefused(error)){show('Проверката за сигурност изтече или не беше приета. Запитването не е изпратено — потвърдете проверката отново.','error',true);return}
  completed=true;prepare(data);show('Не получихме потвърждение за изпращането.'+(Number.isInteger(error?.httpStatus)?' Код: '+error.httpStatus+'.':'')+' Използвайте резервния имейл или се обадете.','error',true)
 }finally{
  busy=false;token='';controls.forEach(el=>el.disabled=false);refresh()
  resetting=true;try{if(widget!==undefined)window.hcaptcha?.reset(widget)}catch{}finally{resetting=false}
 }
})
refresh()
async function initialize(){
 if(!production){unavailable();return}
 show('Проверяваме услугата за изпращане…')
 config=await getDeliveryConfig(HCAPTCHA_SITE_KEY);enabled=config.direct||Boolean(endpoint&&key&&config.legacy.inspection);refresh()
 if(enabled){
 show('Потвърдете проверката за сигурност, за да изпратите запитването.')
 window.startOfferInquiry=()=>{try{widget=window.hcaptcha.render('offer-captcha',{sitekey:config.sitekey,size:'compact',callback:value=>{token=value;refresh();if(!busy&&!completed&&!resetting){show('Проверката е успешна. Натиснете „Изпратете запитването“.');fallback.hidden=true}},'expired-callback':()=>expire('Повторете проверката преди изпращане.'),'error-callback':unavailable})}catch{unavailable()}}
 const script=document.createElement('script');script.src='https://js.hcaptcha.com/1/api.js?render=explicit&hl=bg&onload=startOfferInquiry';script.onerror=unavailable;document.head.append(script)
}else{unavailable()}
}
initialize()
