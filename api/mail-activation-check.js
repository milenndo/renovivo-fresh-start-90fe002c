// Diagnostic branch only. Never merge into main.
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(process.env.VERCEL_ENV!=='preview'||req.method!=='GET')return res.status(404).end();
 const key=process.env.RESEND_API_KEY?.trim();
 if(!key)return res.status(200).json({configured:false});
 const headers={Authorization:'Bearer '+key,'Content-Type':'application/json'};
 try{
  const d=await fetch('https://api.resend.com/domains',{headers,signal:AbortSignal.timeout(6000)});
  const data=await d.json();
  const domains=Array.isArray(data.data)?data.data.filter(x=>x.name==='renovivo.bg'||x.name.endsWith('.renovivo.bg')).map(x=>({name:x.name,status:x.status})):null;
  return res.status(200).json({configured:true,domainStatus:d.status,domains});
 }catch(e){return res.status(200).json({configured:true,error:'RESEND_UNREACHABLE',code:e.cause?.code||null})}
}
