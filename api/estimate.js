import {readInput} from '../edition/calculator-options.js'
import {estimate} from '../pricing/engine.js'
import {clientView} from '../pricing/client.js'
import {loadCatalog} from '../pricing/catalog.js'
// Production stays closed until the owner approves the pricing policy.
const production=()=>process.env.VERCEL_ENV==='production';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Robots-Tag','noindex');
 if(production()&&process.env.RENOVIVO_PRICING_PUBLIC!=='approved')return res.status(404).json({error:'NOT_AVAILABLE'});
 if(req.method!=='POST')return res.status(405).json({error:'METHOD'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'CONTENT_TYPE'});
 if(Number(req.headers['content-length']||0)>2000)return res.status(413).json({error:'SIZE'});
 const input=readInput(req.body);
 if(!input.ok)return res.status(400).json({error:'INVALID_DATA',field:input.field,message:input.message});
 try{
  const demo=req.body.demo===true&&!production();
  const catalog=demo?(await import('../pricing/synthetic.js')).syntheticCatalog():loadCatalog();
  const result=estimate(input.value,catalog);
  // Which rates are missing is internal information: count only, no details.
  if(result.status!=='READY')console.log(JSON.stringify({event:'estimate_without_price',problems:result.problems.length}));
  return res.status(200).json(clientView(result,{demo}));
 }catch{console.error(JSON.stringify({event:'estimate_failed'}));return res.status(500).json({error:'ESTIMATE'})}
}
