import {conditions,systems,standards,extras} from "./calculator-options.js"

type Choice=Record<string,string[]>
const cards=(name:string,options:Choice)=>Object.entries(options).map(([value,[title,text]])=><label className="cx-card" key={value}><input type="radio" name={name} value={value}/><span><b>{title}</b><small>{text}</small></span></label>)
const count=(name:string,label:string,hint:string,value:number,max:number)=><div className="cx-count"><label htmlFor={"cx-"+name}>{label}<small>{hint}</small></label><div><button type="button" data-step="-1" data-for={"cx-"+name} aria-label={"По-малко: "+label}>−</button><input id={"cx-"+name} name={name} type="number" inputMode="numeric" min="1" max={max} defaultValue={value}/><button type="button" data-step="1" data-for={"cx-"+name} aria-label={"Повече: "+label}>+</button></div></div>

export function Calculator(){
 return <section className="cx" aria-label="Ориентировъчен бюджет за ремонт">
 <form id="calculator" noValidate>
  <div className="cx-progress"><span id="cx-now" aria-live="polite">Стъпка 1 от 4</span><i aria-hidden="true"><b/></i></div>
  <fieldset data-panel="1"><legend tabIndex={-1}>Какво е жилището сега?</legend>
   <div className="cx-cards">{cards("condition",conditions)}</div>
   <div id="cx-systems" hidden role="radiogroup" aria-labelledby="cx-systems-title"><h3 id="cx-systems-title">Подменяни ли са токът и водата?</h3><div className="cx-cards cx-three">{cards("systems",systems)}</div></div>
  </fieldset>
  <fieldset data-panel="2" hidden><legend tabIndex={-1}>Колко е голямо?</legend>
   <div className="cx-area"><label htmlFor="cx-area">Площ на жилището<small>Приблизително, без общите части</small></label><div><input id="cx-area" name="area" type="number" inputMode="decimal" min="20" max="400" step="any" placeholder="80"/><span>м²</span></div></div>
   {count("rooms","Стаи","Дневна и спални, без кухня",2,9)}{count("baths","Бани и тоалетни","Общият им брой",1,5)}
  </fieldset>
  <fieldset data-panel="3" hidden><legend tabIndex={-1}>Какъв стандарт на изпълнение търсите?</legend>
   <div className="cx-cards cx-three">{cards("standard",standards)}</div>
   <p className="cx-note">Всеки стандарт спазва техническите изисквания. Материалите избирате отделно.</p>
  </fieldset>
  <fieldset data-panel="4" hidden><legend tabIndex={-1}>Искате ли още нещо?</legend>
   <p className="cx-note">По желание. Може да пропуснете.</p>
   <div className="cx-extras">{Object.entries(extras).map(([value,label])=><label key={value}><input type="checkbox" name="extras" value={value}/><span>{label}</span></label>)}</div>
  </fieldset>
  <p className="cx-error" id="cx-error" role="alert"/>
  <div className="cx-actions"><button type="button" className="more" id="cx-back" hidden>Назад</button><button type="submit" className="button" id="cx-next">Напред</button></div>
  <noscript><p>За ориентировъчен бюджет се обадете на <a href="tel:+359893712919">+359 89 371 29 19</a> или <a href="/konsultacia">опишете жилището</a>.</p></noscript>
 </form>
 <div id="cx-result" hidden>
  <p className="cx-demo" id="cx-demo" hidden>ДЕМО · измислени ставки, само за преглед на екрана. Това не е цена на Renovivo.</p>
  <h2 id="cx-heading" tabIndex={-1}>Вашият ориентир</h2>
  <output id="cx-range"/><p id="cx-tax" className="cx-note"/>
  <ul id="cx-summary"/>
  <div className="rv-links"><a className="button" id="cx-consult" href="/konsultacia#forma">Заявете консултация</a><button type="button" className="more" id="cx-edit">Променете отговорите</button></div>
  <p className="cx-note">Отговорите ви ще бъдат попълнени във формуляра.</p>
  <div className="cx-lists"><details open><summary>Какво е включено</summary><ul id="cx-included"/></details><details><summary>Какво не е включено</summary><ul id="cx-excluded"/></details><details><summary>На какво стъпва оценката</summary><ul id="cx-assumptions"/></details></div>
 </div>
 </section>
}

