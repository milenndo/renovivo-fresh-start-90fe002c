import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {build} from 'esbuild'

const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
const out=await build({entryPoints:[new URL('../edition/budget.ts',import.meta.url).pathname],bundle:true,write:false,format:'esm'})
const {table,works,standards,never,items,defaults,lines,total,money}=await import('data:text/javascript;base64,'+Buffer.from(out.outputFiles[0].text).toString('base64'))

// Owner's decisions: one whole sum from–to, no rates, no tax wording, no vague "turnkey" term.
test('calculator and budget page show no rate per m² or tax note',()=>{
 const site=read('edition/site.tsx')
 const section=site.slice(site.indexOf('function Budget()'),site.indexOf('\n}',site.indexOf('function Budget()')))
 const page=site.split('\n').find(l=>l.includes('page("budget"'))
 for(const part of [section,page,read('public/edition/site.js')]){assert.ok(part);assert.doesNotMatch(part,/ДДС|€\/м²/)}
})
test('the public site never says "до ключ"',()=>{
 const files=['index.html',...['edition','public','src/content','src/data'].flatMap(d=>readdirSync(new URL('../'+d,import.meta.url),{recursive:true}).map(f=>d+'/'+f))]
 for(const f of files.filter(f=>/\.(tsx?|js|md|html|txt|xml)$/.test(f)))assert.doesNotMatch(read(f),/до ключ/i,f)
})
test('sums grow with area, baths, standard and scope',()=>{
 const [fresh,full]=works.map(w=>table.sums[w.id])
 for(let t=0;t<3;t++)for(let b=0;b<3;b++)table.areas.forEach((a,i)=>{for(const k of [0,1]){
  for(const kind of [fresh,full]){
   assert.ok(kind[t][b][i][0]<kind[t][b][i][1])
   if(i)assert.ok(kind[t][b][i][k]>kind[t][b][i-1][k],'area '+a)
   if(t)assert.ok(kind[t][b][i][k]>kind[t-1][b][i][k],'standard '+a)
   if(b)assert.ok(kind[t][b][i][k]>kind[t][b-1][i][k],'baths '+a)
  }
  assert.ok(fresh[t][b][i][k]<full[t][b][i][k],'scope '+a)
 }})
 for(const x of items)for(let t=0;t<3;t++)table.areas.forEach((a,i)=>{
  const [low,high]=table.extra[x.id][t][i];assert.ok(low>0&&low<high)
  if(t)assert.ok(low>=table.extra[x.id][t-1][i][0]);if(i)assert.ok(low>=table.extra[x.id][t][i-1][0])
 })
})
// Owner's decision: every plan includes electricity and water; furniture and appliances stay separate.
test('two kinds of work, three standards, separate furniture and appliances',()=>{
 assert.deepEqual(works.map(w=>w.id),['new','full']);assert.deepEqual(standards,['Базов','Стандарт','Signature'])
 for(const w of works)assert.match(w.included,/ток и вода/)
 assert.doesNotMatch(never,/ток|вода|стени/);assert.deepEqual(items.map(x=>x.id),['cabinets','loose','appliances'])
 assert.deepEqual(defaults[0],[])
})
test('total is the sum of the chosen lines',()=>{
 const rows=lines(80,'full',1,1,['cabinets','appliances'])
 assert.equal(rows[2],null);assert.deepEqual(rows[1],[10000,12000])
 assert.deepEqual(total(rows),[rows[0][0]+rows[1][0]+rows[3][0],rows[0][1]+rows[1][1]+rows[3][1]])
 assert.match(money(total(rows)),/^от \d+\s\d00 до \d+\s\d00 €$/)
})
test('page gets whole sums only',()=>{assert.doesNotMatch(JSON.stringify(table),/\d\.\d/)})
