// Simple section drawings. They explain the order of the layers, not exact sizes.
import type {ReactNode} from "react"
type Layer=[name:string,note:string,height:number,fill:string]
const P={concrete:"url(#dr-concrete)",screed:"url(#dr-screed)",mesh:"url(#dr-mesh)",stones:"url(#dr-stones)",flakes:"url(#dr-flakes)",wood:"#c79a66",tile:"#e9e4d9",blue:"#6d8ea3",primer:"#b98d5e",fine:"#c9c0b1",clear:"#f7f3ea",sand:"#ddd1bd",wool:"url(#dr-wool)"}
const Patterns=()=> <defs>
 <pattern id="dr-concrete" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#c9c6be"/><path d="M4 7l5-3 1 6zM17 18l5-2 0 5z" fill="#aaa69c"/><circle cx="20" cy="6" r="1.5" fill="#918d83"/><circle cx="8" cy="20" r="1.5" fill="#918d83"/></pattern>
 <pattern id="dr-screed" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#dcd8cf"/><circle cx="3" cy="3" r="1" fill="#a9a498"/><circle cx="9" cy="8" r="1" fill="#a9a498"/></pattern>
 <pattern id="dr-mesh" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#b5ab9b"/><path d="M0 6h12M6 0v12" stroke="#f8f6f0" strokeWidth="1.4"/></pattern>
 <pattern id="dr-stones" width="22" height="16" patternUnits="userSpaceOnUse"><rect width="22" height="16" fill="#e8dfce"/><ellipse cx="5" cy="5" rx="4" ry="3.2" fill="#b59b78"/><ellipse cx="15" cy="4" rx="4.4" ry="3" fill="#d8cbb6"/><ellipse cx="9" cy="12" rx="4.6" ry="3" fill="#8f8372"/><ellipse cx="19" cy="12" rx="3" ry="3" fill="#c6ad88"/></pattern>
 <pattern id="dr-flakes" width="18" height="10" patternUnits="userSpaceOnUse"><rect width="18" height="10" fill="#8d8d89"/><path d="M1 2l5-1 1 3zM9 6l4-2 2 3zM12 1l4 1-2 2zM3 7l3 0-1 2z" fill="#e2dfd8"/><path d="M7 3l3 1-2 2zM15 6l2 2-3 1z" fill="#4c4d4b"/></pattern>
 <pattern id="dr-wool" width="28" height="20" patternUnits="userSpaceOnUse"><rect width="28" height="20" fill="#eadca9"/><path d="M0 10q7-12 14 0t14 0" fill="none" stroke="#c0a95c" strokeWidth="1.6"/></pattern>
</defs>
const Mark=({x,y,n}:{x:number,y:number,n:number})=><g><circle cx={x} cy={y} r="13" fill="#27261f"/><text x={x} y={y+4.6} textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff">{n}</text></g>
const sections:Record<string,{title:string,layers:Layer[]}>={
 microcement:{title:"Слоевете на микроцимента в баня",layers:[
  ["Защитен лак","спира вода и петна",14,P.clear],["Финишни слоеве","цвят и рисунък",26,P.fine],["Основен слой с мрежа","здравина и по-малък риск от пукнатини",32,P.mesh],["Грунд","връзка с основата",14,P.primer],["Хидроизолация","в банята и душа",20,P.blue],["Замазка или здрави стари плочки","суха, равна и чиста основа",92,P.screed]]},
 terrazzo:{title:"Слоевете на под от терацо",layers:[
  ["Импрегнант","пази от петна",12,P.clear],["Терацо","каменни зърна в цимент или смола, шлайфани",66,P.stones],["Грунд","връзка с основата",14,P.primer],["Замазка","здрава и без пукнатини",80,P.screed],["Плоча","конструкцията на сградата",60,P.concrete]]},
 stone:{title:"Слоевете на каменния килим на тераса",layers:[
  ["Камъчета със смола","водата минава през порите",54,P.stones],["Грунд","връзка с основата",14,P.primer],["Хидроизолация","спира водата към долния етаж",18,P.blue],["Замазка с наклон","отвежда водата към сифона",66,P.screed],["Плоча","конструкцията на терасата",70,P.concrete]]},
 flake:{title:"Слоевете на смолния под с люспи",layers:[
  ["Прозрачна защита","два слоя, блясък и грапавост",20,P.clear],["Цветни люспи","плътност по избор",28,P.flakes],["Цветна смола","основен слой",28,"#8b8d8b"],["Грунд","влиза в шлайфания бетон",14,P.primer],["Бетон","сух, шлайфан и обезпрашен",110,P.concrete]]},
 plaster:{title:"Слоевете на декоративната мазилка",layers:[
  ["Восък или защита","само при някои видове",12,P.clear],["Рисунък","втори слой, оформен с инструмент",24,"#c3a988"],["Основен слой","равномерен цвят",24,P.sand],["Грунд","еднакво попиване",14,P.primer],["Шпакловка","гладка повърхност",28,"#f0ece3"],["Стена","мазилка, бетон или гипсокартон",80,P.screed]]},
 bath:{title:"Какво има под плочките в банята",layers:[
  ["Плочка и фуга","видимата повърхност",30,P.tile],["Лепило","цялата плочка стъпва върху него",18,"#bdb7ab"],["Хидроизолация","непрекъсната, с ленти в ъглите",18,P.blue],["Замазка с наклон","води водата към сифона",76,P.screed],["Плоча","конструкцията на сградата",70,P.concrete]]},
 floor:{title:"От плочата до паркета",layers:[
  ["Паркет","с фуга до стената, скрита под перваза",30,P.wood],["Лепило","или подложка при плаващ монтаж",14,"#a88862"],["Саморазливен слой","само ако подът не е равен",18,"#d3cec3"],["Замазка","суха, влагата се измерва",72,P.screed],["Изолация","намалява шума от стъпки",26,P.wool],["Плоча","конструкцията на сградата",56,P.concrete]]}
}
function Layers({id}:{id:string}){
 const {title,layers}=sections[id],total=layers.reduce((s,l)=>s+l[2],0),step=560/(layers.length+1)
 let y=0
 return <figure className="sv-drawing"><svg viewBox={`0 0 640 ${total+16}`} role="img" aria-label={title+": разрез на слоевете"}><Patterns/>{layers.map(([name,,h,fill],i)=>{
  const top=y+8,w=60+step*(i+1);y+=h
  return <rect key={name} x="4" y={top} width={w} height={h} fill={fill} stroke="#4a4438"/>
 })}{layers.map(([name,,h],i)=>{
  // Marks sit above their own step and are drawn last, so no layer covers them.
  const top=8+layers.slice(0,i).reduce((s,l)=>s+l[2],0)
  return <Mark key={name} x={60+step*(i+1)+20} y={Math.max(17,top+h-15)} n={i+1}/>
 })}</svg><figcaption><strong>{title}</strong><ol>{layers.map(([name,note])=><li key={name}><b>{name}</b> {note}</li>)}</ol><small>Принципна схема, без мащаб</small></figcaption></figure>
}
const ink={fill:"none",stroke:"#4a4438",strokeWidth:2}
const label=(x:number,y:number,text:string,anchor:"start"|"middle"|"end"="middle")=><text x={x} y={y} textAnchor={anchor} fontSize="14" fill="#4a4438">{text}</text>
const custom:Record<string,{title:string,notes:[string,string][],svg:ReactNode,box:string}>={
 stud:{title:"Преградна стена, погледната отгоре",box:"0 0 640 210",notes:[["Два пласта плоскости","по 12,5 мм, с разминати фуги"],["Метален профил","обикновено през 60 см"],["Минерална вата","запълва кухината"],["Усилване","за телевизор или горни шкафове"],["Кабели","минават през отворите на профилите"]],svg:<>
  <rect x="20" y="56" width="600" height="84" fill={P.wool}/>
  {[34,140].map(y=><g key={y}><rect x="20" y={y} width="600" height="11" fill="#eeeae1" stroke="#4a4438"/><rect x="20" y={y+11} width="600" height="11" fill="#f8f6f0" stroke="#4a4438"/></g>)}
  {[60,240,420,600].map(x=><path key={x} d={`M${x-20} 58h20v80h-20`} fill="none" stroke="#5d6a70" strokeWidth="5"/>)}
  <rect x="258" y="116" width="142" height="22" fill={P.wood} stroke="#4a4438"/><path d="M20 98H620" stroke="#ad591f" strokeWidth="3" strokeDasharray="9 5"/>
  <Mark x={130} y={36} n={1}/><Mark x={420} y={186} n={2}/><path d="M418 172V140" {...ink} strokeWidth="1.4"/><Mark x={150} y={78} n={3}/><Mark x={330} y={186} n={4}/><path d="M330 172V140" {...ink} strokeWidth="1.4"/><Mark x={510} y={98} n={5}/></>},
 window:{title:"Връзката между прозореца и стената",box:"0 0 640 300",notes:[["Стена","тухла или бетон"],["Рамка на прозореца","закрепена и нивелирана"],["Топлоизолация","без празнини около рамката"],["Лента отвътре","спира влагата от стаята"],["Лента отвън","спира дъжда и вятъра"],["Вътрешен откос","плоскост или мазилка с шпакловка"]],svg:<>
  {label(90,24,"Навън")}{label(552,24,"Стая")}
  <rect x="20" y="150" width="600" height="130" fill={P.concrete} stroke="#4a4438"/><rect x="215" y="112" width="120" height="38" fill={P.wool} stroke="#4a4438"/>
  <rect x="215" y="42" width="120" height="70" fill="#f8f6f0" stroke="#4a4438"/><path d="M235 42v70M262 42v70M289 42v70M314 42v70" stroke="#b8b2a5"/>
  <path d="M210 92V150H172" stroke="#27261f" strokeWidth="6" fill="none"/><path d="M340 92V150H380" stroke="#6d8ea3" strokeWidth="6" fill="none"/>
  <path d="M345 118H620V150H384z" fill="#eeeae1" stroke="#4a4438"/>
  <Mark x={90} y={214} n={1}/><Mark x={275} y={77} n={2}/><Mark x={275} y={131} n={3}/><Mark x={380} y={88} n={4}/><path d="M367 92L346 102" {...ink} strokeWidth="1.4"/><Mark x={168} y={100} n={5}/><path d="M181 104L206 112" {...ink} strokeWidth="1.4"/><Mark x={520} y={134} n={6}/></>},
 threshold:{title:"Преход между паркет и плочки под вратата",box:"0 0 640 290",notes:[["Крило на вратата","покрива прехода, когато е затворено"],["Паркет","с място за движение"],["Преход","тънък профил или еластична фуга"],["Плочки","на едно ниво с паркета"],["Замазка","височината ѝ се смята според двете настилки"]],svg:<>
  {label(130,28,"Дневна")}{label(520,28,"Баня")}
  <rect x="20" y="196" width="600" height="80" fill={P.screed} stroke="#4a4438"/>
  <rect x="20" y="168" width="282" height="10" fill={P.wood} stroke="#4a4438"/><rect x="20" y="178" width="282" height="18" fill="#a88862" stroke="#4a4438"/>
  <rect x="318" y="168" width="302" height="15" fill={P.tile} stroke="#4a4438"/><rect x="318" y="183" width="302" height="13" fill="#bdb7ab" stroke="#4a4438"/><path d="M420 168v15M522 168v15" stroke="#4a4438"/>
  <rect x="304" y="168" width="12" height="28" fill="#4a4438"/><rect x="284" y="14" width="52" height="144" fill="#efe8db" stroke="#4a4438"/>
  <Mark x={310} y={76} n={1}/><Mark x={130} y={148} n={2}/><Mark x={310} y={222} n={3}/><Mark x={560} y={148} n={4}/><Mark x={130} y={238} n={5}/></>},
 kitchen:{title:"Обичайни размери на кухня",box:"0 0 640 380",notes:[["Височина на плота","85–92 см според ръста ви"],["Разстояние до горните шкафове","50–60 см"],["Дълбочина","60 см долу и около 35 см горе"],["Висок шкаф","хладилник и фурна на удобна височина"],["Контакти над плота","на 10–20 см над него"]],svg:<>
  <path d="M20 356H620" {...ink} strokeWidth="3"/><rect x="60" y="210" width="370" height="146" fill="#f1ebdf" stroke="#4a4438"/><rect x="52" y="200" width="386" height="11" fill="#6b665b"/>
  <path d="M152 211v145M245 211v145M338 211v145M152 258h93M152 304h93" {...ink} strokeWidth="1.5"/><rect x="60" y="24" width="370" height="84" fill="#f1ebdf" stroke="#4a4438"/><path d="M152 24v84M245 24v84M338 24v84" {...ink} strokeWidth="1.5"/>
  <rect x="438" y="24" width="124" height="332" fill="#dfcfb6" stroke="#4a4438"/><rect x="452" y="150" width="96" height="72" fill="#55534c"/><path d="M438 238h124M438 134h124" {...ink} strokeWidth="1.5"/>
  {[110,300].map(x=><g key={x}><rect x={x} y="168" width="28" height="18" rx="3" fill="#fff" stroke="#4a4438"/><circle cx={x+9} cy="177" r="2.5"/><circle cx={x+19} cy="177" r="2.5"/></g>)}
  <path d="M36 201V355M30 201h12M30 355h12" {...ink} strokeWidth="1.4"/><Mark x={36} y={280} n={1}/><Mark x={220} y={152} n={2}/><path d="M200 109V199M194 109h12M194 199h12" {...ink} strokeWidth="1.4"/><Mark x={385} y={282} n={3}/><Mark x={500} y={290} n={4}/><Mark x={352} y={177} n={5}/></>},
 wiring:{title:"Примерни височини в спалня",box:"0 0 640 330",notes:[["Ключ до вратата","90–110 см, от страната на дръжката"],["Ключ до леглото","гаси общата лампа, без да ставате"],["Контакти до леглото","над нощното шкафче, 60–70 см"],["Обикновен контакт","около 30 см от пода"],["Скрито осветление","отделен бутон, захранване с достъп"]],svg:<>
  <rect x="20" y="16" width="600" height="294" fill="#f1ebdf" stroke="#4a4438"/><path d="M20 310H620" stroke="#4a4438" strokeWidth="4"/><path d="M40 34H600" stroke="#dba85e" strokeWidth="6"/>
  <rect x="44" y="88" width="104" height="222" fill="#fbf9f4" stroke="#4a4438"/><circle cx="136" cy="206" r="4"/>
  <rect x="270" y="170" width="220" height="70" rx="6" fill="#cdbb9f" stroke="#4a4438"/><rect x="262" y="236" width="236" height="60" rx="8" fill="#fff" stroke="#4a4438"/>
  {[212,506].map(x=><rect key={x} x={x} y="252" width="46" height="58" fill="#c79a66" stroke="#4a4438"/>)}
  <rect x="164" y="196" width="16" height="16" fill="#fff" stroke="#4a4438"/><rect x="246" y="212" width="16" height="16" fill="#fff" stroke="#4a4438"/><rect x="498" y="224" width="16" height="16" fill="#fff" stroke="#4a4438"/><rect x="576" y="272" width="16" height="16" fill="#fff" stroke="#4a4438"/>
  <Mark x={172} y={176} n={1}/><Mark x={236} y={192} n={2}/><Mark x={524} y={206} n={3}/><Mark x={584} y={252} n={4}/><Mark x={320} y={58} n={5}/></>},
 survey:{title:"Какво се отбелязва при измерването",box:"0 0 640 400",notes:[["Дължини","всяка стена и всяка ниша"],["Диагонали","показват дали стаята е права"],["Прозорци и врати","ширина, височина и разстояние до ъгъла"],["Изводи","вода, канал и контакти от постоянен ъгъл"],["Височина","на няколко места, защото подът и таванът не са равни"]],svg:<>
  <path d="M70 60H570V340H70z" fill="#fbf9f4"/><path d="M60 50H580V350H60z M76 66V334H564V66z" fill="#8c867a" fillRule="evenodd"/>
  <rect x="220" y="48" width="180" height="20" fill="#fbf9f4" stroke="#4a4438"/><path d="M220 58H400" stroke="#6d8ea3" strokeWidth="3"/>
  <rect x="448" y="332" width="84" height="20" fill="#fbf9f4"/><path d="M448 334V250A84 84 0 0 1 532 334" {...ink} strokeWidth="1.4"/>
  <path d="M76 66L564 334M76 334L564 66" stroke="#ad591f" strokeDasharray="7 6" strokeWidth="1.6"/>
  <path d="M60 24H580M60 16v16M580 16v16" {...ink} strokeWidth="1.4"/><path d="M26 50V350M18 50h16M18 350h16" {...ink} strokeWidth="1.4"/><path d="M76 92H220M76 85v14M220 85v14" {...ink} strokeWidth="1.4"/>
  {[120,146,190].map(x=><circle key={x} cx={x} cy="326" r="6" fill={x===190?"#fff":"#6d8ea3"} stroke="#4a4438"/>)}
  <path d="M320 184v32M304 200h32" {...ink}/>
  <Mark x={320} y={24} n={1}/><Mark x={430} y={140} n={2}/><Mark x={310} y={92} n={3}/><Mark x={155} y={298} n={4}/><Mark x={350} y={222} n={5}/></>},
 house:{title:"Какво свързва етажите",box:"0 0 640 400",notes:[["Обща шахта","вода, канал и вентилация по къс път"],["Баня над баня","по-малко тръби в таваните"],["Стълба","стъпалата остават еднакви след новия под"],["Скосен таван","изолация, пароизолация и гипсокартон"],["Влага от основите","проверява се първа"]],svg:<>
  <path d="M40 150L320 24L600 150" fill={P.wool} stroke="#4a4438" strokeWidth="3"/><path d="M96 150L320 50L544 150z" fill="#fbf9f4" stroke="#4a4438"/>
  <rect x="70" y="150" width="500" height="212" fill="#fbf9f4" stroke="#4a4438" strokeWidth="3"/><rect x="70" y="250" width="500" height="12" fill={P.concrete} stroke="#4a4438"/><rect x="70" y="150" width="500" height="10" fill={P.concrete} stroke="#4a4438"/><rect x="40" y="362" width="560" height="26" fill={P.concrete} stroke="#4a4438"/>
  <path d="M418 160V362" stroke="#4a4438" strokeWidth="2"/><rect x="432" y="150" width="20" height="212" fill="#cfdbe1" stroke="#4a4438"/><path d="M442 150V362" stroke="#6d8ea3" strokeWidth="5"/>
  <rect x="478" y="226" width="70" height="24" rx="8" fill="#fff" stroke="#4a4438"/><rect x="478" y="338" width="70" height="24" rx="8" fill="#fff" stroke="#4a4438"/>
  <path d="M120 362h18v-16h18v-16h18v-16h18v-16h18v-16h18v-20h30" {...ink} strokeWidth="3"/>
  <Mark x={442} y={200} n={1}/><Mark x={524} y={300} n={2}/><Mark x={210} y={330} n={3}/><Mark x={190} y={84} n={4}/><Mark x={330} y={375} n={5}/></>}
}
export function Drawing({id}:{id:string}){
 if(sections[id])return <Layers id={id}/>
 const d=custom[id]
 if(!d)return null
 return <figure className="sv-drawing"><svg viewBox={d.box} role="img" aria-label={d.title}><Patterns/>{d.svg}</svg><figcaption><strong>{d.title}</strong><ol>{d.notes.map(([t,n])=><li key={t}><b>{t}</b> {n}</li>)}</ol><small>Принципна схема, без мащаб</small></figcaption></figure>
}
