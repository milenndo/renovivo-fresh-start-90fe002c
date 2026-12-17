import { lookup } from 'node:dns/promises';
const host='dvshtyyyvjxoydoxmebr.supabase.co';
export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='GET')return res.status(405).json({error:'method'});
  const checkDNS=async name=>{try{const result=await lookup(name);return {ok:true,family:result.family}}catch(e){return {ok:false,code:e.code||'unknown'}}};
  const check=async route=>{const start=Date.now();try{
    const r=await fetch('https://'+host+'/functions/v1/'+route,{method:'OPTIONS',headers:{Origin:'https://www.renovivo.bg','Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'apikey,authorization,content-type'},signal:AbortSignal.timeout(7000),redirect:'manual'});
    return {status:r.status,ms:Date.now()-start,origin:r.headers.get('access-control-allow-origin'),allowedHeaders:r.headers.get('access-control-allow-headers'),allowedMethods:r.headers.get('access-control-allow-methods')};
  }catch(e){return {error:e.name,code:e.cause?.code||null,ms:Date.now()-start}}};
  const [dns,control,inspection,contact]=await Promise.all([checkDNS(host),checkDNS('supabase.com'),check('send-inspection-email'),check('send-contact-email')]);
  return res.status(200).json({dns,control,inspection,contact});
}
