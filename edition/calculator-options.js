// The four client steps. One list feeds the page, the server check and the
// consultation form, so a label can never mean different things in two places.
export const conditions={
 shell:['Ново, на шпакловка и замазка','Стените и подът са груби, няма бани, врати и настилки.'],
 partial:['Ново, частично завършено','Част от работите вече са направени.'],
 old:['Старо жилище','В него се е живяло и искате основен ремонт.'],
 unusual:['Мансарда, къща или нестандартен имот','Скосени тавани, няколко нива или необичайна форма.']
};
export const systems={
 keep:['Подменени са','Запазваме ги, ако проверката не покаже проблем.'],
 replace:['Искам нови','Включваме подмяна на ток и вода.'],
 unknown:['Не знам','Показваме диапазон и с подмяна, и без нея.']
};
export const standards={
 basic:['Базов','Добро качество и чист завършен вид.'],
 medium:['Среден','Повишена прецизност при стените, ъглите и преходите.'],
 signature:['Signature','Максимална прецизност и индивидуални детайли.']
};
export const extras={
 kitchen:'Кухня с монтаж',
 wardrobes:'Вградени гардероби',
 heating:'Подово отопление',
 climate:'Климатизация',
 lighting:'Скрито осветление',
 design:'Интериорен проект',
 nolift:'Без асансьор',
 occupied:'Ще живеем там при ремонта'
};
const own=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k);
const whole=(v,min,max)=>/^\d{1,2}$/.test(String(v))&&Number(v)>=min&&Number(v)<=max?Number(v):0;
// Returns clean input, or the field that needs attention. Unknown keys are dropped.
export function readInput(raw){
 const x=raw&&typeof raw==='object'?raw:{},fail=(field,message)=>({ok:false,field,message});
 if(!own(conditions,x.condition))return fail('condition','Изберете състоянието на жилището.');
 const isOld=x.condition==='old';
 if(isOld&&!own(systems,x.systems))return fail('systems','Изберете отговор за тока и водата. Може и „Не знам“.');
 const area=/^\d{1,3}(\.\d{1,2})?$/.test(String(x.area))?Number(x.area):0;
 if(area<20||area>400)return fail('area','Въведете площ между 20 и 400 м².');
 const rooms=whole(x.rooms,1,9),baths=whole(x.baths,1,5);
 if(!rooms)return fail('rooms','Въведете от 1 до 9 стаи.');
 if(!baths)return fail('baths','Въведете от 1 до 5 бани и тоалетни.');
 if(area*.87-baths*6<(rooms+1)*4)return fail('area','Площта изглежда малка за толкова помещения. Проверете числата.');
 if(area/rooms>90)return fail('rooms','Стаите изглеждат малко за тази площ. Проверете числата.');
 if(!own(standards,x.standard))return fail('standard','Изберете стандарт на изпълнение.');
 const chosen=Array.isArray(x.extras)?x.extras:[];
 return {ok:true,value:{condition:x.condition,systems:isOld?x.systems:'',area,rooms,baths,standard:x.standard,extras:Object.keys(extras).filter(k=>chosen.includes(k))}};
}
export function toQuery(v){
 const p=new URLSearchParams({calc:'1',cond:v.condition,area:String(v.area),rooms:String(v.rooms),baths:String(v.baths),std:v.standard});
 if(v.systems)p.set('sys',v.systems);
 if(v.extras.length)p.set('extras',v.extras.join('.'));
 return p.toString();
}
export function fromQuery(p){
 if(p.get('calc')!=='1')return null;
 const r=readInput({condition:p.get('cond'),systems:p.get('sys'),area:p.get('area'),rooms:p.get('rooms'),baths:p.get('baths'),standard:p.get('std'),extras:(p.get('extras')||'').split('.')});
 return r.ok?r.value:null;
}
export function describe(v){
 return ['Състояние: '+conditions[v.condition][0],v.systems&&'Ток и вода: '+systems[v.systems][0],'Стаи: '+v.rooms+', бани и тоалетни: '+v.baths,'Стандарт: '+standards[v.standard][0],v.extras.length&&'Желания: '+v.extras.map(k=>extras[k]).join(', ')].filter(Boolean);
}
