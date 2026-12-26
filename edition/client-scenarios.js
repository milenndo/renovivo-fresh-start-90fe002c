import {fromQuery,describe,levelNames} from './calculator-options.js';
// Illustrative planning briefs, not completed projects or market-share estimates.
export const scenarios=[
 {id:'first-home',label:'Първо собствено жилище',type:'new',goal:'turnkey',area:65,range:'55–70 м²',title:'Двустаен в нова сграда',detail:'От шпакловка и замазка: кухня с вградени уреди, антре с гардероб, пералня и удобен проход към балкона.',priorities:['Съгласуване на кухнята с изводите','Нива на настилките и вратите','Място за съхранение'],service:'/services/finishing-works',palette:['#e8e1d4','#bd9c75','#f9f7ef','#7e8271']},
 {id:'family',label:'Дом за семейство',type:'new',goal:'design-build',area:90,range:'80–105 м²',title:'Тристаен с детска стая',detail:'Обща дневна, две спални, място за учене, достатъчно шкафове и практични повърхности. Планиране на банята и осветлението преди поръчка на мебели.',priorities:['Съхранение без тесни проходи','Звукоизолация','Детска стая за игра и учене'],service:'/services/finishing-works',palette:['#ddd0bd','#b59873','#c9c8b7','#5c6255']},
 {id:'existing-home',label:'Основен ремонт',type:'old',goal:'turnkey',area:80,range:'65–95 м²',title:'Основен ремонт на стар апартамент',detail:'Оглед на съществуващите инсталации и основи, проверка какво може да се запази. Подмяна само в договорения обхват, с резерв за скрити дефекти.',priorities:['Състояние на ел. и ВиК','Равнинност и нива','Проверка преди преустройство'],service:'/services/apartment-renovation',palette:['#e9e2d9','#92785d','#d5d0c6','#53595a']},
 {id:'investment',label:'Инвестиционно жилище',type:'new',goal:'investment',area:58,range:'45–70 м²',title:'Компактен имот за отдаване',detail:'Устойчиви, лесни за обслужване материали, функционална кухня и бюджет според целевия наемател. Без обещание за доходност.',priorities:['Обхват и общ бюджет','Лесна поддръжка','Срок и готовност за ползване'],service:'/investitori',palette:['#f0e9dd','#b59975','#a4a99a','#676661']}
];
export const types={new:'Ново строителство — шпакловка и замазка',finished:'Ново строителство — завършено',old:'Старо жилище',other:'Друг имот'};
export const goals={finish:'Довършване на жилището',turnkey:'Цялостен ремонт','design-build':'Интериорен проект и изпълнение',execution:'Изпълнение по готов проект',investment:'Подготовка за наем или продажба',design:'Интериорен проект',control:'Инвеститорски контрол'};
const own=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k);
export function cleanArea(raw){const n=Number(raw);return typeof raw==='string'&&/^\d{1,4}(?:\.\d{1,2})?$/.test(raw)&&n>=1&&n<=1000?String(n):''}
export function readContext(search){
 const p=new URLSearchParams(search),s=scenarios.find(x=>x.id===p.get('scenario')),type=p.get('type'),goal=p.get('goal'),level=p.get('level');
 const calc=fromQuery(p);
 const channel=p.get('src'),source=typeof channel==='string'&&/^(flyer-(mladost|malinova-dolina)|google|instagram|facebook|broker)$/.test(channel)?channel:'';
 const context={scenario:s?.id||'',type:own(types,type)?type:s?.type||'',goal:own(goals,goal)?goal:s?.goal||'',area:cleanArea(p.get('area'))||String(s?.area||''),level:['0','1','2'].includes(level)?level:'',source};
 // Calculator answers win over scenario defaults: the client has just given them.
 if(calc)Object.assign(context,{type:{shell:'new',partial:'new',old:'old',unusual:'other',unknown:''}[calc.condition],goal:({basic:'finish',medium:'turnkey',signature:'design-build',unknown:''})[calc.standard],area:String(calc.area),calc});
 return context;
}
export function makeNotes(fields,context={}){
 const lines=['Източник: /konsultacia'];
 const s=scenarios.find(x=>x.id===context.scenario);
 // The calculator already holds scenario, level and the exact property type.
 const calc=context.calc;
 if(s&&!calc)lines.push('Вход: '+s.label);
 if(context.source&&/^(flyer-(mladost|malinova-dolina)|google|instagram|facebook|broker)$/.test(context.source))lines.push('Кампания: '+context.source);
 if(own(types,fields.type)&&!(calc&&fields.type===context.type))lines.push('Имот: '+types[fields.type]);
 const area=cleanArea(fields.area);if(area)lines.push('Площ: '+area+' м²');
 if(own(goals,fields.goal)&&!(calc&&fields.goal===context.goal))lines.push('Цел: '+goals[fields.goal]);
 if(!calc&&['0','1','2'].includes(context.level))lines.push('Обхват: '+levelNames[Number(context.level)]);
 if(calc)lines.push(...describe(calc));
 lines.push('Описание: '+(String(fields.description||'').trim().slice(0,600)||'Моля, свържете се с мен.'),'Съгласие за обработка на данните за отговор: Да.');
 return lines.join('\n');
}
