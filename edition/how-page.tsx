// „Как работим“ and the example three-room home. Example projects only: no client, building or address.
import {Ask} from "./home"
import {rooms} from "./book"
import {shell55,before55,line55,apart55,sockets55,switches55,lamps55} from "./plan-55"
const raw=(html:string)=>({dangerouslySetInnerHTML:{__html:html}})
const views=[
 ["before","Преди","Пет врати и коридор от 6 м² без естествено осветление. Баня 4,3 м² до склад от 2,3 м².",before55],
 ["line","Вариант 1","Препоръчан. Кухня, трапезария и дневна в едно помещение от 29,5 м². Вратите са три, банята е 5,5 м².",line55],
 ["apart","Вариант 2","Кухня 8,4 м² със стъклена преграда. Подходящ при ежедневно готвене. Дневната с трапезария е 20,8 м².",apart55],
 ["power","Ел. инсталация","Контактите, ключовете и осветлението са разположени според мебелите и ежедневното ползване.",line55]
]
const List=({items}:{items:string[][]})=><dl className="hw-list">{items.map(([t,d])=><div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
export function How(){
 return <>
 <section className="hw-part" id="planirane"><div><small>1</small><h2>Планиране</h2><p>Уточняваме изискванията ви и правим заснемане на жилището.</p></div>
  <List items={[["Задание","Брой обитатели, навици, работа от вкъщи, нужда от съхранение и пране."],["Заснемане","Размери на стени, прозорци, врати и височини, измерени на място."],["Техническа проверка","Състояние на инсталациите, шахти и трасета. За промяна на носеща стена е нужно становище от конструктор."],["Обхват","Списък на работите: какво се запазва, какво се подменя и какво може да се отложи."]]}/></section>
 <section className="hw-part" id="proektirane"><div><small>2</small><h2>Проектиране</h2><p>Изработваме чертежи за всяко помещение. Промените се правят на чертеж, преди да започне работа на обекта.</p></div>
  <List items={[["Варианти на разпределение","Сравняваме ги по площ, съхранение и движение и препоръчваме един."],["Ергономия","Проверяваме проходите зад столовете, до леглото и пред отворените шкафове."],["Материали и 3D","Визуализации на помещенията с избраните материали, преди поръчките."],["Инсталации и осветление","Контакти, ключове, ВиК точки и осветителни тела според плана на мебелите. По проекта изготвяме подробна сметка и график."]]}/></section>
 <section className="hw-plan" aria-labelledby="hw-plan"><h2 id="hw-plan">Варианти <em>на разпределение.</em></h2><p className="hw-lead">Двустаен апартамент, 55 м², за двама души.</p>
  <div className="hw-switch" role="radiogroup" aria-label="Изглед на плана">{views.map(([k,t],i)=><label key={k}><input type="radio" name="plan55" value={k} defaultChecked={i===1}/><span>{t}</span></label>)}</div>
  <div className="hw-views">{views.map(([k,t,d,svg])=><figure key={k} className={"v-"+k}><svg viewBox="-4 -4 808 910" role="img" aria-label={t+": план на двустайно жилище"}><g {...raw(svg)}/><g {...raw(shell55)}/>
   {k==="power"&&<><g className="lm">{lamps55.map(([,a,b,c,e],i)=>a===c&&b===e?<circle key={i} cx={a} cy={b} r="9"/>:<path key={i} d={`M${a} ${b}L${c} ${e}`}/>)}</g><g className="so">{sockets55.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="9"/>)}</g><g className="sw">{switches55.map(([x,y],i)=><rect key={i} x={x-8} y={y-8} width="16" height="16"/>)}</g></>}</svg>
   <figcaption><strong>{t}</strong>{d}{k==="power"&&<span className="hw-key"><i className="a"/>лампи <i className="b"/>контакти <i className="c"/>ключове</span>}</figcaption></figure>)}</div>
  <figure className="hw-render"><img src="/homes/d-kuhnya.webp" srcSet="/homes/d-kuhnya-s.webp 900w, /homes/d-kuhnya.webp 1800w" sizes="100vw" width="1800" height="1200" loading="lazy" decoding="async" alt="Дневна с дъбова стена, маса, остров и светла кухня в дъното"/><figcaption>Вариант 1. Примерен проект, компютърно изображение</figcaption></figure></section>
 <Ask text="Имате ли план на жилището?" label="Изпратете го"/>
 <section className="hw-part" id="izpalnenie"><div><small>3</small><h2>Изпълнение</h2><p>Започва след одобрен проект. Преди да затворим стените, проверяваме и документираме:</p></div>
  <List items={[["Трасета","Снимки и размери на кабелите и тръбите."],["ВиК инсталация","Проба под налягане с протокол."],["Ел. инсталация","Проверка от правоспособно лице."],["Вентилация","Трасе на аспиратора и вентилатора до шахтата."],["Укрепване","Подсилване на стените за шкафове, екран и стъклени прегради."],["Ревизионни отвори","Отбелязани на плана."],["Хидроизолация","Водна проба на душа преди облицовките."],["Промени","Писмено одобрение за всяко отклонение от проекта."]]}/></section>
 <section className="hw-part" id="predavane"><div><small>4</small><h2>Предаване</h2><p>Преглеждаме всяко помещение заедно с вас и го сравняваме с проекта.</p></div>
  <List items={[["Проверка","Врати, осветление, ВиК и повърхности на дневна и на изкуствена светлина."],["Списък с корекции","Описваме забележките и отговорника за всяка."],["Документация","Проектът, снимките на трасетата, протоколите и указанията за поддръжка."],["Гаранция","По договора, за всяка дейност."]]}/></section>
 </>
}
const kitchens=[["Отворена","Препоръчан вариант. Полуостров с две места за сядане. Прозорецът на кухнята осветява и дневната."],["Със стъклена преграда","Плъзгащата преграда пропуска светлина и ограничава миризмите. Полуостровът отпада."],["Затворена","Запазва миризмите и шума в кухнята. Дневната губи светлината от кухненския прозорец."]]
const forgotten=[["Доставка на мебелите","Сверяваме размерите им с входната врата, стълбището и асансьора."],["Корниз за завеси","Скрит в тавана. Избира се преди гипсокартона."],["Видимост от входа","От входната врата се вижда облицованата стена, а не дневната."],["Нощно осветление","Ниско осветление между спалнята и банята."]]
export function Threeroom(){
 return <>
 <section className="hm-hero tr-hero"><div><h1>Тристаен, <em>75 м²</em></h1><p>Отворена кухня към дневната, гардеробна към спалнята и детска с легло в ниша.</p><a className="hm-down" href="#stai">Вижте помещенията</a></div>
  <figure><img src="/homes/t-dnevna.webp" srcSet="/homes/t-dnevna-s.webp 800w, /homes/t-dnevna.webp 1600w" sizes="(max-width:900px) 100vw, 62vw" width="1600" height="1067" alt="Дневна с каменна стена, осветена библиотека и извит диван" {...{fetchpriority:"high"}}/><figcaption>Примерен проект, компютърно изображение</figcaption></figure></section>
 <section className="wrap tr-rooms" id="stai"><h2>Помещения</h2><div>{[...Object.values(rooms).slice(1),["t-garderobna","Гардеробна зад стената на леглото","Гардероб с дължина почти 2 м зад стената на леглото."],["t-toaletna","Малка тоалетна със зелен мрамор","Тоалетна с облицовка от зелен мрамор."]].map(([f,alt,text])=><figure key={f}><img src={`/homes/${f}.webp`} srcSet={`/homes/${f}-s.webp 800w, /homes/${f}.webp 1600w`} sizes="(max-width:900px) 100vw, 46vw" width="1600" height="1067" loading="lazy" decoding="async" alt={alt}/><p>{text}</p></figure>)}</div></section>
 <section className="hw-part"><div><h2>Варианти <em>за кухнята.</em></h2><p>Преградната стена се премахва само след становище на конструктор.</p></div><List items={kitchens}/></section>
 <section className="hw-part"><div><h2>Какво уточняваме <em>при планирането.</em></h2><p>Тези решения влияят на вратите, таваните и осветлението.</p></div><List items={forgotten}/></section>
 <Ask text="Искате ли проект за вашето жилище?" label="Опишете го"/>
 </>
}
