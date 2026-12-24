import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {build} from 'esbuild'

const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
const out=await build({entryPoints:[new URL('../edition/budget.ts',import.meta.url).pathname],bundle:true,write:false,format:'esm'})
const {table,works,budget}=await import('data:text/javascript;base64,'+Buffer.from(out.outputFiles[0].text).toString('base64'))

// Owner's decisions: one sum, no rates, no tax wording, no vague "turnkey" term.
test('calculator and budget page show no range, rate or tax note',()=>{
 const site=read('edition/site.tsx')
 const section=site.slice(site.indexOf('function Budget()'),site.indexOf('\n}',site.indexOf('function Budget()')))
 const page=site.split('\n').find(l=>l.includes('page("budget"'))
 for(const part of [section,page,read('public/edition/site.js')]){assert.ok(part);assert.doesNotMatch(part,/ДДС|€\/м²|\d\s?[–-]\s?\d[\d ]*\s?€/)}
})
test('the public site never says "до ключ"',()=>{
 const files=['index.html',...['edition','public','src/content','src/data'].flatMap(d=>readdirSync(new URL('../'+d,import.meta.url),{recursive:true}).map(f=>d+'/'+f))]
 for(const f of files.filter(f=>/\.(tsx?|js|md|html|txt|xml)$/.test(f)))assert.doesNotMatch(read(f),/до ключ/i,f)
})
test('sums grow with area, baths, standard and scope',()=>{
 const [refresh,fresh,full]=works.map(w=>table.sums[w.id])
 for(let t=0;t<3;t++)for(let b=0;b<3;b++)table.areas.forEach((a,i)=>{
  for(const kind of [refresh,fresh,full]){
   if(i)assert.ok(kind[t][b][i]>kind[t][b][i-1],'area '+a)
   if(t)assert.ok(kind[t][b][i]>kind[t-1][b][i],'standard '+a)
  }
  for(const kind of [fresh,full])if(b)assert.ok(kind[t][b][i]>kind[t][b-1][i],'baths '+a)
  assert.equal(refresh[t][b][i],refresh[t][0][i])
  assert.ok(refresh[t][b][i]<fresh[t][b][i]&&fresh[t][b][i]<full[t][b][i],'scope '+a)
 })
})
test('page gets totals only',()=>{
 const text=JSON.stringify(table);assert.doesNotMatch(text,/\d\.\d/)
 assert.match(budget(80,'full',1),/^около \d+\s\d00 €$/)
})
