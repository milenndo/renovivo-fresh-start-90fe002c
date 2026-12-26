import {briefs,extras} from '../edition/calculator-options.js'

// A brief is not a priced bill of quantities. Never derive an amount for a
// different scope by multiplying the cost of a complete renovation.
export function scopeView({standard,condition,extras:chosen}){
 const brief=briefs[standard]
 const excluded=['Производство и доставка на мебели','Електроуреди','Инженерни проекти и конструктивни промени','Отстраняване на скрити дефекти']
 if(standard==='basic')excluded.unshift('Демонтажи и преустройства','Нови трасета и подмяна на електроинсталации и ВиК','Интериорен проект')
 if(standard==='medium')excluded.unshift('Индивидуален интериорен проект')
 const assumptions=[brief?.limit||'Първо установяваме какво е изпълнено и кои работи са необходими.']
 if(condition==='unusual')assumptions.push('Нужни са заснемане и проверка на място.')
 if(standard==='basic'&&condition==='old')assumptions.push('Проверяваме дали основите и съществуващите изводи позволяват само довършване.')
 const requests=chosen.filter(k=>!['nolift','occupied'].includes(k))
 if(requests.length)assumptions.push('За отделно обсъждане и остойностяване — '+requests.map(k=>extras[k]).join(', ')+'.')
 return {status:'CONSULTATION',provisional:false,range:null,lines:[],tax:'',validTo:null,pending:[],
  included:brief?.works||['Уточняване на състоянието, приоритетите и обхвата'],excluded,assumptions}
}
