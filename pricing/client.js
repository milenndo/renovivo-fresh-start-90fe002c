// The only shape that may leave the server. Built field by field, so a new
// private field in the engine cannot appear here by accident.
import {operationById} from './operations.js'
const STEP=50000; // cents: the range is widened outwards to whole 500 EUR
const TAX={included:'Сумите са с включен ДДС.',excluded:'Сумите са без ДДС. Данъкът се начислява допълнително.',not_registered:'Не се начислява ДДС.'};
const optional={kitchen:'Кухня',wardrobes:'Вградени гардероби',heating:'Подово отопление',climate:'Климатизация',design:'Интериорен проект'};
export function clientView(result,{demo=false}={}){
 const {condition,systems,extras,standard}=result.inputs,survey=condition==='unusual';
 const included=survey?[]:[...new Set(result.quantities.base.map(l=>operationById.get(l.operation_id).group)),'Координация и контрол'];
 const excluded=[...Object.entries(optional).filter(([k])=>!extras.includes(k)).map(([,v])=>v),'Свободни мебели и електроуреди','Прозорци и входна врата','Конструктивни промени и общи части на сградата','Скрити дефекти, които се откриват след демонтаж'];
 if(condition==='old'&&systems==='keep')excluded.unshift('Пълна подмяна на ток и вода');
 const assumptions=survey?['Формата на имота изисква замер на място, преди да дадем диапазон.']:[
  'Количествата са предварителни и са изведени от площта и броя помещения. Не са замер.',
  'Височина на помещенията около 2,60 м.',
  'Паркет в стаите, плочки в баните и врати от среден клас. Материалите се избират отделно от стандарта на изпълнение.',
  condition==='shell'&&'Съществуващите изводи за ток и вода се запазват. Предвидено е преместване само на част от тях.',
  condition==='partial'&&'Не знаем кое е завършено, затова диапазонът е по-широк.',
  condition==='old'&&systems==='keep'&&'Токът и водата се запазват, ако проверката не покаже проблем.',
  condition==='old'&&systems==='replace'&&'Предвидена е пълна подмяна на ток и вода.',
  condition==='old'&&systems==='unknown'&&'Долната граница е без подмяна на ток и вода, а горната е с пълна подмяна.',
  standard==='signature'&&'Индивидуалните детайли се уточняват по проект.'
 ].filter(Boolean);
 const view={status:'CONSULTATION',demo:false,range:null,tax:'Данъчният режим се посочва заедно със сумата.',included,excluded,assumptions,validTo:null};
 if(result.status!=='READY')return view;
 const pick=p=>result.tax.mode==='included'?p.gross:p.net;
 view.status='READY';view.demo=demo;view.tax=TAX[result.tax.mode];view.validTo=result.valid_to;
 view.range={low:Math.floor(pick(result.results.low.price)/STEP)*STEP/100,high:Math.ceil(pick(result.results.high.price)/STEP)*STEP/100,currency:'EUR'};
 return view;
}
