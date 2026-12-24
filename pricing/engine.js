// Cost and price calculation. Everything returned here is PRIVATE; only
// client.js may build an answer that leaves the server.
import {dec,mul,div,ceilTo,cents,ONE} from './money.js'
import {operationById} from './operations.js'
import {quantify,scenarios} from './quantities.js'
import {coefficients,COEFFICIENTS_VERSION} from './coefficients.v1.js'
const EVIDENCE=new Set(['VERIFIED_ACTUAL','VERIFIED_QUOTE']);
const sum=list=>list.reduce((a,b)=>a+b,0n);
const isDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'');
// Reason a record cannot be used, or '' when it is approved, proven and in date.
export function recordProblem(r,date){
 if(!r)return 'MISSING';
 if(r.approval_status!=='APPROVED')return 'NOT_APPROVED';
 if(!EVIDENCE.has(r.evidence_status))return 'UNVERIFIED';
 if(!isDate(r.valid_from)||!isDate(r.valid_to)||date<r.valid_from)return 'NOT_VALID_YET';
 return date>r.valid_to?'EXPIRED':'';
}
export function settingsProblems(catalog,date){
 const p=[],s=catalog?.settings;
 if(!catalog||catalog.schema!==1||!catalog.version)return ['CATALOG_MISSING'];
 if(catalog.currency!=='EUR')p.push('CURRENCY');
 if(catalog.approval?.status!=='APPROVED'||!catalog.approval.by||!isDate(catalog.approval.date))p.push('CATALOG_NOT_APPROVED');
 if(!isDate(catalog.valid_to)||date>catalog.valid_to)p.push('CATALOG_EXPIRED');
 if(!s)return [...p,'SETTINGS_MISSING'];
 const number=(v,max)=>{try{return dec(v)<=max}catch{return false}};
 if(!['included','excluded','not_registered'].includes(s.tax?.mode)||s.tax.approval_status!=='APPROVED'||s.tax.mode!=='not_registered'&&!number(s.tax.rate,ONE))p.push('TAX_UNCONFIRMED');
 if(!number(s.target_margin,ONE-1n)||!number(s.minimum_margin,ONE-1n)||dec(s.minimum_margin)>dec(s.target_margin))p.push('MARGIN');
 if(!['percent_of_direct','per_labour_hour'].includes(s.overhead?.basis)||!number(s.overhead.value,dec('1000000')))p.push('OVERHEAD');
 if(!Array.isArray(s.project_indirect)||s.project_indirect.some(x=>!number(x.net,dec('1000000'))))p.push('INDIRECT');
 if(!Array.isArray(s.risks)||s.risks.some(r=>!number(r.impact_net,dec('1000000'))||scenarios.some(k=>!number(r.probability?.[k],ONE))))p.push('RISK');
 if(!number(s.minimum_net_sale,dec('100000000')))p.push('MINIMUM_SALE');
 return p;
}
export function cost(lines,catalog,{standard,scenario,date,clientMaterials=[],managementShare=0}){
 const problems=[],detail=[],purchase=new Map();let hours=0n,labour=0n,equipment=0n,subcontract=0n;
 const seen=new Set();
 function add(line){
  if(!Number.isFinite(line.quantity)||line.quantity<0)throw Error('INVALID_QUANTITY '+line.operation_id);
  if(seen.has(line.operation_id))throw Error('DUPLICATE_OPERATION '+line.operation_id);
  if(!operationById.has(line.operation_id))throw Error('UNKNOWN_OPERATION '+line.operation_id);
  seen.add(line.operation_id);
  if(!line.quantity)return;
  const record=catalog.operations?.[line.operation_id],problem=recordProblem(record,date);
  if(problem)return problems.push(line.operation_id+' '+problem);
  const rate=record.standards?.[standard];
  if(!rate)return problems.push(line.operation_id+' MISSING_STANDARD');
  // A missing component is an error, never a zero. A real zero is written as "0".
  try{
   const q=dec(line.quantity),h=mul(q,dec(rate.labour_hours)),worker=catalog.resources?.[rate.labour_resource];
   const wp=recordProblem(worker,date);if(wp)return problems.push(line.operation_id+' LABOUR_'+wp);
   if(!Array.isArray(rate.materials))throw Error();
   const cost=mul(h,dec(worker.net_cost)),e=mul(q,dec(rate.equipment_net)),s=mul(q,dec(rate.subcontract_net));
   for(const m of rate.materials){
    const mp=recordProblem(catalog.resources?.[m.resource],date);
    if(mp){problems.push(line.operation_id+' MATERIAL_'+m.resource+'_'+mp);continue}
    if(!clientMaterials.includes(m.resource))purchase.set(m.resource,(purchase.get(m.resource)||0n)+mul(mul(q,dec(m.per_unit)),ONE+dec(m.waste)));
   }
   hours+=h;labour+=cost;equipment+=e;subcontract+=s;
   detail.push({...line,labour_hours:Number(h)/1e6,labour_cents:cents(cost),equipment_cents:cents(e),subcontract_cents:cents(s)});
  }catch{problems.push(line.operation_id+' INCOMPLETE')}
 }
 lines.forEach(add);
 if(managementShare)add({operation_id:'MNG-01',wbs:'18',name:operationById.get('MNG-01').name,unit:'час',quantity:Math.round(Number(hours)/1e6*managementShare*1000)/1000,rule:operationById.get('MNG-01').rule,provenance:'DERIVED'});
 if(problems.length)return {problems};
 // Materials are bought in whole packs across the project, not per operation.
 const materials=[...purchase].map(([id,need])=>{const r=catalog.resources[id],bought=ceilTo(need,dec(r.pack_size));return {resource:id,needed:Number(need)/1e6,purchased:Number(bought)/1e6,cost:mul(bought,dec(r.net_cost)+dec(r.nonrecoverable_tax)+dec(r.delivery_cost))}});
 const s=catalog.settings,material=sum(materials.map(m=>m.cost)),direct=labour+material+equipment+subcontract;
 const indirect=sum(s.project_indirect.map(x=>dec(x.net)));
 const overhead=s.overhead.basis==='per_labour_hour'?mul(hours,dec(s.overhead.value)):mul(direct,dec(s.overhead.value));
 const risk=sum(s.risks.map(r=>mul(dec(r.probability[scenario]),dec(r.impact_net))));
 return {problems:[],hours:Number(hours)/1e6,detail,materials:materials.map(m=>({...m,cost:cents(m.cost)})),
  parts:{labour:cents(labour),material:cents(material),equipment:cents(equipment),subcontract:cents(subcontract),indirect:cents(indirect),overhead:cents(overhead),risk:cents(risk)},total:direct+indirect+overhead+risk};
}
// Net sale = cost / (1 - margin). A discount is refused below the approved minimum margin.
export function sell(total,settings,discount='0'){
 const margin=dec(settings.target_margin),off=dec(discount);
 if(margin>=ONE||off>=ONE)throw Error('INVALID_MARGIN');
 let net=mul(div(total,ONE-margin),ONE-off);
 const minimum=dec(settings.minimum_net_sale);if(net<minimum)net=minimum;
 const achieved=net>total?div(net-total,net):0n;
 if(net<total||achieved+100n<dec(settings.minimum_margin))throw Error('BELOW_MINIMUM_MARGIN');
 const vat=settings.tax.mode==='not_registered'?0n:mul(net,dec(settings.tax.rate));
 return {net:cents(net),vat:cents(vat),gross:cents(net+vat),margin:Number(achieved)/1e6,markup:total?Number(div(net-total,total))/1e6:0};
}
export function estimate(input,catalog,{date=new Date().toISOString().slice(0,10)}={}){
 const table={...coefficients,...catalog?.coefficients},quantities=Object.fromEntries(scenarios.map((s,i)=>[s,quantify(input,i,table)]));
 const base={inputs:input,quantities,coefficients_version:catalog?.coefficients_version||COEFFICIENTS_VERSION,catalog_version:catalog?.version||null,date};
 const snapshot=x=>structuredClone(x);
 // Sloped ceilings and several levels cannot be derived from floor area.
 if(input.condition==='unusual')return snapshot({...base,status:'BLOCKED',problems:['GEOMETRY_NEEDS_SURVEY']});
 const problems=settingsProblems(catalog,date);
 if(problems.length)return snapshot({...base,status:'BLOCKED',problems});
 const results={};
 for(const [i,scenario] of scenarios.entries()){
  const c=cost(quantities[scenario],catalog,{standard:input.standard,scenario,date,managementShare:table.managementShare[i]});
  if(c.problems.length){problems.push(...c.problems);continue}
  const {total,...rest}=c;results[scenario]={...rest,total:cents(total),price:sell(total,catalog.settings)};
 }
 if(problems.length)return snapshot({...base,status:'BLOCKED',problems:[...new Set(problems)]});
 if(results.low.price.net>results.base.price.net||results.base.price.net>results.high.price.net)return snapshot({...base,status:'BLOCKED',problems:['RANGE_ORDER']});
 return snapshot({...base,status:'READY',problems:[],results,tax:catalog.settings.tax,valid_to:catalog.valid_to});
}
