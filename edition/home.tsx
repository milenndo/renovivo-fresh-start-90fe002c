import {arrow,link,more,num,photo} from "./ui"
import {steps} from "./content"
import {briefs} from "./calculator-options.js"

/** The invitation that follows an explanation: what we just showed, asked about the visitor's own home. */
export function Ask({text,url="konsultacia#forma",label}:{text:string,url?:string,label:string}){
 return <div className="hm-ask"><p>{text}</p>{more(url,label,"hm-go")}</div>
}
export function Hero(){
 return <section className="hm-hero"><div><h1>Цялостни ремонти и{"\u00a0"}<em>довършителни работи</em> в София</h1>
  <p>Прецизно планиране и проектиране, след това изпълнение и предаване.</p><a className="hm-down" href="#proekt">Вижте примерен проект{arrow}</a></div>
  <figure><img src="/homes/t-model.webp" srcSet="/homes/t-model-s.webp 900w, /homes/t-model.webp 1760w" sizes="(max-width:900px) 104vw, 62vw" width="1760" height="1090" alt="Триизмерен изглед на цяло жилище без таван: дневна с кухня, две спални, антре и баня" {...{fetchpriority:"high"}}/><figcaption>Интериорна концепция · 75 м²</figcaption></figure>
 </section>
}

const rooms = [
 ["living","Дневна","dnevna","Къде ще минава скритото осветление?","Съгласуваме нишата за осветлението с релсата за завесите и горния ръб на мебелите.","Сверяваме захранването, димирането и достъпа до драйвера преди затваряне на тавана.","Проверяваме финиша при включено странично осветление."],
 ["dining","Трапезария","trapezaria","Къде ще е центърът на масата?","Нанасяме положението на масата и необходимото място за столовете.","Сверяваме извода и закрепването на пендела с одобреното положение на масата.","Проверяваме височината на осветителя и дали заслепява седящите."],
 ["kitchen","Кухня","kuhnya","Ще се отвори ли крайният шкаф?","Сверяваме дълбочината на кухнята с обръщането на прозореца, хода на крилото и готовия таван.","Сравняваме изводите за уредите, мивката и аспиратора с монтажната схема на кухнята.","Проверяваме отварянето на фронтовете, връзката с тавана и достъпа до спирателните кранове."],
 ["hall","Антре","antre","Къде остава ключът до гардероба?","Измерваме нишата и проверяваме посоката на отваряне на входната врата.","Нанасяме ключа и захранването за осветлението на гардероба спрямо готовата му страница.","Отваряме вратите и проверяваме достъпа до управлението."],
 ["master","Спалня","spalnya","Как се гаси светлината от леглото?","Уточняваме ширината на таблата, нощните шкафчета и височината на матрака.","Сверяваме конзолите и изводите за лампите спрямо оста на леглото.","Пробваме управлението от двете страни на леглото и от входа."],
 ["kids","Детска","detska","Къде ще е бюрото?","Проверяваме отварянето на прозореца над плота и мястото за стол.","Разполагаме контактите спрямо чекмеджетата и проверяваме захранването за работната лампа.","Проверяваме достъпа до контактите и свободния ход на чекмеджетата."],
 ["bath","Баня","banya","Как ще се обслужват скритите връзки?","Съгласуваме сифона, готовите нива, наклоните и разкроя на плочите.","Проверяваме ВиК изводите, ревизионния достъп и резултатите от изпитванията преди закриване.","Проверяваме оттичането и достъпа до спирателните кранове."],
 ["terrace","Тераса","terasa","Как ще се оттича водата при прага?","Заснемаме прага, наклона и отводняването преди избор на настилка.","Съгласуваме отводнителя, връзката към хидроизолацията и изводите за външно осветление.","Проверяваме оттичането и отварянето на вратата над готовата настилка."]
]
const works=[
 ["Заснемане и проект","Сверяваме размерите, нивата и местата на мебелите. Уточняваме демонтажите и какво остава за проверка след тях."],
 ["Инсталации","Съгласуваме електроинсталацията, ВиК и климатизацията с обзавеждането. За климатика проверяваме трасето, конденза и сервизния достъп."],
 ["Сухо строителство","Проверяваме конструкцията, усилванията, отворите и изводите преди обшиване. След монтажа обработваме фугите."],
 ["Шпакловане и боядисване","Подготвяме основите за избрания финиш. В дневната основното боядисване предхожда полагането на паркета."],
 ["Облицовки и настилки","В банята проверяваме хидроизолационните детайли преди облицовката. За лепения паркет проверяваме влажност, здравина и равнинност. След монтажа защитаваме настилката."],
 ["Обзавеждане и предаване","Сверяваме размерите преди производството на мебелите. Проверяваме осветлението, механизмите и оборудването по помещения."]
]
export function Stages(){
 return <section className="wrap rv-workflow" id="izpalnenie" aria-labelledby="stages-title">
  <span className="tag">Тристаен апартамент · 75 м² · примерен проект</span>
  <h2 id="stages-title">От проекта <em>до изпълнението.</em></h2>
  <div className="rv-pair"><div>
   <label htmlFor="rv-room">Кое помещение ви интересува?</label>
   <select id="rv-room">{rooms.map(([id,label,image,question,plan,install,check])=><option key={id} value={id} data-image={image} data-question={question} data-plan={plan} data-install={install} data-check={check}>{label}</option>)}</select>
   <h3 id="rv-question">{rooms[0][3]}</h3>
   <dl aria-live="polite"><dt>При планирането</dt><dd id="rv-plan">{rooms[0][4]}</dd><dt>Преди да закрием инсталациите</dt><dd id="rv-install">{rooms[0][5]}</dd><dt>При предаването</dt><dd id="rv-check">{rooms[0][6]}</dd></dl>
   <a className="more" id="rv-request" href="/konsultacia?goal=turnkey&amp;room=living#forma">Обсъдете вашия ремонт{arrow}</a>
  </div><figure><img id="rv-image" src="/homes/t-dnevna-s.webp" alt="Дневна от примерния проект" width="800" height="533" loading="lazy" decoding="async"/><figcaption>Интериорна концепция · изглед след завършване</figcaption></figure></div>
  <div className="rv-pair rv-progress"><div><h3>Етапи на ремонта</h3><p>Изберете етап за цялото жилище. Някои дейности в различните помещения вървят успоредно.</p>
   <div id="rv-parts">{works.map(([name,detail],i)=><details name="rv-works" key={name} open={i===1}><summary><small>0{i+1}</small>{name}</summary><p>{detail}</p></details>)}</div></div>
   <div className="rv-log"><span className="tag">Metra · демо на проекта от книгата</span>
    <div aria-live="polite"><p id="rv-count">Етап 2 от 6 · Инсталации</p><progress id="rv-meter" max={6} value={1} aria-label="Завършени етапи"/><h3 id="rv-now">Дневна</h3>
    <p id="rv-report">{rooms[0][5]}</p><p id="rv-record">В досието · снимки на изводите и размери от постоянни ориентири.</p></div>
    <button id="rv-next" className="more" type="button">Следващ етап →</button>
    <p><a href="/metra?home=03#clientDemo">Разгледайте пълното демо за 96 м² ↗</a></p>
   </div></div>
 </section>
}


const examples=[
 {url:"portfolio/tristaen-75",img:"/homes/t-dnevna-s.webp",title:"Тристаен, 75 м²",text:"Отворена кухня, гардеробна към спалнята и детска с легло в ниша.",cta:"Вижте помещенията"},
 {url:"kak-rabotim",img:"/homes/d-kuhnya-s.webp",title:"Двустаен, 55 м²",text:"Два варианта на разпределение и кой препоръчваме.",cta:"Сравнете вариантите"},
 {url:"mezonet",img:"/edna/obratno-s.webp",title:"Мезонет на две нива",text:"Дневна с височина 6 м и библиотека на горното ниво.",cta:"Разгледайте двете нива"}
]
export function Homes(){
 return <section className="wrap hm-homes" aria-labelledby="homes-title"><h2 id="homes-title">Примерни проекти <em>на жилища.</em></h2><p>Всеки проект включва разпределение, материали и 3D визуализации.</p>
  <div>{examples.map(x=><a key={x.url} href={link(x.url)}><figure><img src={x.img} width="800" height="533" loading="lazy" decoding="async" alt=""/></figure><h3>{x.title}</h3><p>{x.text}</p><span>{x.cta}{arrow}</span></a>)}</div>
  <p className="hm-honest">Интериорни концепции. <a href="/portfolio">Още жилища и нашата работа</a> · <a href="/portfolio/apartment-148">Апартамент 148 м²</a> · <a href="/portfolio/apartment-185">Апартамент 185 м²</a></p></section>
}

const services=[
 {title:"Жилище на шпакловка и замазка",result:"Започваме с оглед на изпълненото от строителя и го съпоставяме с проекта за обзавеждане.",image:"finishing-works",alt:"Подготовка на основата за финишно покритие",scope:["Корекции на електроинсталацията и ВиК изводите","Сухо строителство, хидроизолации и облицовки","Боядисване, настилки и финални монтажи"],url:"services/finishing-works",cta:"Довършване на жилището"},
 {title:"Жилище за основен ремонт",result:"Уточняваме какво се запазва, какво се демонтира и кои участъци можем да оценим едва след разкриване.",image:"apartment-renovation",alt:"Разкрита тухлена стена при основен ремонт",scope:["Демонтажи и извозване на строителните отпадъци","Проверка и подмяна на инсталациите по проект","Възстановяване на основите и довършителни работи"],url:"services/apartment-renovation",cta:"Обхват на основния ремонт"}
]
// `first`: on /services the cards open the page, so their first image is the largest thing on screen.
export function Services({first=false}){
 return <section className="wrap cf-services" id="uslugi"><h2>Цялостен ремонт <em>според състоянието на жилището.</em></h2>
  <div className="cf-cards">{services.map((s,i)=><article key={s.title}>{photo(`/images/services/${s.image}.webp`,s.alt,"cf-photo",first&&!i)}<h3>{s.title}</h3><p>{s.result}</p><ul>{s.scope.map(x=><li key={x}>{x}</li>)}</ul>{more(s.url,s.cta)}</article>)}</div>
  <p className="cf-addon">Към ремонта можете да добавите <a href="/services/interior-design">интериорен проект</a>, <a href="/3d-scanning">измерване на жилището</a>, <a href="/services/custom-furniture">мебели по мярка</a> и <a href="/services/smart-installations">автоматизация на дома</a>. Работим и по готов проект. <a href="/services/specialized-coatings">Разгледайте декоративните покрития</a>.</p>
 </section>
}

const practice=[
 ["Стени и тавани","Гипсокартон, обработка на фугите и шпакловка до боядисване.","services/drywall-construction","Как подготвяме стените"],
 ["Мансарди","Скосени тавани, изолация и облицовка около покривни прозорци.","3d-scanning","Как измерваме под скат"],
 ["Настилки и преходи","Подготовка и нивелация на пода, за да са двата материала на едно ниво.","blog/parket-i-granitogres-prehod","Как решаваме прехода"]
]
export function Work({full=false}){
 return <section className={"cf-work"+(full?" cf-full":"")} id="experience"><div><h2>Довършителни <em>работи.</em></h2>
  <p>Практическият ни опит е в довършителните работи. Качеството на боята и настилките зависи от подготовката на основата.</p>
  <dl>{practice.map(([t,d,u,c])=><div key={t}><dt>{t}</dt><dd>{d} <a href={link(u)}>{c}</a></dd></div>)}</dl>
  <p className="cf-honest">Проектни примери за отделни етапи от ремонта.</p></div>
 </section>
}

// Principles taken only from verified Interior Lab records; see docs/construction-first/EVIDENCE.csv.
const topics=[
 ["Равнинност","При Signature уточняваме кои масивни стени ще изправим, с какъв мастар ще ги проверим и какво отклонение допускаме.","blog/ravninnost-i-finish","Равна стена и гладка шпакловка"],
 ["Фуги","Ъглите и връзките със санитарията се движат, затова се уплътняват еластично. До мрамор се използва неутрален силикон."],
 ["Преходи","Преходът между паркета и плочките е под затворената врата. Височините на слоевете се смятат преди замазката.","blog/parket-i-granitogres-prehod","Преход между паркет и гранитогрес"],
 ["Паркет","Влагата в замазката се мери преди полагане. Фугата до стената остава, за да може дървото да се движи."],
 ["Осветление","Вградената шина се закрепва към конструкцията според дебелината на гипсокартона. Затова осветлението се избира, преди да затворим тавана."],
 ["Акустика","Стойността в каталога е измерена в лаборатория. У дома звукът минава и покрай стената, затова се гледа целият възел.","blog/zvukoizolacia-na-zhilishte","Звукоизолация на жилище"]
]
const sources=[
 ["IGG, Merkblatt 2: повърхности Q1–Q4","https://www.gips.de/fileadmin/user_upload/download/merkblaetter/gipsplatten_und_gipsfaserplatten/IGG-Merkblaetter_Aktuell/IGG_MB2_Oberflaechen_-_Stand_2017_-_Adressenaenderung_2025.pdf"],
 ["DIN 18202: допуски за равнинност","https://www.dinmedia.de/en/standard/din-18202/307314612"],
 ["Mapei, Mapesil LM: неутрален силикон за камък","https://mapei.com/gb/en/products-and-solutions/products/detail/mapesil-lm"],
 ["Bauwerk: влага на основата преди паркет","https://www.bauwerk-parkett.com/_Resources/Persistent/e8dd15a8c189bf8a623d073483b702e7f6ca8dfe/BW_install_parquet_2_layer_en.pdf"],
 ["Havwoods: лепен паркет и фуга до стената","https://res.cloudinary.com/havwoods-global/image/upload/v1555313072/uk_solid_and_engineered_wood_flooring_glue_down_installation.pdf"],
 ["Luminii, Stenos: монтаж на вградена шина","https://www.luminii.com/wp-content/uploads/z_special_catalog_products/products/STENOS-Recessed-Trimless-Track/install-guides/Stenos-Trimless-Recessed-Track_Installation-Instructions.pdf"],
 ["ISO 16283-1: измерване на звукоизолация на място","https://www.iso.org/standard/55997.html"]
]
/** „Преместете лампата“: why a smooth wall is not always a flat one. */
export function WallLight(){
 return <section className="cf-light" aria-labelledby="light-title"><div className="cf-light-text"><h2 id="light-title">Масивна стена <em>при коса светлина.</em></h2>
  <p>Преместете плъзгача към „покрай стената“. При много коса светлина плитките вдлъбнатини и издутини се очертават като меки сенки дори върху гладка боя.</p></div>
  <div className="cf-walls"><figure><canvas data-wall="wavy" width="480" height="340" role="img" aria-label="Масивна стена с локални неравности и меки сенки."/><figcaption>Преди</figcaption></figure><figure><canvas data-wall="flat" width="480" height="340" role="img" aria-label="Същата стена след изправяне с по-слабо изразени сенки."/><figcaption>След изправяне</figcaption></figure></div>
  <div className="cf-lamp"><label htmlFor="lamp">Лампа</label><span aria-hidden="true">срещу стената</span><input id="lamp" type="range" min="0" max="100" defaultValue="96" aria-valuetext="покрай стената"/><span aria-hidden="true">покрай стената</span></div>
  <p className="cf-light-note">И при Базов или Стандартен обхват можем да предвидим изправяне с по-строги допуски само за стената с коса светлина. Остойностяваме го отделно. При гипсокартон фугите трябва да са незабележими при договореното осветление за всички обхвати.</p></section>
}
export function Quality(){
 return <section className="wrap cf-quality"><h2>Шест детайла, <em>които уточняваме в проекта.</em></h2>
  <div className="cf-topics">{topics.map(([t,d,u,c])=><div key={t}><h3>{t}</h3><p>{d}</p>{u&&<a href={link(u)}>{c}</a>}</div>)}</div>
  <details className="cf-sources"><summary>На какво стъпват тези правила</summary><ul>{sources.map(([t,u])=><li key={u}><a href={u} rel="noopener">{t}</a></li>)}</ul></details>
 </section>
}
export function Standards(){
 return <section id="standarti" className="wrap cf-standards"><h2>Какво искате <em>да ни възложите?</em></h2>
  <p>Изберете според това какво е готово и какво предстои. За всяко помещение уточняваме кои работи поемаме и как ще ги приемете.</p>
  <div>{Object.entries(briefs).map(([k,b],i)=><div key={k}>
   <small>{b.title}</small><h3 style={{marginTop:8}}>{b.focus}</h3><p>{b.description}</p>
   <details><summary style={{fontSize:16}}>Какво обсъждаме</summary>
    <ul style={{paddingLeft:20,lineHeight:1.55}}>{b.works.map(w=><li key={w}>{w}</li>)}</ul>
    <p>{b.limit}</p><p style={{marginBottom:18}}>{b.example}</p></details>
   {k==="signature"&&<a href="/mezonet" style={{display:"block",marginTop:16,textDecoration:"underline"}}>Вижте концепцията за мезонета →</a>}
   <a style={{display:"inline-block",padding:"16px 0",fontWeight:550}} href={"/budget?level="+i}>Планирайте {k==="basic"?"довършването":k==="medium"?"ремонта":"интериора"} →</a>
  </div>)}</div>
  <p style={{marginTop:22}}>След оглед описваме в офертата работите по помещения, материалите и доставките. Мебели, уреди и инженерни проекти се включват само при изрична уговорка.</p>
 </section>
}
export function Steps(){
 return <section className="cf-steps" id="process"><h2>Планиране, проектиране, <em>изпълнение, предаване.</em></h2>
  <ol>{steps.map(([t,d],i)=><li key={t}><small>{num(i)}</small><h3>{t}</h3><p>{d}</p></li>)}</ol>{more("kak-rabotim","Какво включва всеки етап")}</section>
}
export function MetraShort(){
 return <section className="cf-metra"><div><h2>График, снимки и решения <em>в Metra.</em></h2><p>В Metra се събират графикът, снимките и решенията по жилището. Снимките на скритите трасета остават при вас и след предаването.</p>{more("metra","Разгледайте примерен ремонт")}</div>
  <div><figure><img src="/studio/home.webp" width="1647" height="1134" loading="lazy" decoding="async" alt="Начален екран на Metra с напредък, срокове и помещения"/></figure><small>Екран с примерни данни</small></div></section>
}
