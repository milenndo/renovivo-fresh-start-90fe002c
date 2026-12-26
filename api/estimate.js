import {readInput} from '../edition/calculator-options.js'
import {scopeView} from '../pricing/scope.js'
import {estimate} from '../pricing/engine.js'
import {clientView,variants} from '../pricing/client.js'
import {loadCatalog} from '../pricing/catalog.js'
import {provisional} from '../pricing/provisional.js'
// Sums reach the public site only from an approved private catalogue. Until the
// owner approves one, production answers with the scope and invites a consultation.
const approved=()=>process.env.VERCEL_ENV!=='production'||process.env.RENOVIVO_PRICING_PUBLIC==='approved';
const preview=()=>['preview','development'].includes(process.env.VERCEL_ENV);
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Robots-Tag','noindex');
 if(req.method!=='POST')return res.status(405).json({error:'METHOD'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'CONTENT_TYPE'});
 if(Number(req.headers['content-length']||0)>2000)return res.status(413).json({error:'SIZE'});
 const input=readInput(req.body);
 if(!input.ok)return res.status(400).json({error:'INVALID_DATA',field:input.field,message:input.message});
 try{
  // Only the standard renovation matches the current priced model.
  if(input.value.standard!=='medium'||!approved())return res.status(200).json(scopeView(input.value));
  const homes=variants(input.value),catalog=approved()?loadCatalog():null,results=homes.map(h=>estimate(h,catalog));
  // Which rates are missing is internal information: count only, no details.
  const missing=results.reduce((n,r)=>n+r.problems.length,0);if(missing)console.log(JSON.stringify({event:'estimate_without_price',problems:missing}));
  return res.status(200).json(clientView(input.value,results,preview()&&input.value.condition!=='unusual'?provisional(homes):null));
 }catch{console.error(JSON.stringify({event:'estimate_failed'}));return res.status(500).json({error:'ESTIMATE'})}
}
