import test from 'node:test'
import assert from 'node:assert/strict'
import {gzipSync} from 'node:zlib'
import {readInput,toQuery,fromQuery,extras,standards,conditions} from '../edition/calculator-options.js'
import {readContext,makeNotes} from '../edition/client-scenarios.js'
import {quantify,geometry,scenarios} from '../pricing/quantities.js'
import {estimate,cost,sell,recordProblem} from '../pricing/engine.js'
import {operations} from '../pricing/operations.js'
import {dec,mul,cents,ceilTo} from '../pricing/money.js'
import {syntheticCatalog} from '../pricing/synthetic.js'
import {clientView} from '../pricing/client.js'
import {loadCatalog} from '../pricing/catalog.js'
import {validationStatus,compareQuantities} from '../pricing/backtest.js'
const home=(x={})=>readInput({condition:'shell',systems:'',area:80,rooms:3,baths:1,standard:'medium',extras:[],...x}).value
const date='2026-12-24',q=(input,i=1)=>Object.fromEntries(quantify(input,i).map(l=>[l.operation_id,l.quantity]))
const settings=syntheticCatalog().settings

test('input: only four plain answers, impossible homes refused',()=>{
 for(const [x,field] of [[{condition:'x'},'condition'],[{condition:'old'},'systems'],[{area:0},'area'],[{area:-80},'area'],[{area:'1e2'},'area'],[{area:401},'area'],[{rooms:0},'rooms'],[{rooms:'2.5'},'rooms'],[{baths:9},'baths'],[{standard:'constructor'},'standard'],[{area:25,rooms:6},'area'],[{area:300,rooms:1},'rooms']]){const r=readInput({condition:'shell',area:80,rooms:3,baths:1,standard:'basic',...x});assert.equal(r.ok,false);assert.equal(r.field,field)}
 assert.deepEqual(home({extras:['kitchen','__proto__','x']}).extras,['kitchen'])
})
test('every accepted home gives finite, positive geometry in every scenario',()=>{
 let n=0
 for(const condition of ['shell','partial','old'])for(let area=20;area<=400;area+=20)for(let rooms=1;rooms<10;rooms++)for(let baths=1;baths<6;baths++){
  const r=readInput({condition,systems:'unknown',area,rooms,baths,standard:'basic'});if(!r.ok)continue;n++
  for(const i of [0,1,2]){const g=geometry(r.value,i);for(const k of ['dryFloor','dryWalls','bathWalls','baseboard'])assert.ok(g[k]>0&&Number.isFinite(g[k]),k+JSON.stringify(r.value));assert.ok(Math.abs(g.dryFloor+g.bathFloor-area)<1e-6)}
 }
 assert.ok(n>500)
})
test('systems are replaced only on request',()=>{
 const id=['ELE-03','PLU-02'],none=(x,i)=>id.every(k=>!(k in q(home(x),i)))
 for(const i of [0,1,2])for(const c of ['shell','partial'])assert.ok(none({condition:c},i))
 for(const i of [0,1,2]){assert.ok(none({condition:'old',systems:'keep'},i));assert.ok(!none({condition:'old',systems:'replace'},i))}
 assert.ok(none({condition:'old',systems:'unknown'},1));assert.ok(!none({condition:'old',systems:'unknown'},2))
 assert.ok(q(home({condition:'old',systems:'keep'}))['ELE-01']<q(home({condition:'old',systems:'replace'}))['ELE-01']/2)
})
test('new build has no demolition; extras appear only when chosen',()=>{
 const base=q(home());for(const k of ['DEM-01','DEM-02','DEM-03','DEM-04','FUR-01','FUR-02','HVA-01','HVA-02','LIG-02','DES-01','LOG-03'])assert.ok(!(k in base),k)
 const all=q(home({extras:Object.keys(extras)}));for(const k of ['FUR-01','FUR-02','HVA-01','HVA-02','LIG-02','DES-01','LOG-03'])assert.ok(all[k]>0,k)
 assert.ok(q(home({area:120})) ['PNT-01']>base['PNT-01']);assert.ok(q(home({baths:2}))['TIL-01']>base['TIL-01'])
})
test('operation identifiers are unique and carry a unit and a rule',()=>{assert.equal(new Set(operations.map(o=>o.id)).size,operations.length);for(const o of operations)assert.ok(o.unit&&o.rule&&o.group&&/^\d\d$/.test(o.wbs))})
test('money is exact and rounds half up',()=>{assert.equal(cents(dec('0.1')+dec('0.2')),30);assert.equal(cents(dec('1.005')),101);assert.equal(cents(mul(dec('3'),dec('0.335'))),101);assert.equal(ceilTo(dec('11'),dec('5')),dec('15'));for(const x of ['-1','','1e3','1,5',null,undefined,NaN])assert.throws(()=>dec(x))})
test('reference example of the specification',()=>{
 const total=['4000','3000','1000','800','700','500'].reduce((a,b)=>a+dec(b),0n);assert.equal(cents(total),1000000)
 const r=sell(total,settings);assert.equal(r.net,1250000);assert.equal(r.gross,1500000);assert.equal(r.margin,.2);assert.equal(r.markup,.25)
})
test('discount below the minimum margin and invalid margin are refused',()=>{
 const c=dec('10000');assert.ok(sell(c,settings,'0.1').margin>.1);assert.throws(()=>sell(c,settings,'0.15'),/BELOW/);assert.throws(()=>sell(c,{...settings,target_margin:'1'}),/MARGIN/)
 assert.equal(sell(dec('100'),{...settings,minimum_net_sale:'500'}).net,50000)
})
test('cost: duplicates, bad quantities, packs, client materials, zero',()=>{
 const c=syntheticCatalog(),o={standard:'basic',scenario:'base',date},line=(operation_id,quantity)=>({operation_id,quantity})
 assert.throws(()=>cost([line('PNT-01',1),line('PNT-01',1)],c,o),/DUPLICATE/)
 for(const x of [-1,NaN,Infinity])assert.throws(()=>cost([line('PNT-01',x)],c,o),/QUANTITY/)
 const r=cost([line('PNT-01',2),line('PNT-02',2)],c,o);assert.deepEqual([r.materials[0].needed,r.materials[0].purchased],[4.4,5])
 assert.equal(cost([line('PNT-01',2)],c,{...o,clientMaterials:['TEST-MATERIAL']}).parts.material,0)
 assert.equal(cost([line('PNT-01',0)],c,o).parts.labour,0)
})
test('missing, unapproved, unverified or expired data blocks the price',()=>{
 const blocked=(change,text)=>{const c=syntheticCatalog();change(c);const r=estimate(home(),c,{date});assert.equal(r.status,'BLOCKED');assert.ok(r.problems.some(p=>p.includes(text)),text+' '+r.problems);const v=clientView(r);assert.equal(v.range,null);assert.ok(!JSON.stringify(v).includes(text))}
 blocked(c=>delete c.operations['PNT-01'],'PNT-01 MISSING')
 blocked(c=>c.operations['PNT-01'].valid_to='2026-01-01','EXPIRED')
 blocked(c=>c.operations['PNT-01'].approval_status='DRAFT','NOT_APPROVED')
 blocked(c=>c.operations['PNT-01'].evidence_status='MARKET_REFERENCE','UNVERIFIED')
 blocked(c=>c.operations['PNT-01'].standards.medium.labour_hours=null,'INCOMPLETE')
 blocked(c=>c.resources['TEST-LABOUR'].net_cost=null,'INCOMPLETE')
 blocked(c=>c.resources['TEST-MATERIAL'].valid_to='2026-01-01','MATERIAL_')
 blocked(c=>c.settings.tax.approval_status='DRAFT','TAX_UNCONFIRMED')
 blocked(c=>c.settings.target_margin='1.2','MARGIN')
 blocked(c=>c.approval.status='DRAFT','CATALOG_NOT_APPROVED')
 assert.equal(estimate(home(),null,{date}).status,'BLOCKED');assert.equal(recordProblem(undefined,date),'MISSING')
})
test('range is ordered for every combination',()=>{
 const c=syntheticCatalog()
 for(const condition of ['shell','partial','old'])for(const systems of condition==='old'?['keep','replace','unknown']:[''])for(const standard of Object.keys(standards))for(const [area,rooms,baths] of [[30,1,1],[65,2,1],[120,4,2],[300,7,4]]){const r=estimate(home({condition,systems,standard,area,rooms,baths}),c,{date});assert.equal(r.status,'READY',r.problems.join());assert.ok(r.results.low.price.net<r.results.high.price.net)}
 assert.equal(estimate(home({condition:'unusual'}),c,{date}).status,'BLOCKED')
})
test('a saved estimate does not change with the catalogue',()=>{const c=syntheticCatalog(),r=estimate(home(),c,{date}),before=JSON.stringify(r);c.settings.target_margin='0.5';c.settings.tax.mode='included';c.version='NEXT';assert.equal(JSON.stringify(r),before)})
test('client answer holds only allowed fields and no private value',()=>{
 for(const mode of ['included','excluded','not_registered']){const c=syntheticCatalog();c.settings.tax.mode=mode;const r=estimate(home(),c,{date}),v=clientView(r);assert.deepEqual(Object.keys(v).sort(),['assumptions','demo','excluded','included','range','status','tax','validTo']);assert.deepEqual(Object.keys(v.range),['low','high','currency']);assert.equal(v.range.low%500,0);const p=r.results.high.price;assert.ok(v.range.high*100>=(mode==='included'?p.gross:p.net))
 assert.ok(!/margin|labour|hours|TEST-|risk|overhead|марж|себестойност|човекочас|[A-Z]{3}-\d\d/i.test(JSON.stringify(v)))}
})
test('client wording follows the answers',()=>{
 const v=x=>clientView(estimate(home(x),null,{date}))
 assert.ok(v({condition:'old',systems:'keep'}).excluded.includes('Пълна подмяна на ток и вода'));assert.ok(v({}).excluded.includes('Кухня'));const k=v({extras:['kitchen']});assert.ok(!k.excluded.includes('Кухня')&&k.included.includes('Кухня с монтаж'))
 assert.ok(v({condition:'old',systems:'unknown'}).assumptions.some(x=>x.includes('Долната граница')))
})
test('all answers reach the consultation, within the message limit',()=>{
 let longest=0
 for(const condition of Object.keys(conditions)){const value=home({condition,systems:'unknown',area:123.45,rooms:5,baths:2,standard:'signature',extras:Object.keys(extras)});assert.deepEqual(fromQuery(new URLSearchParams(toQuery(value))),value)
 const context=readContext('?'+toQuery(value)+'&src=flyer-malinova-dolina&scenario=existing-home&level=2'),notes=makeNotes({type:context.type,area:context.area,goal:context.goal,description:'ж'.repeat(600)},context);for(const x of ['Signature','Стаи: 5','123.45','Кухня с монтаж'])assert.ok(notes.includes(x),x);longest=Math.max(longest,notes.length)}
 assert.ok(longest<=1000,'longest '+longest)
 assert.equal(readContext('?calc=1&cond=<b>&area=80').calc,undefined)
})
test('private catalogue is read from the environment value; damaged data is no data',()=>{assert.equal(loadCatalog(gzipSync(JSON.stringify(syntheticCatalog())).toString('base64')).version,'SYNTHETIC');const e=console.error;console.error=()=>{};try{assert.equal(loadCatalog('broken'),null)}finally{console.error=e}assert.equal(loadCatalog(''),null)})
test('small samples stay NOT_VALIDATED',()=>{assert.equal(validationStatus([]),'NOT_VALIDATED');assert.equal(validationStatus([{role:'calibration'},{role:'validation'},{role:'validation'}]),'NOT_VALIDATED');assert.equal(compareQuantities([{operation_id:'PNT-01',quantity:110}],{'PNT-01':100})[0].relative,.1)})

const {default:handler}=await import('../api/estimate.js')
async function call(body,env={},headers={},method='POST'){
 const old={...process.env},log=console.log,logs=[];Object.assign(process.env,env);console.log=x=>logs.push(x)
 const res={setHeader(){},status(c){this.code=c;return this},json(b){this.body=b;return this}}
 try{await handler({method,headers:{'content-type':'application/json','content-length':'200',...headers},body},res)}finally{console.log=log;for(const k of Object.keys(env))old[k]===undefined?delete process.env[k]:process.env[k]=old[k]}
 return {code:res.code,body:res.body,logs:logs.join()}
}
const body={condition:'shell',area:80,rooms:3,baths:1,standard:'medium',extras:[]}
test('api: closed in production, demo never available there',async()=>{
 assert.equal((await call({...body,demo:true},{VERCEL_ENV:'production'})).code,404)
 const r=await call({...body,demo:true},{VERCEL_ENV:'production',RENOVIVO_PRICING_PUBLIC:'approved'});assert.equal(r.code,200);assert.equal(r.body.range,null);assert.equal(r.body.demo,false)
 const d=await call({...body,demo:true},{VERCEL_ENV:'preview'});assert.equal(d.body.demo,true);assert.ok(d.body.range)
})
test('api: validation and honest answer without rates',async()=>{
 assert.equal((await call(body,{},{},'GET')).code,405);assert.equal((await call(body,{},{'content-type':'text/plain'})).code,415);assert.equal((await call(body,{},{'content-length':'9999'})).code,413)
 const bad=await call({...body,area:'x'});assert.equal(bad.code,400);assert.equal(bad.body.field,'area')
 const r=await call(body);assert.equal(r.body.status,'CONSULTATION');assert.equal(r.body.range,null);assert.ok(!r.logs.includes('80'))
})
