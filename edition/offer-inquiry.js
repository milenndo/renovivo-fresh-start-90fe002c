import { HCAPTCHA_SITE_KEY } from '../src/lib/captcha'
const $=id=>document.getElementById(id)
const form=$('offer-form'), send=$('offer-submit'), fallback=$('offer-fallback'), status=$('offer-result'), draft=$('offer-draft'), message=$('offer-message'), mail=$('offer-mail'), copyStatus=$('offer-copy-status')
const endpoint=import.meta.env.VITE_SUPABASE_URL, key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const enabled=['renovivo.bg','www.renovivo.bg'].includes(location.hostname)&&Boolean(endpoint&&key)
let token='', widget, busy=false, completed=false
const photos=form.elements.photos, photoInfo=$('offer-photo-info')
const maxFile=3*1024*1024, maxTotal=12*1024*1024, types=new Set(['image/jpeg','image/png','image/webp'])
function validatePhotos(){const files=[...photos.files];const valid=files.length<=6&&files.every(f=>types.has(f.type)&&f.size>0&&f.size<=maxFile)&&files.reduce((n,f)=>n+f.size,0)<=maxTotal;photos.setCustomValidity(valid?'':'Допустими са до 6 снимки JPG, PNG или WebP, до 3 MB всяка и до 12 MB общо.');photoInfo.textContent=valid?(files.length?'Избрани снимки: '+files.length:'Няма избрани снимки.'):'Проверете формата, броя и размера на снимките.';return valid}
function refresh(){send.disabled=!(enabled&&token&&!busy&&!completed);fallback.disabled=busy}
function check(){
 const name=form.elements.name, phone=form.elements.phone, p=phone.value.trim()
 name.setCustomValidity(name.value.trim().length>=2?'':'Въведете име.')
 phone.setCustomValidity(/^\+?[\d ().-]+$/.test(p)&&/^\d{7,15}$/.test(p.replace(/\D/g,''))?'':'Въведете валиден телефон.')
}
function toggle(){const yes=form.elements.call.value==='Да';$('offer-time-label').hidden=!yes;form.elements.time.disabled=!yes;if(!yes)form.elements.time.value=''}
function values(){
 check();validatePhotos();if(!form.reportValidity())return
 const data=new FormData(form), val=k=>String(data.get(k)||'').trim(), display=k=>val(k)||'Не е посочено'
 const notes=[
 'Източник: /konsultacia — безплатна ориентировъчна оферта, НЕ заявка за оглед.',
 'Помещения: '+(data.getAll('rooms').join(', ')||'Не е посочено'),
 'Състояние: '+display('condition'),'Проект: '+display('project'),
 'Бюджет (EUR): '+display('budget'),'Описание: '+display('description'),
 'Разговор: '+display('call'),'Удобен час: '+display('time'),
 'Съгласие за обработка на данните за отговор: Да.'
 ].join('\n')
 if(notes.length>1000){status.textContent='Моля, съкратете описанието, за да запазим всички данни в заявката.';return}
 return {client_name:val('name'),client_phone:val('phone'),client_email:val('email'),address:'Не е предоставен адрес (ориентировъчна оферта без оглед)',project_type:'Безплатна ориентировъчна оферта',approximate_area:val('area'),notes,photos:[...photos.files]}
}
function prepare(data){
 message.value=['Здравейте,','Бих искал/а безплатна ориентировъчна оферта за ремонт.','','Име: '+data.client_name,'Телефон: '+data.client_phone,'Имейл: '+(data.client_email||'Не е посочено'),'Площ (m²): '+(data.approximate_area||'Не е посочено'),data.notes,data.photos.length?'Избрани снимки: '+data.photos.length+'. Прикачете ги ръчно към този имейл.':''].filter(Boolean).join('\n')
 mail.href='mailto:office@renovivo.bg?subject='+encodeURIComponent('Запитване за безплатна ориентировъчна оферта')+'&body='+encodeURIComponent(message.value)
 draft.hidden=false;copyStatus.textContent=''
}
function expire(text){token='';refresh();if(!busy&&!completed)status.textContent=text}
function unavailable(){expire('Автоматичното изпращане в момента е недостъпно. Използвайте резервния вариант по имейл или телефон.')}
form.addEventListener('input',()=>{if(busy)return;check();validatePhotos();completed=false;draft.hidden=true;message.value='';status.textContent='';refresh()})
form.addEventListener('change',()=>{if(!busy)toggle()})
fallback.addEventListener('click',()=>{if(busy)return;const data=values();if(!data)return;prepare(data);status.textContent='Текстът е подготвен. Изпращането по имейл е от вашата поща.';mail.focus()})
$('offer-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);copyStatus.textContent='Текстът е копиран.'}catch{message.focus();message.select();copyStatus.textContent='Копирайте маркирания текст от менюто на устройството.'}})
form.addEventListener('submit',async e=>{
 e.preventDefault();if(!enabled||!token||busy||completed)return
 const data=values();if(!data)return
 const controls=[...form.querySelectorAll('input, select, textarea')].filter(el=>!el.disabled&&!el.readOnly&&!el.closest('#offer-draft'))
 busy=true;draft.hidden=true;refresh();controls.forEach(el=>el.disabled=true)
 status.textContent='Изпращаме запитването…'
 try{
  const payload=new FormData();for(const k of ['client_name','client_phone','client_email','approximate_area','notes'])payload.append(k,data[k]);payload.append('captcha_token',token);payload.append('consent','yes');for(const file of data.photos)payload.append('photos',file,file.name);
  const response=await fetch(endpoint+'/functions/v1/send-offer-inquiry',{method:'POST',signal:AbortSignal.timeout(65000),headers:{apikey:key,Authorization:'Bearer '+key},body:payload})
  const result=await response.json()
  if(!response.ok||result.success!==true||typeof result.reference!=='string'||result.photoCount!==data.photos.length)throw Error('Unconfirmed')
  completed=true
  if(result.emailSent===true){
   status.textContent='Запитването е прието. Снимки: '+result.photoCount+'. Изпратено е известие до Renovivo. Референция: '+result.reference+'. Благодарим ви!'
  }else{
   prepare(data);status.textContent='Запитването и снимките са приети. Известието по имейл не е потвърдено. Референция: '+result.reference+'. При нужда се свържете с нас по телефона.'
  }
 }catch{
  completed=true;prepare(data);status.textContent='Не получихме потвърждение от сървъра. За да избегнете дублиране, използвайте резервния имейл или се обадете.'
 }finally{
  busy=false;token='';controls.forEach(el=>el.disabled=false);toggle();refresh()
  try{if(widget!==undefined)window.hcaptcha?.reset(widget)}catch{}
 }
})
toggle();validatePhotos();refresh()
if(enabled){
 status.textContent='Потвърдете проверката за сигурност, за да изпратите запитването.'
 window.startOfferInquiry=()=>{try{widget=window.hcaptcha.render('offer-captcha',{sitekey:HCAPTCHA_SITE_KEY,size:'compact',callback:value=>{token=value;refresh();if(!busy&&!completed)status.textContent=''},'expired-callback':()=>expire('Повторете проверката преди изпращане.'),'error-callback':unavailable})}catch{unavailable()}}
 const script=document.createElement('script');script.src='https://js.hcaptcha.com/1/api.js?render=explicit&hl=bg&onload=startOfferInquiry';script.onerror=unavailable;document.head.append(script)
}else{unavailable()}
