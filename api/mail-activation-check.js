// Diagnostic branch only. Never merge into main.
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(process.env.VERCEL_ENV!=='preview'||req.method!=='GET')return res.status(404).end();
 const key=process.env.RENOVIVO_RESEND_API_KEY?.trim();
 if(!key)return res.status(200).json({configured:false});
 try{
  const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','Idempotency-Key':'renovivo-activation-test-20261217-02'},body:JSON.stringify({from:'Renovivo <office@renovivo.bg>',to:['office@renovivo.bg'],subject:'ТЕСТ Renovivo — нов ключ 17.12.2026',text:'Тестово съобщение от новата сървърна функция във Vercel. Име: Димитрина Илиева. Референция: RNV-RESEND-1712-02. Това е технически тест, не реално запитване.'}),signal:AbortSignal.timeout(10000)});
  const d=await r.json();
  return res.status(200).json({configured:true,providerStatus:r.status,accepted:r.ok&&typeof d.id==='string',error:r.ok?undefined:String(d.message||d.name||'unknown').slice(0,400)});
 }catch(e){return res.status(200).json({configured:true,error:'RESEND_UNREACHABLE',code:e.cause?.code||null})}
}
