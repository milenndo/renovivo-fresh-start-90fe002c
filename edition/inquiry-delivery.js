// Never retry a submission on another provider: an ambiguous response may
// already represent an accepted request.
export async function getDeliveryConfig(defaultSiteKey){
 try{
  const r=await fetch('/api/send-inquiry',{cache:'no-store',signal:AbortSignal.timeout(3500)});
  const data=await r.json();
  if(r.ok&&data.ready===true&&typeof data.sitekey==='string'&&data.sitekey)return {direct:true,sitekey:data.sitekey};
 }catch{}
 return {direct:false,sitekey:defaultSiteKey};
}
export function submitInquiry(config,direct,legacy){
 if(config.direct)return fetch('/api/send-inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(direct),signal:AbortSignal.timeout(22000)});
 return fetch(legacy.url,{method:'POST',headers:legacy.headers,body:JSON.stringify(legacy.body),signal:AbortSignal.timeout(18000)});
}
