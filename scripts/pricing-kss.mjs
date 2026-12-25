// Internal preliminary bill of quantities (CSV for Excel).
// node scripts/pricing-kss.mjs --condition old --systems replace --area 80 --rooms 3 --baths 1 --standard medium --extras kitchen --out file.csv
// Costs appear only when the private catalogue is in RENOVIVO_PRICING_CATALOG.
// Keep the output outside the repository: *.kss.csv is git-ignored.
import fs from 'node:fs'
import {readInput} from '../edition/calculator-options.js'
import {estimate} from '../pricing/engine.js'
import {loadCatalog} from '../pricing/catalog.js'
const args=Object.fromEntries(process.argv.slice(2).join(' ').split('--').filter(Boolean).map(x=>x.trim().split(/\s+(.*)/s).slice(0,2)));
const input=readInput({...args,extras:(args.extras||'').split(',')});
if(!input.ok){console.error(input.message);process.exit(1)}
const r=estimate(input.value,loadCatalog()),q=(s,id)=>r.quantities[s].find(l=>l.operation_id===id)?.quantity??0;
const ids=[...new Set(['low','base','high'].flatMap(s=>r.quantities[s].map(l=>l.operation_id)))].sort((a,b)=>find(a).wbs.localeCompare(find(b).wbs)||a.localeCompare(b));
function find(id){return ['low','base','high'].map(s=>r.quantities[s].find(l=>l.operation_id===id)).find(Boolean)}
const cell=v=>'"'+String(v??'').replaceAll('"','""')+'"',number=n=>typeof n==='number'?String(n).replace('.',','):'';
const rows=[['ПРЕДВАРИТЕЛНА КСС — количествата са от модел, не от замер'],['Модел',r.coefficients_version,'Каталог',r.catalog_version||'няма','Дата',r.date],['Раздел','Код','Дейност','Мярка','Мин.','Основно','Макс.','Правило','Замерено','Човекочасове','Труд EUR']];
for(const id of ids){const l=find(id),d=r.results?.base.detail.find(x=>x.operation_id===id);rows.push([l.wbs,id,l.name,l.unit,number(q('low',id)),number(q('base',id)),number(q('high',id)),l.rule,'',number(d?.labour_hours),number(d&&d.labour_cents/100)])}
if(r.status==='READY')for(const s of ['low','base','high']){const x=r.results[s];rows.push([],['Сценарий',s,'Себестойност',number(x.total/100),'Нетна продажна',number(x.price.net/100),'Марж',number(x.price.margin)])}
else rows.push([],['Без стойности: липсват одобрени ставки ('+r.problems.length+')']);
const csv='\ufeff'+rows.map(x=>x.map(cell).join(';')).join('\r\n')+'\r\n';
if(args.out){fs.writeFileSync(args.out,csv);console.log(args.out+': '+ids.length+' операции, '+r.status)}else process.stdout.write(csv);
