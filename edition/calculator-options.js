// The four client steps. One list feeds the page, the server check and the
// consultation form, so a label can never mean different things in two places.
export const conditions={
 shell:['Ново, на шпакловка и замазка','Грубите стени и под са готови. Няма бани, врати и настилки.'],
 partial:['Ново, частично завършено','Част от работите вече са направени.'],
 old:['Старо жилище','Съществуващи настилки, облицовки или инсталации.'],
 unusual:['Мансарда, къща или нестандартен имот','Скосени тавани, няколко нива или необичайна форма.'],
 unknown:['Не съм сигурен','Показваме по-широк диапазон.']
};
// Typical sizes only pre-fill the fields; the client can change every number.
export const homeTypes=[['Едностаен',45,1],['Двустаен',65,2],['Тристаен',90,3],['Четиристаен',120,4]];
// These are client briefs, not material grades or contractual inclusions.
export const briefs={
 basic:{
  title:'Базов',focus:'Довършване на жилището',
  description:'Запазваме разпределението и изводите. Поемаме шпакловането, боядисването, облицовките и настилките в цялото жилище.',
  works:['Подготовка на основите, шпакловане и боядисване','Хидроизолация в мокрите зони и облицовки','Полагане на настилки и монтаж на первази'],
  limit:'Запазваме съществуващите инсталации. Ако се налага преместване на изводи или преустройство, уточняваме нов обхват преди работа.',
  example:'Например в банята изводите са на местата си. Уточняваме хидроизолацията, разположението на плочките и връзката с настилката в коридора.'
 },
 medium:{
  title:'Стандартен',focus:'Цялостен ремонт',
  description:'По вашия план координираме демонтажите, електроинсталацията, ВиК, сухото строителство и довършителните работи.',
  works:['Демонтажи и сухо строителство според проекта','Електроинсталации и ВиК според разпределението','Плочки и настилки, шпакловане и боядисване','Довършителни монтажи и проверка по помещения'],
  limit:'След оглед уточняваме кои трасета се запазват, кои се променят и какви демонтажи са необходими.',
  example:'Например при ново разположение на кухнята сверяваме изводите с чертежа на шкафовете, преди да затворим стените и да положим облицовката.'
 },
 signature:{
  title:'Signature',focus:'Индивидуален интериор',
  description:'Създаваме интериор около начина ви на живот. От първия план до изпълнението свързваме осветлението, материалите и мебелите по мярка.',
  works:['Индивидуална концепция и функционално разпределение','Съгласуване на осветление, инсталации и обзавеждане','Детайли за изпълнение и подбор на мостри','Реализация и контрол по одобрения проект'],
  limit:'Уточняваме какъв проект вече имате. Проектирането, изработката на мебелите, доставките и монтажите се описват и остойностяват поотделно.',
  example:'В мезонета опушеният дъб свързва стълбата, библиотеката и шкафовете на двете нива. Всеки от тези елементи е проектиран за конкретното пространство.'
 }
}
export const standards=Object.fromEntries([...Object.entries(briefs).map(([k,b])=>[k,[b.title,b.focus+'. '+b.description]]),['unknown',['Още не знам','Ще уточним какво е готово и какво искате да промените.']]])
export const levelNames=Object.values(briefs).map(b=>b.title)
export const extraGroups=[
 ['Обзавеждане',{cabinets:'Кухня и гардероби по поръчка',loose:'Диван, маси, столове и легла',appliances:'Електроуреди'}],
 ['Допълнителни работи',{heating:'Подово отопление',climate:'Климатизация',design:'Интериорен проект'}],
 ['Условия на обекта',{nolift:'Няма асансьор',occupied:'Ще живеем там при ремонта'}]
];
export const extras=Object.assign({},...extraGroups.map(g=>g[1]));
const own=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k);
const whole=(v,min,max)=>/^\d{1,2}$/.test(String(v))&&Number(v)>=min&&Number(v)<=max?Number(v):0;
// Returns clean input, or the field that needs attention. Unknown keys are dropped.
export function readInput(raw){
 const x=raw&&typeof raw==='object'?raw:{},fail=(field,message)=>({ok:false,field,message});
 if(!own(conditions,x.condition))return fail('condition','Изберете състоянието на жилището. Може и „Не съм сигурен“.');
 const area=/^\d{1,3}(\.\d{1,2})?$/.test(String(x.area))?Number(x.area):0;
 if(area<20||area>400)return fail('area','Въведете площ между 20 и 400 м² или изберете вид жилище.');
 const rooms=whole(x.rooms,1,9),baths=whole(x.baths,1,5);
 if(!rooms)return fail('rooms','Въведете от 1 до 9 стаи.');
 if(!baths)return fail('baths','Въведете от 1 до 5 бани и тоалетни.');
 if(area*.87-baths*6<(rooms+1)*4)return fail('area','Площта изглежда малка за толкова помещения. Проверете числата.');
 if(area/rooms>90)return fail('rooms','Стаите изглеждат малко за тази площ. Проверете числата.');
 if(!own(standards,x.standard))return fail('standard','Изберете стандарт на изпълнение. Може и „Още не знам“.');
 const chosen=Array.isArray(x.extras)?x.extras:[];
 return {ok:true,value:{condition:x.condition,area,rooms,baths,standard:x.standard,extras:Object.keys(extras).filter(k=>chosen.includes(k))}};
}
export function toQuery(v){
 const p=new URLSearchParams({calc:'1',cond:v.condition,area:String(v.area),rooms:String(v.rooms),baths:String(v.baths),std:v.standard});
 if(v.extras.length)p.set('extras',v.extras.join('.'));
 return p.toString();
}
export function fromQuery(p){
 if(p.get('calc')!=='1')return null;
 const r=readInput({condition:p.get('cond'),area:p.get('area'),rooms:p.get('rooms'),baths:p.get('baths'),standard:p.get('std'),extras:(p.get('extras')||'').split('.')});
 return r.ok?r.value:null;
}
export function describe(v){
 return ['Състояние: '+conditions[v.condition][0],'Стаи: '+v.rooms+', бани и тоалетни: '+v.baths,'Обхват: '+standards[v.standard][0]+(briefs[v.standard]?' · '+briefs[v.standard].focus:''),v.extras.length&&'За отделно обсъждане: '+v.extras.map(k=>extras[k]).join(', ')].filter(Boolean);
}
