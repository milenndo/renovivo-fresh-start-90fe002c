import { createClient } from 'npm:@supabase/supabase-js@2';
import { verifyCaptcha } from '../_shared/captcha.ts';

const BUCKET='offer-photos';
const MAX_FILES=6, MAX_FILE=3*1024*1024, MAX_TOTAL=12*1024*1024;
const ORIGINS=new Set(['https://www.renovivo.bg','https://renovivo.bg']);
const TYPES:Record<string,string>={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
const text=(v:unknown)=>typeof v==='string'?v.trim():'';
const esc=(v:string)=>v.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c));
function signature(bytes:Uint8Array,type:string){
 if(type==='image/jpeg')return bytes.length>=3&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255;
 if(type==='image/png')return bytes.length>=8&&[137,80,78,71,13,10,26,10].every((v,i)=>bytes[i]===v);
 if(type==='image/webp')return bytes.length>=12&&String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP';
 return false;
}
Deno.serve(async req=>{
 const origin=req.headers.get('origin')||'';
 const headers={'Access-Control-Allow-Origin':ORIGINS.has(origin)?origin:'https://www.renovivo.bg','Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin','Content-Type':'application/json','Cache-Control':'no-store'};
 const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers});
 if(!ORIGINS.has(origin))return json({error:'Origin not allowed'},403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return json({error:'Method not allowed'},405);
 const length=Number(req.headers.get('content-length')||0);
 if(length>MAX_TOTAL+64*1024)return json({error:'Request too large'},413);
 const url=Deno.env.get('SUPABASE_URL'), key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
 if(!url||!key||!Deno.env.get('HCAPTCHA_SECRET')?.trim())return json({error:'Service not configured'},503);
 const supabase=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const id=crypto.randomUUID();
 const paths:string[]=[];
 let committed=false, insertAttempted=false;
 try{
  if(!req.headers.get('content-type')?.startsWith('multipart/form-data;'))return json({error:'Invalid content type'},415);
  const form=await req.formData();
  const captcha=await verifyCaptcha(form.get('captcha_token'),req);
  if(!captcha.ok)return json({error:'Captcha verification failed'},captcha.status);
  const name=text(form.get('client_name')), phone=text(form.get('client_phone')), email=text(form.get('client_email')), area=text(form.get('approximate_area')), notes=text(form.get('notes'));
  if(name.length<2||name.length>100||!/^\+?[\d ().-]+$/.test(phone)||!/^\d{7,15}$/.test(phone.replace(/\D/g,''))||phone.length>30||email.length>150||(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||area.length>20||(area&&(!Number.isFinite(Number(area))||Number(area)<=0))||notes.length>1000||!notes||form.get('consent')!=='yes')return json({error:'Invalid form data'},400);
  const files=form.getAll('photos');
  if(files.length>MAX_FILES||files.some(f=>!(f instanceof File)))return json({error:'Invalid file list'},400);
  const images=files as File[];
  if(images.some(f=>!TYPES[f.type]||f.size===0||f.size>MAX_FILE)||images.reduce((n,f)=>n+f.size,0)>MAX_TOTAL)return json({error:'Invalid file type or size'},400);
  for(const image of images){if(!signature(new Uint8Array(await image.slice(0,12).arrayBuffer()),image.type))return json({error:'Invalid image signature'},400);}
  if(images.length){
   const b=await supabase.storage.getBucket(BUCKET);
   if(b.error||!b.data||b.data.public!==false)return json({error:'Private storage not configured'},503);
  }
  const links:string[]=[];
  for(const [i,image] of images.entries()){
   const path=id+'/'+(i+1)+'.'+TYPES[image.type];
   const up=await supabase.storage.from(BUCKET).upload(path,image,{contentType:image.type,upsert:false});
   if(up.error)throw Error('Storage upload failed');
   paths.push(path);
   const signed=await supabase.storage.from(BUCKET).createSignedUrl(path,7*24*60*60);
   if(signed.error||!signed.data?.signedUrl)throw Error('Storage signing failed');
   links.push(signed.data.signedUrl);
  }
  const stored=['Тип проект: Безплатна ориентировъчна оферта','Референция: '+id,area?'Площ: '+area+' m²':'',notes,'Снимки: '+paths.length,...paths.map(p=>'Файл: '+BUCKET+'/'+p)].filter(Boolean).join('\n');
  insertAttempted=true;
  const inserted=await supabase.from('inspection_requests').insert({client_name:name,client_phone:phone,client_email:email||null,address:'Не е предоставен адрес (ориентировъчна оферта без оглед)',notes:stored});
  if(inserted.error){insertAttempted=false;throw Error('Database insert failed');}
  committed=true;
  const apiKey=Deno.env.get('RESEND_API_KEY')?.replace(/[^\x20-\x7E]/g,'').trim(), from=Deno.env.get('RESEND_FROM_EMAIL')?.trim();
  if(!apiKey||!from)return json({success:true,emailSent:false,reference:id,photoCount:paths.length});
  const html='<h2>Нова заявка за безплатна ориентировъчна оферта</h2><p>Референция: '+esc(id)+'</p><p>Име: '+esc(name)+'<br>Телефон: '+esc(phone)+'<br>Имейл: '+esc(email||'Не е посочен')+'<br>Площ (m²): '+esc(area||'Не е посочена')+'</p><pre style="white-space:pre-wrap;font-family:Arial,sans-serif">'+esc(notes)+'</pre><p>Снимки: '+paths.length+'</p>'+links.map((link,i)=>'<p><a href="'+esc(link)+'">Снимка '+(i+1)+'</a> (връзката е валидна 7 дни)</p>').join('');
  let accepted=false;
  try{
   const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json'},body:JSON.stringify({from,to:['office@renovivo.bg'],reply_to:email||undefined,subject:'Безплатна ориентировъчна оферта — '+name,html}),signal:AbortSignal.timeout(15000)});
   accepted=response.ok;
  }catch{accepted=false;}
  return json({success:true,emailSent:accepted,reference:id,photoCount:paths.length});
 }catch{
  // On an ambiguous DB timeout preserve files for reconciliation rather than deleting a possibly referenced object.
  if(!committed&&!insertAttempted&&paths.length){try{await supabase.storage.from(BUCKET).remove(paths);}catch{/* admin reconciliation */}}
  console.error('offer request failed',id,committed?'saved':insertAttempted?'db-unconfirmed':'not-saved');
  if(committed)return json({success:true,emailSent:false,reference:id,photoCount:paths.length});
  return json({error:'Request could not be confirmed',reference:id},500);
 }
});
