// Preview only. The existing inquiry handler intentionally requires a production hostname,
// hCaptcha, and credentials; it has no verified preview route for these fields or photos.
const form=document.querySelector('#kv-request')
if(form){
 const phone=form.elements.namedItem('phone')
 const name=form.elements.namedItem('name')
 const button=form.querySelector('button[type="submit"]')
 const status=document.querySelector('#kv-success')
 form.addEventListener('input',()=>{
  name.setCustomValidity('')
  phone.setCustomValidity('')
  status.hidden=true
 })
 form.addEventListener('submit',event=>{
  event.preventDefault()
  const value=phone.value.trim()
  const validPhone=/^\+?[\d ().-]+$/.test(value)&&/^\d{7,15}$/.test(value.replace(/\D/g,''))
  name.setCustomValidity(name.value.trim().length<2?'Въведете име.':'')
  phone.setCustomValidity(!validPhone?'Въведете валиден телефон.':'')
  if(!form.reportValidity())return
  form.reset()
  status.hidden=false
  status.focus()
 })
 button.disabled=false
}
