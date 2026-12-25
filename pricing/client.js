// The only shape that may leave the server. Built field by field, so a new
// private field in the engine cannot appear here by accident.
import {operationById} from './operations.js'
import {extras} from '../edition/calculator-options.js'
import {pricedExtras} from './provisional.js'
const STEP=50000; // cents: the range is widened outwards to whole 500 EUR
const TAX={included:'Сумите са с включен ДДС.',excluded:'Сумите са без ДДС. Данъкът се начислява допълнително.',not_registered:'Не се начислява ДДС.'};
const WORKS='Ремонт и довършителни работи, труд и материали';
// Where a client has answered „не знам“, the range runs between two concrete homes.
export function variants(value){
 const conditions=value.condition==='unknown'?['shell','old']:[value.condition],standards=value.standard==='unknown'?['basic','medium']:[value.standard];
 const wanted=value.extras.flatMap(k=>k==='cabinets'?['cabinets','kitchen','wardrobes']:[k]);
 // Owner's decisions: every plan has new electricity and water routes; hidden lighting belongs to the standard.
 return conditions.flatMap(condition=>standards.map(standard=>({...value,condition,standard,extras:standard==='basic'?wanted:[...wanted,'lighting'],systems:condition==='old'?'replace':condition==='shell'?'new':''})));
}
export function clientView(value,results,sums=null){
 const {condition,standard,extras:chosen}=value,survey=condition==='unusual',widest=results.at(-1);
 const included=survey?[]:[...new Set(widest.quantities.base.map(l=>operationById.get(l.operation_id).group)),'Координация и контрол'];
 const ready=results.every(r=>r.status==='READY'),priced=ready?chosen.filter(k=>k!=='loose'&&k!=='appliances'):sums?chosen.filter(k=>pricedExtras.includes(k)||k==='nolift'||k==='occupied'):[];
 // Chosen, but without a price behind it: named openly, never counted as zero.
 const pending=ready||sums?chosen.filter(k=>!priced.includes(k)).map(k=>extras[k]):[];
 // The list next to a sum names only what the sum covers.
 const covered=ready||!sums?included:included.filter(g=>!(g==='Подово отопление'&&pending.includes(extras.heating)||g==='Климатизация'&&pending.includes(extras.climate)||g==='Интериорен проект'&&pending.includes(extras.design)));
 const excluded=[...['cabinets','loose','appliances','heating','climate','design'].filter(k=>!chosen.includes(k)).map(k=>extras[k]),'Прозорци и входна врата','Конструктивни промени и общи части на сградата','Скрити дефекти, които се откриват след демонтаж'];
 const assumptions=survey?['Формата на имота изисква замер на място, преди да дадем диапазон.']:[
  'Количествата са изведени от площта и броя помещения. Не са замер.',
  'Височина на помещенията около 2,60 м.',
  'Паркет в стаите, плочки в баните и врати от среден клас. Материалите се избират отделно от стандарта на изпълнение.',
  condition!=='partial'&&'Предвидени са нови трасета за ток и вода според вашето разпределение.',
  condition==='partial'&&'Не знаем кое е завършено, затова диапазонът е широк. Кратък оглед ще го стесни.',
  condition==='unknown'&&'Долната граница е за ново жилище, а горната за старо, което изисква демонтаж.',
  standard==='unknown'&&'Долната граница е за стандарт Базов, а горната за Среден.',
  standard==='signature'&&'Индивидуалните детайли се оценяват по проект.',
  chosen.includes('nolift')&&'Качването без асансьор зависи от етажа. Приели сме от четвърти до осми.'
 ].filter(Boolean);
 const view={status:'CONSULTATION',provisional:false,range:null,lines:[],tax:'Данъчният режим се посочва в офертата.',included:covered,excluded,assumptions,pending,validTo:null};
 if(survey)return view;
 if(ready){
  const tax=results[0].tax,pick=p=>tax.mode==='included'?p.gross:p.net;
  view.range={low:Math.floor(Math.min(...results.map(r=>pick(r.results.low.price)))/STEP)*STEP/100,high:Math.ceil(Math.max(...results.map(r=>pick(r.results.high.price)))/STEP)*STEP/100};
  view.tax=TAX[tax.mode];view.validTo=results.map(r=>r.valid_to).sort()[0];
 }else if(sums){
  view.lines=Object.entries(sums).map(([k,[low,high]])=>({label:k==='works'?WORKS:extras[k],low,high}));
  view.range={low:view.lines.reduce((s,l)=>s+l.low,0),high:view.lines.reduce((s,l)=>s+l.high,0)};view.provisional=true;
 }else return view;
 view.status='READY';return view;
}
