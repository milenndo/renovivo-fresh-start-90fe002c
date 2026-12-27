import {Ask} from "./home"
export function Scope(){
 return <section className="prose scope">
 <h2>Какво пише в офертата?</h2>
 <p>Офертата описва всяка работа с количество и цена. За всяка стая е ясно какво правим, кой купува материалите и кога трябва да пристигнат. Например при кухнята записваме дали поемаме само изводите за уредите, или и монтажа ѝ.</p>
 <h3>Откъде започваме</h3>
 <p>При <a href="/services/apartment-renovation">основен ремонт на апартамент</a> първо проверяваме старите инсталации и какво да се изкърти. При <a href="/services/finishing-works">ново жилище</a> гледаме какво е изпълнил строителят. При <a href="/services/house-renovation">ремонт на къща</a> планираме и връзките между етажите.</p>
 <h3>Преди да сравнявате цени</h3>
 <p>Вижте <a href="/budget">какво включва вашият ремонт</a> и <a href="/blog/sravnenie-na-oferti">как да сравните две оферти</a>.</p></section>
}
/** The invitation at the end of a service page, with the right starting answers in the form. */
export function Details({id}:{id:string}){
 const consultation=id==="apartment-renovation"?"konsultacia?type=old&goal=turnkey#forma":id==="finishing-works"?"konsultacia?type=new&goal=turnkey#forma":id==="interior-design"?"konsultacia?goal=design#forma":["microcement","terrazzo","stone-carpet","flake-floor","decorative-plaster"].includes(id)?"konsultacia?goal=turnkey&finish="+id+"#forma":"konsultacia?goal=turnkey#forma"
 return <Ask text="Имате въпрос за вашето жилище?" url={consultation} label="Опишете го"/>
}
