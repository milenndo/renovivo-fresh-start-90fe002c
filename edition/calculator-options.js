// The four client steps. One list feeds the page, the server check and the
// consultation form, so a label can never mean different things in two places.
export const conditions={
 shell:['Ново, на шпакловка и замазка','Стените и подът са груби. Няма баня, врати и настилки.'],
 partial:['Ново, частично завършено','Нещо вече е направено, но жилището не е готово.'],
 old:['Старо жилище','Има стари подове, плочки, тръби или кабели.'],
 unusual:['Мансарда, къща или нестандартен имот','Скосени тавани, няколко нива или необичайна форма.'],
 unknown:['Не съм сигурен','Ще го уточним на огледа.']
};
// Typical sizes only pre-fill the fields; the client can change every number.
export const homeTypes=[['Едностаен',45,1],['Двустаен',65,2],['Тристаен',90,3],['Четиристаен',120,4]];
// These are client briefs, not material grades or contractual inclusions.
export const briefs={
 basic:{
  title:'Базов',focus:'Довършване на жилището',
  description:'Разпределението, тръбите и кабелите остават. Правим шпакловане, боядисване, плочки и подове в цялото жилище.',
  works:['Подготовка на стените, шпакловане и боядисване','Хидроизолация и плочки в банята','Подове и первази'],
  limit:'Не местим контакти и тръби. Ако се наложи, го уговаряме отделно, преди да започнем.',
  example:'Пример: в новата ви баня изводите са на място и остава хидроизолацията, плочките и санитарията.'
 },
 medium:{
  title:'Стандартен',focus:'Цялостен ремонт',
  description:'Правим всичко от къртенето до последната боя, включително нови кабели и тръби според плана на мебелите.',
  works:['Къртене и нови стени от гипсокартон','Ток, вода и канал според разпределението','Плочки, подове, шпакловане и боядисване','Монтажи и проверка на всяка стая'],
  limit:'На огледа решаваме кои кабели и тръби остават и какво трябва да се изкърти.',
  example:'Пример: кухнята се мести на друга стена и водата, каналът и контактите се правят наново по чертежа ѝ.'
 },
 signature:{
  title:'Signature',focus:'Индивидуален интериор',
  description:'Правим интериорния проект и го изпълняваме. Осветлението, материалите и мебелите по поръчка се проектират заедно.',
  works:['Обща концепция и разпределение на жилището','Общ план на осветление, инсталации и мебели','Чертежи на детайлите и избор на мостри','Изпълнение и проверка по одобрения проект'],
  limit:'Проектът, мебелите, доставките и монтажите са отделни редове в офертата.',
  example:'Пример: в концептуалния проект на мезонета стълбата, библиотеката и шкафовете са от един и същ тъмен дъб и са чертани заедно.'
 }
}
export const standards=Object.fromEntries([...Object.entries(briefs).map(([k,b])=>[k,[b.title,b.focus+'. '+b.description]]),['unknown',['Още не знам','Ще го решим заедно на огледа.']]])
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
 return ['Състояние: '+conditions[v.condition][0],'Стаи: '+v.rooms+', бани и тоалетни: '+v.baths,'Обхват: '+standards[v.standard][0],v.extras.length&&'Отделно: '+v.extras.map(k=>extras[k]).join(', ')].filter(Boolean);
}
