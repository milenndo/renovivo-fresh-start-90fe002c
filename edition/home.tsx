import {arrow,link,more,num} from "./ui"
import {steps} from "./content"
import {briefs} from "./calculator-options.js"

/** The invitation that follows an explanation: what we just showed, asked about the visitor's own home. */
export function Ask({text,url="konsultacia#forma",label}:{text:string,url?:string,label:string}){
 return <div className="hm-ask"><p>{text}</p>{more(url,label,"hm-go")}</div>
}
export function Hero(){
 return <section className="hm-hero"><div><h1>Цялостни ремонти и{"\u00a0"}<em>довършителни работи</em> в София</h1>
  <p>Прецизно планиране и проектиране, след това изпълнение и предаване.</p><a className="hm-down" href="#proekt">Вижте примерен проект{arrow}</a></div>
  <figure><img src="/homes/t-model.webp" srcSet="/homes/t-model-s.webp 900w, /homes/t-model.webp 1760w" sizes="(max-width:900px) 104vw, 62vw" width="1760" height="1090" alt="Триизмерен изглед на цяло жилище без таван: дневна с кухня, две спални, антре и баня" {...{fetchpriority:"high"}}/><figcaption>Концептуален проект · 75 м²</figcaption></figure>
 </section>
}

const rooms = [
 ["living","Дневна","dnevna","Къде ще е скритото осветление?","Решаваме ширината на нишата в тавана, мястото за завесите и височината на библиотеката.","Проверяваме захранването на лентата и дали може да се стигне до него след ремонта.","Гледаме стените и тавана вечер, при включена странична светлина."],
 ["dining","Трапезария","trapezaria","Къде е средата на масата?","Чертаем масата със столовете и оставяме място да се мине зад тях.","Оставяме кабела за лампата точно над средата на масата.","Проверяваме височината на лампата и дали не свети в очите."],
 ["kitchen","Кухня","kuhnya","Ще се отвори ли крайният шкаф?","Проверяваме шкафовете спрямо прозореца, вратата и височината на тавана.","Сравняваме водата, канала и контактите с чертежа на кухнята.","Отваряме всички шкафове и проверяваме достъпа до крановете."],
 ["hall","Антре","antre","Къде е ключът за лампата?","Измерваме нишата за гардероба и посоката на входната врата.","Слагаме ключа така, че отвореният шкаф да не го закрива.","Отваряме вратите и проверяваме дали ключът се стига."],
 ["master","Спалня","spalnya","Как се гаси лампата от леглото?","Решаваме ширината на леглото, нощните шкафчета и височината на матрака.","Слагаме ключ и контакт от двете страни на леглото.","Пробваме ключовете от леглото и от вратата."],
 ["kids","Детска","detska","Къде ще е бюрото?","Проверяваме дали прозорецът се отваря над бюрото и има ли място за стол.","Слагаме контактите така, че чекмеджетата да не ги закриват.","Пробваме контактите, лампата и чекмеджетата."],
 ["bath","Баня","banya","Как се стига до скритите тръби?","Решаваме сифона, наклона и къде ще се режат плочките.","Правим проба за течове и снимаме тръбите и хидроизолацията.","Пускаме водата и проверяваме оттичането и крановете."],
 ["terrace","Тераса","terasa","Къде ще се оттича водата?","Измерваме прага и наклона, преди да се избере настилка.","Проверяваме сифона, хидроизолацията и кабела за външна лампа.","Изливаме вода и гледаме дали стига до сифона. Проверяваме и вратата."]
]
const works=[
 ["Измерване и проект","Измерваме, чертаем мебелите и решаваме какво се кърти."],
 ["Ток, вода и климатик","Полагаме кабелите и тръбите по плана на мебелите, проверяваме ги и ги снимаме."],
 ["Гипсокартон","Правим стените и таваните. Слагаме усилвания там, където ще се окачват шкафове."],
 ["Шпакловка и боя","Заглаждаме стените и нанасяме първата ръка боя преди паркета."],
 ["Плочки и подове","В банята правим хидроизолация и лепим плочките. Паркетът чака замазката да изсъхне."],
 ["Мебели и предаване","Измерваме за мебелите, монтираме ги и обхождаме стаите заедно с вас."]
]
export function Stages(){
 return <section className="wrap rv-workflow" id="izpalnenie" aria-labelledby="stages-title">
  <h2 id="stages-title">Какво решаваме <em>във всяка стая.</em></h2>
  <div className="rv-pair"><div>
   <label htmlFor="rv-room">Изберете стая</label>
   <select id="rv-room">{rooms.map(([id,label,image,question,plan,install,check])=><option key={id} value={id} data-image={image} data-question={question} data-plan={plan} data-install={install} data-check={check}>{label}</option>)}</select>
   <h3 id="rv-question">{rooms[0][3]}</h3>
   <dl aria-live="polite"><dt>На чертежа</dt><dd id="rv-plan">{rooms[0][4]}</dd><dt>Преди да затворим стените</dt><dd id="rv-install">{rooms[0][5]}</dd><dt>При предаването</dt><dd id="rv-check">{rooms[0][6]}</dd></dl>
   <a className="more" id="rv-request" href="/konsultacia?goal=turnkey&amp;room=living#forma">Опишете вашата стая{arrow}</a>
  </div><figure><img id="rv-image" src="/homes/t-dnevna-s.webp" alt="Дневна с библиотека и диван" width="800" height="533" loading="lazy" decoding="async"/><figcaption>Концептуален проект · 75 м²</figcaption></figure></div>
  <div className="rv-pair rv-progress"><div><h3>Етапи на ремонта</h3><p>Изберете етап. Отдясно виждате какъв запис остава за него в приложението Metra.</p>
   <div id="rv-parts">{works.map(([name,detail],i)=><details name="rv-works" key={name} open={i===1}><summary><small>0{i+1}</small>{name}</summary><p>{detail}</p></details>)}</div></div>
   <div className="rv-log"><span className="tag">Metra · пример</span>
    <div aria-live="polite"><p id="rv-count">Етап 2 от 6 · Инсталации</p><progress id="rv-meter" max={6} value={1} aria-label="Завършени етапи"/><h3 id="rv-now">Дневна</h3>
    <p id="rv-report">{rooms[0][5]}</p><p id="rv-record">Записва се: снимки на кабелите и тръбите с размери.</p></div>
    <button id="rv-next" className="more" type="button">Следващ етап →</button>
    <p><a href="/metra?home=03#clientDemo">Отворете целия пример ↗</a></p>
   </div></div>
 </section>
}


const examples=[
 {url:"portfolio/tristaen-75",img:"/homes/t-dnevna-s.webp",title:"Тристаен, 75 м²",text:"Отворена кухня, гардеробна зад леглото и детска с легло в ниша.",cta:"Вижте помещенията"},
 {url:"kak-rabotim",img:"/homes/d-kuhnya-s.webp",title:"Двустаен, 55 м²",text:"Два варианта на разпределение и кой препоръчваме.",cta:"Сравнете вариантите"},
 {url:"mezonet",img:"/edna/obratno-s.webp",title:"Мезонет на две нива",text:"Дневна, висока шест метра, и библиотека горе.",cta:"Разгледайте двете нива"}
]
export function Homes(){
 return <section className="wrap hm-homes" aria-labelledby="homes-title"><h2 id="homes-title">Концептуални <em>проекти.</em></h2><p>Всеки съдържа разпределение, материали и всички стаи в 3D. Проектите показват идеи и не са изпълнени обекти.</p>
  <div>{examples.map(x=><a key={x.url} href={link(x.url)}><figure><img src={x.img} width="800" height="533" loading="lazy" decoding="async" alt=""/></figure><h3>{x.title}</h3><p>{x.text}</p><span>{x.cta}{arrow}</span></a>)}</div>
  <p className="hm-honest"><a href="/portfolio#koncepcii">Всички 16 концептуални проекта</a> · <a href="/model">Осем жилища в 3D</a></p></section>
}

const services=[
 {title:"Ново жилище",result:"На шпакловка и замазка. Сравняваме готовото от строителя с плана на мебелите и довършваме всичко.",scope:["Преместване на контакти и изводи за вода","Баня, стени, тавани и подове","Врати, боя, лампи и санитария"],url:"services/finishing-works",cta:"Довършване на ново жилище"},
 {title:"Старо жилище",result:"Проверяваме какво може да остане. Сменяме старите тръби и кабели и подновяваме всяка стая.",scope:["Къртене и извозване","Нови инсталации и нова баня","Стени, подове, врати и боя"],url:"services/apartment-renovation",cta:"Основен ремонт на апартамент"}
]
export function Services(){
 return <section className="wrap cf-services" id="uslugi"><h2>Два вида <em>цялостен ремонт.</em></h2>
  <div className="cf-cards">{services.map(s=><article key={s.title}><h3>{s.title}</h3><p>{s.result}</p><ul>{s.scope.map(x=><li key={x}>{x}</li>)}</ul>{more(s.url,s.cta)}</article>)}</div>
  <p className="cf-addon">Към ремонта можете да добавите <a href="/services/interior-design">интериорен проект</a>, <a href="/services/custom-furniture">мебели по поръчка</a>, <a href="/services/smart-installations">управление на осветлението</a> или <a href="/services/specialized-coatings">микроцимент и други покрития</a>. Вижте <a href="/services">всички услуги</a>.</p>
 </section>
}

const practice=[
 ["Стени и тавани","Гипсокартон, фуги и шпакловка, готови за боя.","services/drywall-construction","Как се прави гипсокартон"],
 ["Мансарди","Скосени тавани, изолация и обшивка около покривни прозорци.","services/house-renovation","Ремонт на къща и мансарда"],
 ["Подове и преходи","Изравняване, за да са паркетът и плочките на едно ниво.","blog/parket-i-granitogres-prehod","Преход без праг"]
]
export function Work({full=false}){
 return <section className={"cf-work"+(full?" cf-full":"")} id="experience"><div><h2>Довършителни <em>работи.</em></h2>
  <p>Практическият ни опит е в довършителните работи. Снимки от обекти ще качим тук, когато собствениците им се съгласят.</p>
  <dl>{practice.map(([t,d,u,c])=><div key={t}><dt>{t}</dt><dd>{d} <a href={link(u)}>{c}</a></dd></div>)}</dl></div>
 </section>
}

// Principles taken only from verified Interior Lab records; see docs/construction-first/EVIDENCE.csv.
const topics=[
 ["Равни стени","Записваме коя стена трябва да е права, с колко дълъг мастар се проверява и какво отклонение приемате.","blog/ravninnost-i-finish","Равна и гладка стена"],
 ["Силикон в ъглите","Ъгълът между две стени се движи. Затова там има силикон, а не твърда фуга. До мрамор се ползва неутрален силикон, защото обикновеният оставя петна."],
 ["Преход между подове","Паркетът и плочките се срещат под затворената врата. Височината им се смята преди замазката.","blog/parket-i-granitogres-prehod","Преход без праг"],
 ["Суха замазка","Влагата се измерва преди паркета. До стените остава фуга, защото дървото се разширява."],
 ["Осветление в тавана","Лампите се избират преди гипсокартона. От тях зависят дълбочината на тавана и мястото на захранването."],
 ["Шум между стаите","Числото в каталога е от лаборатория. У дома звукът минава и през вратата, пода и тавана.","blog/zvukoizolacia-na-zhilishte","От какво зависи тишината"]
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
 return <section className="cf-light" aria-labelledby="light-title"><div className="cf-light-text"><h2 id="light-title">Една стена <em>при различна светлина.</em></h2>
  <p>Преместете лампата. Когато свети покрай стената, се виждат и най-малките вълни, дори боята да е гладка.</p></div>
  <div className="cf-walls"><figure><canvas data-wall="wavy" width="480" height="340" role="img" aria-label="Стена с вълни, които се виждат като меки сенки"/><figcaption>Преди</figcaption></figure><figure><canvas data-wall="flat" width="480" height="340" role="img" aria-label="Същата стена след изправяне, почти без сенки"/><figcaption>След изправяне</figcaption></figure></div>
  <div className="cf-lamp"><label htmlFor="lamp">Лампа</label><span aria-hidden="true">срещу стената</span><input id="lamp" type="range" min="0" max="100" defaultValue="96" aria-valuetext="покрай стената"/><span aria-hidden="true">покрай стената</span></div>
  <p className="cf-light-note">Ако имате такава лампа или прозорец в края на стената, кажете го преди шпакловката. Можем да изправим само тази стена. Работата се смята отделно.</p></section>
}
export function Quality(){
 return <section className="wrap cf-quality"><h2>Шест неща, <em>които проверяваме.</em></h2>
  <div className="cf-topics">{topics.map(([t,d,u,c])=><div key={t}><h3>{t}</h3><p>{d}</p>{u&&<a href={link(u)}>{c}</a>}</div>)}</div>
  <details className="cf-sources"><summary>Източници</summary><ul>{sources.map(([t,u])=><li key={u}><a href={u} rel="noopener">{t}</a></li>)}</ul></details>
 </section>
}
export function Standards(){
 return <section id="standarti" className="wrap cf-standards"><h2>Три обхвата <em>на ремонта.</em></h2>
  <p>Те описват колко работа поемаме, а не колко скъпи са материалите. Материалите ги избирате отделно.</p>
  <div>{Object.entries(briefs).map(([k,b],i)=><div key={k}>
   <small>{b.title}</small><h3 style={{marginTop:8}}>{b.focus}</h3><p>{b.description}</p>
   <details><summary style={{fontSize:16}}>Какво включва</summary>
    <ul style={{paddingLeft:20,lineHeight:1.55}}>{b.works.map(w=><li key={w}>{w}</li>)}</ul>
    <p>{b.limit}</p><p style={{marginBottom:18}}>{b.example}</p></details>
   {k==="signature"&&<a href="/mezonet" style={{display:"block",marginTop:16,textDecoration:"underline"}}>Вижте проекта на мезонета →</a>}
   <a style={{display:"inline-block",padding:"16px 0",fontWeight:550}} href={"/budget?level="+i}>Вижте работите в него →</a>
  </div>)}</div>
  <p style={{marginTop:22}}>Мебели, уреди и инженерни проекти влизат само ако ги уговорим изрично.</p>
 </section>
}
export function Steps(){
 return <section className="cf-steps" id="process"><h2>Планиране, проектиране, <em>изпълнение, предаване.</em></h2>
  <ol>{steps.map(([t,d],i)=><li key={t}><small>{num(i)}</small><h3>{t}</h3><p>{d}</p></li>)}</ol>{more("kak-rabotim","Всеки етап подробно")}</section>
}
export function MetraShort(){
 return <section className="cf-metra"><div><h2>Ремонтът <em>в телефона ви.</em></h2><p>В приложението Metra виждате графика, снимките и промените. Снимките на тръбите и кабелите остават при вас и след ремонта.</p>{more("metra","Разгледайте примерен ремонт")}</div>
  <div><figure><img src="/studio/home.webp" width="1647" height="1134" loading="lazy" decoding="async" alt="Начален екран на Metra с напредък, срокове и помещения"/></figure><small>Екран с примерни данни</small></div></section>
}
