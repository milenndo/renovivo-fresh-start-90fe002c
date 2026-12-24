// Never retry a submission on another provider: an ambiguous response may
// already represent an accepted request.
export async function getDeliveryConfig(defaultSiteKey){
 try{
  const r=await fetch('/api/send-inquiry',{cache:'no-store',signal:AbortSignal.timeout(3500)});
  const data=await r.json();
  if(r.ok&&data.ready===true&&typeof data.sitekey==='string'&&data.sitekey)return {direct:true,sitekey:data.sitekey,legacy:{inspection:false,contact:false}};
  if(r.ok&&data.ready===false)return {direct:false,sitekey:defaultSiteKey,legacy:{inspection:data.legacy?.inspection===true,contact:data.legacy?.contact===true}};
 }catch{}
 return {direct:false,sitekey:defaultSiteKey,legacy:{inspection:false,contact:false}};
}
export function submitInquiry(config,direct,legacy){
 if(config.direct)return fetch('/api/send-inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(direct),signal:AbortSignal.timeout(22000)});
 return fetch(legacy.url,{method:'POST',headers:legacy.headers,body:JSON.stringify(legacy.body),signal:AbortSignal.timeout(18000)});
}
// Lets a client quote the same reference the office sees in the notification.
export const referenceText=response=>/^[0-9a-f-]{36}$/.test(response?.reference||'')?' Номер: '+response.reference.slice(0,8).toUpperCase()+'.':'';
// 422 is returned before anything is sent, so a fresh CAPTCHA may be retried.
export const captchaRefused=error=>error?.httpStatus===422;
