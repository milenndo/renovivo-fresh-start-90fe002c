import { HCAPTCHA_SITE_KEY } from '../src/lib/captcha'
const $=id=>document.getElementById(id)
const form=$('offer-form'), send=$('offer-submit'), fallback=$('offer-fallback'), status=$('offer-result'), draft=$('offer-draft'), message=$('offer-message'), mail=$('offer-mail'), copyStatus=$('offer-copy-status')
const endpoint=import.meta.env.VITE_SUPABASE_URL, key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const enabled=['renovivo.bg','www.renovivo.bg'].includes(location.hostname)&&Boolean(endpoint&&key)
let token='', widget, busy=false, completed=false
function refresh(){send.disabled=!(enabled&&token&&!busy&&!completed);fallback.disabled=busy}
function check(){
 const name=form.elements.name, phone=form.elements.phone, p=phone.value.trim()
 name.setCustomValidity(name.value.trim().length>=2?'':'Въведете име.')
 phone.setCustomValidity(/^\+?[\d ().-]+$/.test(p)&&/^\d{7,15}$/.test(p.replace(/\D/g,''))?'':'Въведете валиден телефон.')
}
function values(){
 check();if(!form.reportValidity())return
 const data=new FormData(form), val=k=>String(data.get(k)||'').trim()
 const notes=['Източник: /konsultacia — запитване за консултация или ориентировъчна оферта.','Описание: '+(val('description')||'Моля, свържете се с мен за консултация.'),'Съгласие за обработка на данните за отговор: Да.'].join('\n')
 if(notes.length>1000){status.textContent='Моля, съкратете описанието.';return}
 return {client_name:val('name'),client_phone:val('phone'),client_email:val('email'),address:'Предстои уточняване с клиента',project_type:'Консултация / ориентировъчна оферта',notes}
}
function prepare(data){
 message.value=['Здравейте,','Бих искал/а безплатна ориентировъчна оферта за ремонт.','','Име: '+data.client_name,'Телефон: '+data.client_phone,'Имейл: '+(data.client_email||'Не е посочено'),data.notes].join('\n')
 mail.href='mailto:office@renovivo.bg?subject='+encodeURIComponent('Запитване за безплатна ориентировъчна оферта')+'&body='+encodeURIComponent(message.value)
 draft.hidden=false;fallback.hidden=false;copyStatus.textContent=''
}
function expire(text){token='';refresh();if(!busy&&!completed)status.textContent=text}
function unavailable(){fallback.hidden=false;expire('Автоматичното изпращане в момента е недостъпно. Използвайте резервния вариант по имейл или телефон.')}
form.addEventListener('input',()=>{if(busy)return;check();completed=false;draft.hidden=true;message.value='';status.textContent='';refresh()})
fallback.addEventListener('click',()=>{if(busy)return;const data=values();if(!data)return;prepare(data);status.textContent='Текстът е подготвен. Изпращането по имейл е от вашата поща.';mail.focus()})
$('offer-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);copyStatus.textContent='Текстът е копиран.'}catch{message.focus();message.select();copyStatus.textContent='Копирайте маркирания текст от менюто на устройството.'}})
form.addEventListener('submit',async e=>{
 e.preventDefault();if(!enabled||!token||busy||completed)return
 const data=values();if(!data)return
 const controls=[...form.querySelectorAll('input, select, textarea')].filter(el=>!el.disabled&&!el.readOnly&&!el.closest('#offer-draft'))
 busy=true;draft.hidden=true;refresh();controls.forEach(el=>el.disabled=true)
 status.textContent='Изпращаме запитването…'
 try{
  const response=await fetch(endpoint+'/functions/v1/send-inspection-email',{method:'POST',signal:AbortSignal.timeout(18000),headers:{'Content-Type':'application/json',apikey:key,Authorization:'Bearer '+key},body:JSON.stringify({...data,captcha_token:token})})
  const result=await response.json()
  if(!response.ok||result.success!==true)throw Error('Unconfirmed')
  completed=true
  if(result.emailSent===true){
   status.textContent='Запитването е прието. Изпратено е известие до Renovivo. Благодарим ви!'
  }else{
   prepare(data);status.textContent='Запитването е прието, но изпращането на известие по имейл не е потвърдено. При нужда се свържете с нас по телефона или изпратете копие по имейл.'
  }
 }catch{
  completed=true;prepare(data);status.textContent='Не получихме потвърждение от сървъра. За да избегнете дублиране, използвайте резервния имейл или се обадете.'
 }finally{
  busy=false;token='';controls.forEach(el=>el.disabled=false);refresh()
  try{if(widget!==undefined)window.hcaptcha?.reset(widget)}catch{}
 }
})
refresh()
if(enabled){
 status.textContent='Потвърдете проверката за сигурност, за да изпратите запитването.'
 window.startOfferInquiry=()=>{try{widget=window.hcaptcha.render('offer-captcha',{sitekey:HCAPTCHA_SITE_KEY,size:'compact',callback:value=>{token=value;refresh();if(!busy&&!completed){status.textContent='';fallback.hidden=true}},'expired-callback':()=>expire('Повторете проверката преди изпращане.'),'error-callback':unavailable})}catch{unavailable()}}
 const script=document.createElement('script');script.src='https://js.hcaptcha.com/1/api.js?render=explicit&hl=bg&onload=startOfferInquiry';script.onerror=unavailable;document.head.append(script)
}else{unavailable()}
