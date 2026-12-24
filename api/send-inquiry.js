// Same-origin contact delivery. No customer data is sent until the server-side
// CAPTCHA has passed. Success requires acceptance by the mail provider.
const origins=new Set(['https://renovivo.bg','https://www.renovivo.bg']);
const recipient='office@renovivo.bg';
const mailKey=()=>process.env.RENOVIVO_RESEND_API_KEY?.trim();
const fromEmail=()=>process.env.RESEND_FROM_EMAIL?.trim()||'Renovivo <office@renovivo.bg>';
const sitekey=()=>process.env.HCAPTCHA_SITE_KEY?.trim()||'f0f49628-5bd2-4a88-853e-db5a9758c6f2';
const clean=x=>typeof x==='string'?x.trim():'';
const emailOk=x=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x);
// Public commit id, so the post-deployment check can tell which build answers.
const release=()=>(process.env.VERCEL_GIT_COMMIT_SHA||'').slice(0,12);
let legacyCache,legacyExpires=0,legacyProbe;
async function legacyStatus(){
 if(Date.now()<legacyExpires&&legacyCache)return legacyCache;
 if(legacyProbe)return legacyProbe;
 const base='https://dvshtyyyvjxoydoxmebr.supabase.co/functions/v1/';
 const check=async route=>{try{
  const r=await fetch(base+route,{method:'OPTIONS',headers:{Origin:'https://www.renovivo.bg','Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'apikey,authorization,content-type'},signal:AbortSignal.timeout(1800),redirect:'manual'});
  const origin=r.headers.get('access-control-allow-origin');
  return r.ok&&(origin==='*'||origin==='https://www.renovivo.bg');
 }catch{return false}};
 legacyProbe=Promise.all([check('send-inspection-email'),check('send-contact-email')]).then(([inspection,contact])=>{legacyCache={inspection,contact};legacyExpires=Date.now()+15000;return legacyCache}).finally(()=>{legacyProbe=undefined});
 return legacyProbe;
}

export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 const ready=!!(mailKey()&&fromEmail()&&process.env.HCAPTCHA_SECRET?.trim());
 if(req.method==='GET')return res.status(200).json(ready?{ready,release:release(),sitekey:sitekey()}:{ready,release:release(),legacy:await legacyStatus()});
 if(req.method!=='POST')return res.status(405).json({error:'METHOD'});
 if(!origins.has(req.headers.origin))return res.status(403).json({error:'ORIGIN'});
 if(!ready)return res.status(503).json({error:'MAIL_NOT_CONFIGURED'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'CONTENT_TYPE'});
 const length=Number(req.headers['content-length']||0);
 if(!Number.isFinite(length)||length>20000)return res.status(413).json({error:'SIZE'});
 let data=req.body;
 if(typeof data==='string'){try{data=JSON.parse(data)}catch{return res.status(400).json({error:'INVALID_JSON'})}}
 if(!data||typeof data!=='object'||Array.isArray(data))return res.status(400).json({error:'INVALID_DATA'});
 const name=clean(data.name),phone=clean(data.phone),email=clean(data.email),message=clean(data.message),token=clean(data.captcha_token),source=clean(data.source);
 if(!['consultation','contact'].includes(source)||name.length<2||name.length>100||phone.length>35||email.length>150||(!phone&&!email)||(phone&&!(/^\+?[\d ().-]+$/.test(phone)&&/^\d{7,15}$/.test(phone.replace(/\D/g,''))))||(email&&!emailOk(email))||message.length<1||message.length>1000||!token||token.length>8000||data.consent!==true)return res.status(400).json({error:'INVALID_DATA'});
 try{
  const verified=await fetch('https://api.hcaptcha.com/siteverify',{method:'POST',body:new URLSearchParams({secret:process.env.HCAPTCHA_SECRET.trim(),response:token,sitekey:sitekey()}),signal:AbortSignal.timeout(6000)});
  const captcha=await verified.json();
  if(!verified.ok||captcha.success!==true||!['renovivo.bg','www.renovivo.bg'].includes(captcha.hostname))return res.status(422).json({error:'CAPTCHA'});
 }catch{return res.status(502).json({error:'CAPTCHA_UNAVAILABLE'})}
 const reference=crypto.randomUUID();
 const subject=source==='consultation'?'Ново запитване за консултация — Renovivo':'Ново запитване от контактната форма — Renovivo';
 const body=['Ново запитване от renovivo.bg','Референция: '+reference,'Име: '+name,'Телефон: '+(phone||'Не е посочен'),'Имейл: '+(email||'Не е посочен'),'','Описание:',message].join('\n');
 try{
  const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+mailKey(),'Content-Type':'application/json','Idempotency-Key':reference},body:JSON.stringify({from:fromEmail(),to:[recipient],subject,text:body,reply_to:email||undefined,tags:[{name:'form',value:source}]}),signal:AbortSignal.timeout(12000)});
  const result=await r.json();
  if(!r.ok||typeof result.id!=='string'){console.error(JSON.stringify({event:'inquiry_rejected',form:source,reference,status:r.status}));return res.status(502).json({error:'MAIL_REJECTED',reference})}
  // Counts accepted enquiries without cookies or personal data.
  console.log(JSON.stringify({event:'inquiry_accepted',form:source,reference}));
  return res.status(200).json({success:true,emailSent:true,reference});
 }catch{console.error(JSON.stringify({event:'inquiry_unconfirmed',form:source,reference}));return res.status(504).json({error:'MAIL_UNCONFIRMED',reference})}
}
