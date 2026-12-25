import test from 'node:test'
import assert from 'node:assert/strict'
import {gzipSync} from 'node:zlib'
import {build} from 'esbuild'
import {readInput,toQuery,fromQuery,extras,standards,conditions,homeTypes} from '../edition/calculator-options.js'
import {readContext,makeNotes} from '../edition/client-scenarios.js'
import {quantify,geometry,scenarios} from '../pricing/quantities.js'
import {estimate,cost,sell,recordProblem} from '../pricing/engine.js'
import {operations} from '../pricing/operations.js'
import {dec,mul,cents,ceilTo} from '../pricing/money.js'
import {syntheticCatalog} from '../pricing/synthetic.js'
import {clientView,variants} from '../pricing/client.js'
import {works,provisional,pricedExtras} from '../pricing/provisional.js'
import {track} from '../edition/events.js'
import {loadCatalog} from '../pricing/catalog.js'
import {validationStatus,compareQuantities} from '../pricing/backtest.js'
const answers=(x={})=>readInput({condition:'shell',area:80,rooms:3,baths:1,standard:'medium',extras:[],...x}).value
// The engine gets concrete homes; these are the ones behind plain answers.
const home=(x={})=>({...answers(x),systems:x.systems??'',extras:x.extras||[]})
const viewOf=(x,catalog=null,sums=false)=>{const v=answers(x),h=variants(v);return clientView(v,h.map(i=>estimate(i,catalog,{date})),sums?provisional(h):null)}
const date='2026-12-24',q=(input,i=1)=>Object.fromEntries(quantify(input,i).map(l=>[l.operation_id,l.quantity]))
const settings=syntheticCatalog().settings

test('input: only four plain answers, impossible homes refused',()=>{
 for(const [x,field] of [[{condition:'x'},'condition'],[{area:0},'area'],[{area:-80},'area'],[{area:'1e2'},'area'],[{area:401},'area'],[{rooms:0},'rooms'],[{rooms:'2.5'},'rooms'],[{baths:9},'baths'],[{standard:'constructor'},'standard'],[{area:25,rooms:6},'area'],[{area:300,rooms:1},'rooms']]){const r=readInput({condition:'shell',area:80,rooms:3,baths:1,standard:'basic',...x});assert.equal(r.ok,false);assert.equal(r.field,field)}
 assert.deepEqual(answers({extras:['cabinets','__proto__','x']}).extras,['cabinets'])
 for(const [label,area,rooms] of homeTypes)assert.ok(readInput({condition:'unknown',area,rooms,baths:1,standard:'unknown'}).ok,label)
})
test('every accepted home gives finite, positive geometry in every scenario',()=>{
 let n=0
 for(const condition of ['shell','partial','old'])for(let area=20;area<=400;area+=20)for(let rooms=1;rooms<10;rooms++)for(let baths=1;baths<6;baths++){
  const r=readInput({condition,area,rooms,baths,standard:'basic'});if(!r.ok)continue;n++
  for(const i of [0,1,2]){const g=geometry(r.value,i);for(const k of ['dryFloor','dryWalls','bathWalls','baseboard'])assert.ok(g[k]>0&&Number.isFinite(g[k]),k+JSON.stringify(r.value));assert.ok(Math.abs(g.dryFloor+g.bathFloor-area)<1e-6)}
 }
 assert.ok(n>500)
})
// Owner's decision: every plan has new electricity and water, so it is never a question.
test('unknown answers become concrete homes and every plan has new electricity and water',()=>{
 const of=x=>variants(answers(x))
 assert.deepEqual(of({condition:'unknown'}).map(h=>h.condition),['shell','old']);assert.deepEqual(of({standard:'unknown'}).map(h=>h.standard),['basic','medium'])
 assert.equal(of({condition:'unknown',standard:'unknown'}).length,4)
 for(const h of of({condition:'old'}))for(const i of [0,1,2])assert.ok(q(h,i)['ELE-03']>0&&q(h,i)['PLU-02']>0)
 for(const h of of({}))for(const i of [0,1,2])assert.ok(q(h,i)['ELE-01']>=q(home(),i)['ELE-01'])
 assert.ok(!of({standard:'basic'})[0].extras.includes('lighting'));for(const standard of ['medium','signature'])assert.ok(of({standard})[0].extras.includes('lighting'))
})
test('new build has no demolition; extras appear only when chosen',()=>{
 const base=q(home());for(const k of ['DEM-01','DEM-02','DEM-03','DEM-04','FUR-01','FUR-02','HVA-01','HVA-02','LIG-02','DES-01','LOG-03'])assert.ok(!(k in base),k)
 const all=q(home({extras:['kitchen','wardrobes','heating','climate','lighting','design','nolift','occupied']}));for(const k of ['FUR-01','FUR-02','HVA-01','HVA-02','LIG-02','DES-01','LOG-03'])assert.ok(all[k]>0,k)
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
 const blocked=(change,text)=>{const c=syntheticCatalog();change(c);const r=estimate(home(),c,{date});assert.equal(r.status,'BLOCKED');assert.ok(r.problems.some(p=>p.includes(text)),text+' '+r.problems);const v=clientView(answers(),[r]);assert.equal(v.range,null);assert.ok(!JSON.stringify(v).includes(text))}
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
 for(const condition of ['shell','partial','old'])for(const systems of condition==='old'?['keep','replace','unknown']:[''])for(const standard of ['basic','medium','signature'])for(const [area,rooms,baths] of [[30,1,1],[65,2,1],[120,4,2],[300,7,4]]){const r=estimate(home({condition,systems,standard,area,rooms,baths}),c,{date});assert.equal(r.status,'READY',r.problems.join());assert.ok(r.results.low.price.net<r.results.high.price.net)}
 assert.equal(estimate(home({condition:'unusual'}),c,{date}).status,'BLOCKED')
})
test('a saved estimate does not change with the catalogue',()=>{const c=syntheticCatalog(),r=estimate(home(),c,{date}),before=JSON.stringify(r);c.settings.target_margin='0.5';c.settings.tax.mode='included';c.version='NEXT';assert.equal(JSON.stringify(r),before)})
test('client answer holds only allowed fields and no private value',()=>{
 for(const mode of ['included','excluded','not_registered']){const c=syntheticCatalog();c.settings.tax.mode=mode;const r=estimate(home(),c,{date}),v=clientView(answers(),[r]);assert.deepEqual(Object.keys(v).sort(),['assumptions','excluded','included','lines','pending','provisional','range','status','tax','validTo']);assert.deepEqual(Object.keys(v.range),['low','high']);assert.equal(v.range.low%500,0);const p=r.results.high.price;assert.ok(v.range.high*100>=(mode==='included'?p.gross:p.net))
 assert.ok(!/margin|labour|hours|TEST-|risk|overhead|марж|себестойност|човекочас|[A-Z]{3}-\d\d/i.test(JSON.stringify(v)))}
})
test('client wording follows the answers',()=>{
 assert.ok(viewOf({}).excluded.includes(extras.cabinets));const k=viewOf({extras:['cabinets']});assert.ok(!k.excluded.includes(extras.cabinets))
 for(const x of [{condition:'unknown'},{standard:'unknown'}])assert.ok(viewOf(x).assumptions.some(t=>t.startsWith('Долната граница')))
 assert.ok(viewOf({condition:'partial'}).assumptions.some(t=>t.includes('диапазонът е широк')))
 const odd=viewOf({condition:'unusual'},syntheticCatalog());assert.equal(odd.range,null);assert.deepEqual(odd.included,[])
 assert.ok(!viewOf({condition:'old'}).excluded.some(t=>/ток|вода/.test(t)))
})
// Preview sums. They are unconfirmed, so their only source of truth is src/lib/estimate.ts.
const bundle=await build({entryPoints:[new URL('../src/lib/estimate.ts',import.meta.url).pathname],bundle:true,write:false,format:'esm'})
const legacy=(await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].text).toString('base64'))).estimate
test('preview sums equal the existing price logic',()=>{
 let n=0
 for(const [condition,preset] of [['shell','new'],['old','full']])for(const [tier,standard] of ['basic','medium','signature'].entries())for(const area of [20,44,45,80,137.5,200,201,400])for(const rooms of [1,3,6])for(const baths of [1,2,4])for(const occupied of [false,true])for(const nolift of [false,true]){
  const i={condition,standard,area,rooms,baths,extras:[...occupied?['occupied']:[],...nolift?['nolift']:[]]}
  for(const side of [0,1]){const e=legacy({area,rooms,baths,occupied,floor:nolift?[4,8][side]:3,lift:!nolift},preset,tier);n++;assert.ok(Math.abs(works(i,side)-e[side?'high':'low'])<=26,JSON.stringify([i,side,works(i,side),e]))}
 }
 assert.equal(n,3456)
})
test('preview sums grow with area, baths, standard, scope and doubt; the total is the sum of the lines',()=>{
 const range=x=>viewOf(x,null,true).range,grows=(a,b,why)=>{assert.ok(b.low>=a.low&&b.high>a.high,why+JSON.stringify([a,b]))}
 for(const standard of ['basic','medium','signature'])for(const condition of ['shell','old'])for(const area of [50,80,120,180]){
  const at=range({standard,condition,area});assert.ok(at.low>0&&at.low<at.high);for(const n of [at.low,at.high])assert.equal(n%500,0)
  grows(at,range({standard,condition,area:area+20}),'area');grows(at,range({standard,condition,area,baths:2}),'baths')
  for(const extra of ['cabinets','loose','appliances','occupied','nolift'])grows(at,range({standard,condition,area,extras:[extra]}),extra)
 }
 grows(range({standard:'basic'}),range({standard:'medium'}),'standard');grows(range({standard:'medium'}),range({standard:'signature'}),'standard');grows(range({}),range({condition:'old'}),'scope')
 // The band never falls when the site factor changes at 45 and 200 m².
 for(const [a,b] of [[44,45],[200,201]]){const x=range({area:a}),y=range({area:b});assert.ok(Math.abs(y.high-x.high)/x.high<.1,JSON.stringify([x,y]))}
 const wide=range({condition:'unknown',standard:'unknown'});assert.deepEqual(wide,{low:range({standard:'basic'}).low,high:range({condition:'old'}).high})
 const partial=range({condition:'partial'}),shell=range({});assert.ok(partial.low<shell.low&&partial.high<=shell.high&&partial.high/partial.low>shell.high/shell.low)
 const v=viewOf({extras:Object.keys(extras)},null,true);assert.equal(v.range.low,v.lines.reduce((s,l)=>s+l.low,0));assert.equal(v.range.high,v.lines.reduce((s,l)=>s+l.high,0))
 assert.equal(v.lines.length,1+pricedExtras.length);assert.deepEqual(v.pending,['heating','climate','design'].map(k=>extras[k]));assert.ok(v.provisional);for(const k of v.pending)assert.ok(!v.included.includes(k),k)
})
test('all answers reach the consultation, within the message limit',()=>{
 let longest=0
 for(const condition of Object.keys(conditions)){const value=answers({condition,area:123.45,rooms:5,baths:2,standard:'signature',extras:Object.keys(extras)});assert.deepEqual(fromQuery(new URLSearchParams(toQuery(value))),value)
 const context=readContext('?'+toQuery(value)+'&src=flyer-malinova-dolina&scenario=existing-home&level=2'),notes=makeNotes({type:context.type,area:context.area,goal:context.goal,description:'ж'.repeat(600)},context);for(const x of ['Signature','Стаи: 5','123.45',extras.cabinets])assert.ok(notes.includes(x),x);longest=Math.max(longest,notes.length)}
 assert.ok(longest<=1000,'longest '+longest)
 assert.equal(readContext('?calc=1&cond=<b>&area=80').calc,undefined)
})
test('private catalogue is read from the environment value; damaged data is no data',()=>{assert.equal(loadCatalog(gzipSync(JSON.stringify(syntheticCatalog())).toString('base64')).version,'SYNTHETIC');const e=console.error;console.error=()=>{};try{assert.equal(loadCatalog('broken'),null)}finally{console.error=e}assert.equal(loadCatalog(''),null)})
test('small samples stay NOT_VALIDATED',()=>{assert.equal(validationStatus([]),'NOT_VALIDATED');assert.equal(validationStatus([{role:'calibration'},{role:'validation'},{role:'validation'}]),'NOT_VALIDATED');assert.equal(compareQuantities([{operation_id:'PNT-01',quantity:110}],{'PNT-01':100})[0].relative,.1)})

const {default:handler}=await import('../api/estimate.js')
async function call(body,extra={},headers={},method='POST'){
 // The build itself runs on Vercel, so its own environment must not decide a test.
 const env={VERCEL_ENV:'',RENOVIVO_PRICING_PUBLIC:'',RENOVIVO_PRICING_CATALOG:'',...extra}
 const old={...process.env},log=console.log,logs=[];Object.assign(process.env,env);console.log=x=>logs.push(x)
 const res={setHeader(){},status(c){this.code=c;return this},json(b){this.body=b;return this}}
 try{await handler({method,headers:{'content-type':'application/json','content-length':'200',...headers},body},res)}finally{console.log=log;for(const k of Object.keys(env))old[k]===undefined?delete process.env[k]:process.env[k]=old[k]}
 return {code:res.code,body:res.body,logs:logs.join()}
}
const body={condition:'shell',area:80,rooms:3,baths:1,standard:'medium',extras:[]}
test('api: production never returns an unconfirmed sum',async()=>{
 const raw=gzipSync(JSON.stringify(syntheticCatalog())).toString('base64')
 for(const env of [{VERCEL_ENV:'production'},{VERCEL_ENV:'production',RENOVIVO_PRICING_CATALOG:raw},{VERCEL_ENV:'production',RENOVIVO_PRICING_PUBLIC:'yes'},{VERCEL_ENV:'production',RENOVIVO_PRICING_PUBLIC:'approved'},{VERCEL_ENV:''}])for(const extra of [{},{provisional:true,demo:true,VERCEL_ENV:'preview'}]){
  const r=await call({...body,...extra},env);assert.equal(r.code,200);assert.equal(r.body.range,null);assert.equal(r.body.provisional,false);assert.deepEqual(r.body.lines,[]);assert.ok(r.body.included.length>3);assert.doesNotMatch(JSON.stringify(r.body),/€|EUR/)
 }
 const p=await call(body,{VERCEL_ENV:'preview'});assert.equal(p.body.provisional,true);assert.ok(p.body.range.low<p.body.range.high)
 assert.equal((await call({...body,condition:'unusual'},{VERCEL_ENV:'preview'})).body.range,null)
 const live=await call(body,{VERCEL_ENV:'production',RENOVIVO_PRICING_CATALOG:raw,RENOVIVO_PRICING_PUBLIC:'approved'});assert.equal(live.body.status,'READY');assert.equal(live.body.provisional,false)
})
test('api: validation and honest answer without rates',async()=>{
 assert.equal((await call(body,{},{},'GET')).code,405);assert.equal((await call(body,{},{'content-type':'text/plain'})).code,415);assert.equal((await call(body,{},{'content-length':'9999'})).code,413)
 const bad=await call({...body,area:'x'});assert.equal(bad.code,400);assert.equal(bad.body.field,'area')
 const r=await call(body);assert.equal(r.body.status,'CONSULTATION');assert.equal(r.body.range,null);assert.ok(!r.logs.includes('80'))
})
test('events keep only known names and plain values',()=>{
 globalThis.window={};try{track('calculator_complete',{condition:'old',standard:'Иван 0888',result:'range',phone:'0888'});track('name',{form:'x'});track('lead_submit_success',{form:'contact'});assert.deepEqual(window.dataLayer,[{event:'calculator_complete',condition:'old',result:'range'},{event:'lead_submit_success',form:'contact'}])}finally{delete globalThis.window}
})
