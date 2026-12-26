import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8')
import {scenarios,readContext,cleanArea,makeNotes} from '../edition/client-scenarios.js'
test('four unique customer scenarios with valid defaults',()=>{assert.equal(new Set(scenarios.map(s=>s.id)).size,4);for(const s of scenarios){const c=readContext('?scenario='+s.id);assert.equal(c.type,s.type);assert.equal(c.area,String(s.area));assert.equal(c.goal,s.goal)}})
test('explicit valid parameters override defaults',()=>{const c=readContext('?scenario=family&area=88.5&type=old&goal=execution&level=2');assert.equal(c.area,'88.5');assert.equal(c.type,'old');assert.equal(c.goal,'execution');assert.equal(c.level,'2')})
test('untrusted query fields do not enter notes',()=>{const c=readContext('?area=1e2&type=constructor&goal=__proto__&src=%3Cscript%3E&scenario=invalid&level=9&work=constructor&baths=9&cabinets=2');assert.deepEqual(c,{scenario:'',type:'',goal:'',area:'',level:'',source:''})})
test('area bounds',()=>{for(const x of ['','0','-1','1001','Infinity','1e2','10.123','<x>'])assert.equal(cleanArea(x),'');for(const x of ['1','65','88.50','1000'])assert.ok(cleanArea(x))})
test('notes include client-selected fields and known source',()=>{const n=makeNotes({type:'old',goal:'turnkey',area:'82',description:'Семейно жилище'},readContext('?scenario=family&src=flyer-mladost&level=1'));for(const s of ['82 м²','Старо жилище','Цел: Цялостен ремонт\n','flyer-mladost','Семейно жилище','Обхват: Стандартен'])assert.ok(n.includes(s))})
test('maximum notes stay within existing 1000 character limit',()=>{const n=makeNotes({type:'new',goal:'design-build',area:'999.99',description:'ж'.repeat(800)},readContext('?scenario=family&src=flyer-malinova-dolina&level=2'));assert.ok(n.length<=1000,n.length)})
test('no campaign claims when no explicit source',()=>{assert.ok(!makeNotes({},readContext('')).includes('Кампания:'));assert.ok(!makeNotes({},readContext('?src=unknown')).includes('Кампания:'))})

test('core renovation intents reach distinct service and consultation paths',()=>{
 const site=read('edition/site.tsx'),scope=read('edition/scope.tsx'),article=read('src/content/blog-2026/remont-ceni.md')
 for(const token of ['Какво остава и какво се подменя','От шпакловка и замазка до готово жилище','konsultacia?type=old&goal=turnkey#forma','konsultacia?type=new&goal=turnkey#forma'])assert.ok(site.includes(token),token)
 assert.ok(scope.includes('const consultation=id==="apartment-renovation"'))
 assert.ok(article.includes('](/services/apartment-renovation)'))
 assert.ok(article.includes('](/konsultacia?type=old&goal=turnkey#forma)'))
 assert.ok(site.includes('["microcement","terrazzo","stone-carpet"].includes(id)'))
 for(const href of ['/services/apartment-renovation','/services/finishing-works'])assert.ok(site.includes(href),href)
})
// Owner's decisions about public wording.
test('the public site never says "до ключ"',()=>{
 const files=['index.html',...['edition','public','src/content','src/data'].flatMap(d=>fs.readdirSync(new URL('../'+d,import.meta.url),{recursive:true}).map(f=>d+'/'+f))]
 for(const f of files.filter(f=>/\.(tsx?|js|md|html|txt|xml)$/.test(f)))assert.doesNotMatch(read(f),/до ключ/i,f)
})
test('no rate per square metre and no price in the calculator or home sections',()=>{
 for(const f of ['edition/home.tsx','edition/calculator-page.tsx','edition/calculator.js','edition/calculator-options.js'])assert.doesNotMatch(read(f),/€\/м²|на квадратен метър|\d[\d\s]*(€|EUR|лв)/,f)
})
