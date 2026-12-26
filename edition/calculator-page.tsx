import {showsSums} from "./ui"
import {conditions,standards,extraGroups,homeTypes} from "./calculator-options.js"

type Choice=Record<string,string[]>
const cards=(name:string,options:Choice)=>Object.entries(options).map(([value,[title,text]])=><label className={value==="unknown"?"cx-card cx-unsure":"cx-card"} key={value}><input type="radio" name={name} value={value}/><span><b>{title}</b><small>{text}</small></span></label>)
const count=(name:string,label:string,hint:string,value:number,max:number)=><div className="cx-count"><label htmlFor={"cx-"+name}>{label}<small>{hint}</small></label><div><button type="button" data-step="-1" data-for={"cx-"+name} aria-label={"По-малко: "+label}>−</button><input id={"cx-"+name} name={name} type="number" inputMode="numeric" min="1" max={max} defaultValue={value}/><button type="button" data-step="1" data-for={"cx-"+name} aria-label={"Повече: "+label}>+</button></div></div>

export function Calculator(){
 return <section className="cx" id="estimator" aria-label="Калкулатор за бюджет">
 <form id="calculator" noValidate data-finish={showsSums?"Покажете бюджета":"Покажете обхвата"}>
  <div className="cx-progress"><span id="cx-now" aria-live="polite">Стъпка 1 от 4</span><i aria-hidden="true"><b/></i></div>
  <fieldset data-panel="1"><legend tabIndex={-1}>Какво е жилището сега?</legend>
   <div className="cx-cards">{cards("condition",conditions)}</div>
  </fieldset>
  <fieldset data-panel="2" hidden><legend tabIndex={-1}>Колко е голямо?</legend>
   <div className="cx-types" role="group" aria-label="Вид жилище, ако не знаете площта"><span>Не знаете площта?</span>{homeTypes.map(([label,area,rooms])=><button type="button" key={label} data-area={area} data-rooms={rooms}>{label}<small>около {area} м²</small></button>)}</div>
   <div className="cx-area"><label htmlFor="cx-area">Площ на жилището<small>Без общите части. В нотариалния акт е застроената площ.</small></label><div><input id="cx-area" name="area" type="number" inputMode="decimal" min="20" max="400" step="any" placeholder="80"/><span>м²</span></div></div>
   {count("rooms","Стаи","Дневна и спални, без кухнята",2,9)}{count("baths","Бани и тоалетни","Общият им брой",1,5)}
  </fieldset>
  <fieldset data-panel="3" hidden><legend tabIndex={-1}>Какво искате да ни възложите?</legend>
   <div className="cx-cards">{cards("standard",standards)}</div>
   <p className="cx-note">Изборът е отправна точка за оглед. В офертата описваме конкретните работи и доставки.</p>
  </fieldset>
  <fieldset data-panel="4" hidden><legend tabIndex={-1}>Какво още да обсъдим?</legend>
   <p className="cx-note">Отбележете допълнителните желания и условия. Доставките и услугите се потвърждават в офертата.</p>
   {extraGroups.map(([title,options])=><div className="cx-group" role="group" aria-label={title} key={title}><h3>{title}</h3><div className="cx-extras">{Object.entries(options).map(([value,label])=><label key={value}><input type="checkbox" name="extras" value={value}/><span>{label}</span></label>)}</div></div>)}
  </fieldset>
  <p className="cx-error" id="cx-error" role="alert"/>
  <div className="cx-actions"><button type="button" className="more" id="cx-back" hidden>Назад</button><button type="submit" className="button" id="cx-next">Напред</button></div>
  <noscript><p>За ориентировъчен бюджет <a href="/konsultacia#forma">опишете жилището във формата</a>.</p></noscript>
 </form>
 <div id="cx-result" hidden>
  <p className="cx-draft" id="cx-draft" hidden>Непотвърдени цени · само за преглед. Сумите не са публична цена на Renovivo.</p>
  <h2 id="cx-heading" tabIndex={-1}/>
  <output id="cx-range"/><p id="cx-tax" className="cx-note"/>
  <dl id="cx-lines"/>
  <ul id="cx-summary" aria-label="Вашите отговори"/>
  <div className="rv-links"><a className="button" id="cx-consult" href="/konsultacia#forma">Обсъдете вашия ремонт</a><button type="button" className="more" id="cx-edit">Променете отговорите</button></div>
  <p className="cx-note">Отговорите ви ще бъдат попълнени във формуляра.</p>
  <div className="cx-lists"><details open><summary>Предварителен обхват</summary><ul id="cx-included"/></details><details><summary>Извън обхвата без отделна уговорка</summary><ul id="cx-excluded"/></details><details><summary>Какво уточняваме при оглед</summary><ul id="cx-assumptions"/></details></div>
 </div>
 </section>
}
