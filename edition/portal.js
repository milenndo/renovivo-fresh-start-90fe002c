import {homes} from './homes.js'

const root = document.querySelector('#clientDemo')
const views = ['Начало','Дейности','Срокове','Отчети','Снимки','Досие']
const pics = [
 ['drywall-details','Преградна стена','Преди обшивката се виждат профилите и положената изолация.'],
 ['bathroom-waterproofing','Хидроизолация в банята','Връзката между пода и стените остава скрита под настилката.'],
 ['smart-installations','Управление на отоплението','Проверка на стайното управление след монтажа.'],
 ['drywall-attic','Скатен таван','Пример за оглед на конструкцията и мембраната преди затваряне.']
]
const stages = ['Проект','Демонтаж','Инсталации','Стени и подове','Мебели','Предаване']
const months=['яну','фев','мар','апр','май','юни','юли','авг','сеп','окт','ное','дек']
function timeline(index){
  return [16,23,35,55,76,83].map((day,k)=>{
    const date=new Date(Date.UTC(2026,2,day+index*Math.max(0,k-2)*2))
    return date.getUTCDate()+' '+months[date.getUTCMonth()]
  })
}
const notes = ['Разпределение и избор на материали','Подготовка на основите','Проверка на изводите за кухнята','Подготовка за боя и настилки','Монтаж на кухнята и пейката','Преглед по помещения']
const reports = [
 ['17 апр','Дневна · Осветление','Сверихме центъра на пендела с масата и пейката. Следва финалната шпакловка на тавана.'],
 ['14 апр','Антре · Гардероб','Проверихме дълбочината на нишата. Вратата се отваря свободно покрай бъдещата пейка.'],
 ['4 апр','Кухня · Инсталации','Сравнихме изводите със схемата на кухнята. Запазихме снимките преди затварянето на стената.']
]
const item='Осветление в гардероба със сензор'
// The demo shows no amounts: a client receives a price only after an enquiry.
const works = [
 ['Защита, демонтаж и извозване','м²',2],
 ['Електроинсталации','брой точки',2],
 ['ВиК и санитарни връзки','брой изводи',2],
 ['Подготовка на подове и стени','м²',1],
 ['Хидроизолация и облицовки','м²',1],
 ['Настилки и первази','м² и м',0],
 ['Шпакловка и боядисване','м²',0],
 ['Довършителен монтаж и почистване','комплект',0]
]
const states=['Предстои','В работа','Завършена']
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const act = (id,label,cls='') => `<button type="button" class="mt-btn ${cls}" data-mt="${id}">${label}</button>`
const findIndex = () => Math.max(0,homes.findIndex(h=>h.id===new URLSearchParams(location.search).get('home')))
let i=findIndex(), tab=0
const guide=[
 [0,'Вижте напредъка по помещения и кои решения очакват отговор.'],
 [2,'Сравнете текущия етап с планираните срокове.'],
 [3,'Отворете дневните отчети, за да видите какво е проверено.'],
 [4,'Прегледайте примерните снимки преди закриване на работите.'],
 [5,'В досието се събират дейностите, проверките и промените.']
]
let tour=-1
const store=new Map()
function load(){
  const key='metra.demo.v1.'+homes[i].id
  if(!store.has(key)){
    try {store.set(key,JSON.parse(sessionStorage.getItem(key)) || [])} catch {store.set(key,[])}
  }
  return store.get(key)
}
function update(events){
  const key='metra.demo.v1.'+homes[i].id
  store.set(key,events)
  try {sessionStorage.setItem(key,JSON.stringify(events))} catch {}
  render()
}
const logo = '<svg width="26" height="32" viewBox="0 0 26 32" aria-hidden="true"><path fill="#ad894a" d="M1 31V6l6 4v21z"/><path fill="#575447" d="M8 31V3l6 4v24z"/><path fill="#262722" d="M15 31V0l10 7v24h-5V10l-5-4z"/></svg>METRA'
function render(){
  const h=homes[i], name=esc(h.title), a=h.area
  const events=load(), state=events.at(-1)?.state || 0
  const status=['Чака решение','Одобрено','Отказано'][state]
  const rooms=i===0?[['Дневна',28,65],['Спалня',14,80],['Баня',5,70],['Антре',7,40],['Перално',2,100]]:
    h.rooms.map((r,j)=>[esc(r.title),Math.round(r.w*r.d*10)/10,[65,80,70,40,100,60][j%6]])
  const progress=i===0?68:Math.round(rooms.reduce((v,r)=>v+r[2]*r[1],0)/rooms.reduce((v,r)=>v+r[1],0))
  const end=timeline(i)
  const entries=i===0?reports:h.rooms.slice(0,3).map((r,j)=>[reports[j][0],esc(r.title)+' · Проверка',esc(r.check)])
  const plan=stages.map((s,k)=>`<div class="mt-stage ${k<3?'mt-done':k===3?'mt-now':''}"><span>${k<3?'✓':''}</span><b>${s}</b><small>${end[k]} 2026</small></div>`).join('')
  const list=`<table aria-label="Дейности по ремонта"><thead><tr><th>Дейност</th><th>Измерва се в</th><th>Състояние</th></tr></thead><tbody>${works.map(([label,unit,k])=>`<tr><th>${label}</th><td>${unit}</td><td>${states[k]}</td></tr>`).join('')}${state===1?`<tr><th>${item}</th><td>комплект</td><td>Одобрена</td></tr>`:''}</tbody></table>`
  const explanation=`Примерен списък на дейностите за ${a} м². Количествата и цените влизат в офертата след оглед. Мебелите, уредите и проектирането се планират отделно.`
  const time=stages.map((s,k)=>`<div class="mt-row"><small>${end[k]} 2026</small><div><b>${s}</b><p>${i&&k===4?'Монтаж на кухнята и вградените мебели':notes[k]}</p></div><span class="mt-pill ${k<3?'mt-green':''}">${k<3?'Завършен':k===3?'В работа':'Предстои'}</span></div>`).join('')
  const log=entries.map(([d,t,b])=>`<div class="mt-row"><small>${d} 2026</small><div><b>${t}</b><p>${b}</p></div></div>`).join('')
  const change=`<div class="mt-change" role="group" aria-label="Допълнителна работа"><div><small>Промяна 01 · ${status}</small><b>${item}</b><p>${state===1?'Добавена е към дейностите по ремонта.':state===2?'Дейностите остават без промяна.':'Допълнителна работа извън договорения обхват. Започва само след вашето одобрение.'}</p></div><div class="mt-actions">${!state?act('yes','Одобри','mt-dark')+act('no','Откажи'):act('undo','Отмени решението')+act('5','Към досието →','mt-dark')}</div></div>`
  const history=`<h3>История на промените</h3><p>${item} · ${status}</p>${events.length?events.map((e,j)=>`<div class="mt-row"><small>Запис ${j+1}</small><div>${['Отмяна на решение','Одобрение','Отказ'][e.state]}</div></div>`).join(''):'<p>Няма записани решения.</p>'}`
  const roomsList=`<div class="mt-rooms">${rooms.map(([t,s,v])=>`<div class="mt-room"><b>${t}</b><small>${s.toLocaleString('bg-BG')} м² · ${v}%</small><progress max="100" value="${v}" aria-label="${t}"></progress></div>`).join('')}</div>`
  const technical=`<h3>Материали</h3><p>${h.materials.map(esc).join(' · ')}</p><h3>Контролни точки по помещения</h3>${h.rooms.map(r=>`<div class="mt-row"><b>${esc(r.title)}</b><p>${esc(r.check)}</p></div>`).join('')}`
  const title=`${i===0?'Двустаен апартамент':name} · ${a} м²`
  const links=`<div class="mt-actions"><a class="mt-btn" href="/model?home=${h.id}">3D модел →</a><a class="mt-btn" href="/portfolio/apartment-${a}">Интериор →</a></div>`
  const stats=[['Текущ етап','Стени и подове',end[3]+' 2026',2],['Краен срок',end[5]+' 2026','6 етапа',2],['Допълнителна работа',status,'Промяна 01',1],['Снимки','4','Вижте детайлите',4]]
  const pictures=pics.map(([src,t,desc],k)=>`<button class="mt-pic" data-mt="pic${k}"><img src="/images/services/${src}.webp" alt="${t}"><b>${t} →</b><small>${desc}</small></button>`).join('')
  const album=`<div class="mt-pics">${[1,2].map(n=>`<a href="/portfolio/apartment-${a}"><img style="width:100%;border-radius:11px" loading="lazy" src="/gallery/${h.id}-${n}.webp" alt="${name} · изглед ${n}"></a>`).join('')}</div>${links}`
  const pages=[
    `<div class="mt-hero" style="background-image:linear-gradient(0deg,#100d0ae8,transparent 95%),url('/gallery/${h.id}-0.webp')"><div><span>Вашият проект</span><h2>${title}</h2><p>${end[0]} 2026 – ${end[5]} 2026</p><p>${i===0?'Дневна с кухненски кът и обща лоджия към спалнята.':esc(h.style)}</p></div><div class="mt-ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="${progress} 100" /></svg>${progress}%</div></div>
    <div class="mt-stats">${stats.map(([a,b,c,k])=>`<button data-mt="${k}"><small>${a}</small><b>${b}</b><small>${c}</small></button>`).join('')}</div>
    <div class="mt-top"><h3>Пътят на проекта</h3>${act('2','Всички срокове →')}</div><div class="mt-plan">${plan}</div>
    <div class="mt-top"><h3>Помещения</h3>${links}</div>${roomsList}${change}`,
    `<h2>Дейности по ремонта</h2><p>${explanation}</p>${change}${list}`,
    `<h2>График на ремонта</h2><p>Завършени са 3 от 6 етапа. Датите показват планирания край на всеки етап.</p>${time}`,
    `<h2>Дневни отчети</h2><p>Последните три проверки по проекта</p>${log}<div class="mt-actions">${act('4','Снимки от етапите →')}${act('5','Към досието →')}</div>`,
    `<h2>Снимки от етапите</h2><p>Примерни детайли за проверка. Те са показани отделно от избраното жилище.</p><div class="mt-pics">${pictures}</div><details><summary>Снимка на готово покритие · Flake Floor</summary><img loading="lazy" style="width:min(100%,420px)" src="/images/services/flake-acabashi.webp" alt="Детайл от под с цветни люспи"><p>Външен пример от Лондон. <a href="https://commons.wikimedia.org/wiki/File:Flake_epoxy_flooring_medical_centre_Haringey_London_England.jpg">© Acabashi</a> · умален WebP · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p></details><h3>Интериорна концепция · ${a} м²</h3>${album}`,
    `<div class="mt-top"><h2>Техническо досие</h2>${act('save','Изтегли досие','mt-dark')}</div><p>${title}</p><p>HTML файлът включва дейностите, решенията, графика, отчетите и четири примерни снимки. Отваря се в браузър и може да се разпечата.</p>${history}${technical}<details><summary>Дейности по ремонта</summary>${list}</details><details><summary>График на ремонта</summary>${time}</details><details><summary>Дневни отчети</summary>${log}</details><h3>Интериорна концепция · ${a} м²</h3>${album}<a class="mt-btn" href="#project-book">Разгледайте Project Book · 65 м² ↓</a>`
  ]
  root.innerHTML=`<div class="mt-top"><div class="mt-logo">${logo}</div><select aria-label="Изберете жилище">${homes.map((house,j)=>`<option value="${j}" ${i===j?'selected':''}>${house.area} м² · ${esc(house.title)}</option>`).join('')}</select></div>
  <div class="mt-actions" style="flex-wrap:wrap" data-guide>
    <a class="mt-btn" href="#project-book">Project Book · 28 стр. ↓</a>
    ${tour<0?act('guide','Как да следя ремонта си? →'):`<div aria-live="polite" style="flex:1 1 270px"><small>Кратка обиколка · ${tour+1} от ${guide.length}</small><p>${guide[tour][1]}</p></div>${act('guide',tour===guide.length-1?'Завършете':'Напред →')}${act('end-guide','Затворете')}`}
  </div>
  <div class="mt-tabs">${views.map((v,k)=>`<button type="button" data-mt="${k}" aria-pressed="${tab===k}">${v}</button>`).join('')}</div>
  <div class="mt-panel">${pages[tab]}</div><div class="mt-foot"><small>Демо · ${a} м² · Решенията остават само в този раздел на браузъра.</small>${events.length?act('reset','Нулирай демото за този дом'):''}</div>
  <dialog aria-label="Преглед на снимка"><div class="mt-top"><b></b>${act('close','Затвори ×')}</div><div class="mt-zoom"><img alt=""></div><div class="mt-actions">${act('prev','← Назад')}${act('zoom','Увеличи')}${act('next','Напред →')}</div></dialog>`
  root.querySelector('select').onchange=e=>{
    tour=-1; tab=0; i=Number(e.target.value)
    const url=new URL(location.href)
    url.searchParams.set('home',homes[i].id)
    window.history.replaceState(window.history.state,"",url)
    render()
    root.querySelector('select').focus({preventScroll:true})
  }
  const dialog=root.querySelector('dialog'), img=dialog.querySelector('img')
  let picIndex=0
  function showPhoto(n){
    picIndex=(n+pics.length)%pics.length
    const [src,t]=pics[picIndex]
    img.alt=t
    img.src='/images/services/'+src+'.webp'
    img.className=''
    dialog.querySelector('b').textContent=t
    dialog.querySelector('[data-mt="zoom"]').textContent='Увеличи'
    dialog.querySelector('.mt-zoom').scrollTo(0,0)
    if(!dialog.open)dialog.showModal()
  }
  img.onclick=()=>dialog.querySelector('[data-mt="zoom"]').click()
  dialog.onkeydown=e=>{
    if(e.key==='ArrowLeft')showPhoto(picIndex-1)
    if(e.key==='ArrowRight')showPhoto(picIndex+1)
  }
  root.onclick=async e=>{
    const button=e.target.closest('[data-mt]')
    if(!button)return
    const op=button.dataset.mt
    if(op==='guide'||op==='end-guide'){
      tour=op==='guide'&&tour+1<guide.length?tour+1:-1
      tab=tour<0?0:guide[tour][0]
      render()
      const next=root.querySelector('[data-mt="guide"]')
      next.focus({preventScroll:true})
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
        root.querySelector('.mt-panel').animate?.([{opacity:0.6,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:240})
      if(next.getBoundingClientRect().top<40||next.getBoundingClientRect().bottom>innerHeight)
        next.scrollIntoView({block:'center'})
      return
    }
    if(/^\d$/.test(op)){
      tour=-1; tab=Number(op)
      render()
      const current=root.querySelector('[aria-pressed=true]')
      current.focus({preventScroll:true})
      if(current.getBoundingClientRect().top<30)root.scrollIntoView({block:'start'})
    }else if(['yes','no','undo','reset'].includes(op)){
      update(op==='reset'?[]:[...events,{state:{yes:1,no:2,undo:0}[op]}])
      const target=root.querySelector('.mt-change') || root.querySelector('[aria-pressed=true]')
      target.tabIndex=-1
      target.focus({preventScroll:true})
      if(target.getBoundingClientRect().top<0 || target.getBoundingClientRect().bottom>innerHeight) target.scrollIntoView({block:'center'})
    }else if(op.startsWith('pic'))showPhoto(+op.slice(3))
    else if(op==='close')dialog.close()
    else if(op==='prev'||op==='next')showPhoto(picIndex+(op==='next'?1:-1))
    else if(op==='zoom')button.textContent=img.classList.toggle('mt-large')?'Намали':'Увеличи'
    else if(op==='save'){
      button.disabled=true
      button.textContent='Подготвяне…'
      try{
        const photos=await Promise.all(pics.map(async ([src,t,desc])=>{
          const response=await fetch('/images/services/'+src+'.webp')
          if(!response.ok)throw Error()
          const blob=await response.blob()
          const uri=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)})
          return `<figure><img alt="${t}" src="${uri}"><figcaption>${t} · ${desc}</figcaption></figure>`
        }))
        const html=`<!doctype html><html lang="bg"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Metra · ${title}</title><style>body{font:16px/1.5 system-ui;color:#242822;max-width:900px;margin:5% auto;padding:0 3%}table{width:100%;font-size:clamp(10px,2.4vw,16px)}td,th{text-align:right}th:first-child{text-align:left}small{display:block;color:#57564d}.mt-row,td,th{border-bottom:1px solid #ccc;padding:8px 0}p{margin:0}figure{margin:1em 0;break-inside:avoid}img{width:100%;max-height:55vh;object-fit:contain}h2,h3{break-after:avoid}</style><body>METRA / RENOVIVO · ДЕМО<h1>${title}</h1><p>Примерно досие за преглед на ремонта. Не е оферта или работен проект.</p>${technical}<h2>Дейности по ремонта</h2>${explanation}${list}${history}<h2>График</h2>${time}<h2>Дневни отчети</h2>${log}<h2>Примерни детайли за проверка</h2>${photos.join('')}</body></html>`
        const aLink=document.createElement('a')
        const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}))
        aLink.href=url
        aLink.download='Metra-'+a+'m2-demo.html'
        aLink.click()
        setTimeout(()=>URL.revokeObjectURL(url),4000)
        button.textContent='Изтегли отново'
      }catch{button.textContent='Грешка · Опитайте отново'}
      button.disabled=false
    }
  }
}
render()
const book=document.createElement('section')
book.id='project-book'
book.setAttribute('aria-label','Project Book • Една линия')
const topics=[[1,'Корица'],[2,'Задание'],[7,'Изходен план'],[9,'Разпределение'],[11,'3D модел'],[13,'Материали'],[18,'Визуализации'],[20,'Осветление'],[21,'ВиК и ОВК'],[24,'Бюджет'],[26,'График'],[27,'Проверки']]
const sheet=n=>'/project-book/p-'+String(n).padStart(2,'0')+'.webp'
book.innerHTML=`<style>
#project-book{width:92%;max-width:1320px;margin:54px auto;scroll-margin-top:70px;color:#24251f;font:16px/1.5 Onest,Arial,sans-serif}
#project-book .pb-intro{display:grid;grid-template-columns:1fr 1.15fr;align-items:center;gap:5%;padding:5%;background:#f6f5f1;border-radius:22px}
#project-book h2{font:normal clamp(40px,5vw,76px)/1.02 Georgia,serif;letter-spacing:-.045em;margin:24px 0 16px}
#project-book p{font:inherit;margin:12px 0 22px;max-width:44ch}
#project-book small{font-size:11px;letter-spacing:.13em;text-transform:uppercase}
#project-book :is(button,a,select){border-radius:28px;background:white;color:#282924;border:1px solid #deddd6;font:500 14px/1.3 Onest,sans-serif;cursor:pointer;padding:12px 15px;display:inline-block;text-decoration:none;min-height:44px}
#project-book button:disabled{opacity:.42;cursor:default}
#project-book :is(.pb-dark,button:hover:not(:disabled),button[aria-pressed=true]){background:#24251e;color:white}
#project-book .pb-tools{display:flex;flex-wrap:wrap;align-items:center;gap:7px}
#project-book .pb-still{aspect-ratio:1.55;overflow:hidden;border-radius:12px;position:relative}
#project-book .pb-still img{width:100%;height:auto;max-height:none;position:absolute;top:-39%;left:0}
#project-book .pb-topics{margin:20px 0 0}
#project-book dialog{position:fixed;inset:0;padding:0;border:0;width:100%;height:100dvh;max-height:100%;max-width:100%;background:#f3f2ee;color:#262720;margin:auto;overscroll-behavior:contain}
#project-book dialog[open]{display:flex;flex-direction:column}
#project-book dialog .pb-tools{justify-content:center;padding:8px;background:white}
#project-book dialog :is(button,select,a){padding:9px 12px;width:auto;height:auto;min-width:44px;white-space:nowrap;max-width:100%}
#project-book .pb-paper{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:10px}
#project-book .pb-paper img{display:block;max-height:100%;max-width:100%;width:auto;height:auto;margin:auto;box-shadow:0 6px 18px #3a312319;cursor:zoom-in}
#project-book .pb-paper:not(.pb-big){display:grid;place-items:center;grid-template-rows:minmax(0,1fr)}
#project-book .pb-paper.pb-big img{width:1258px;max-height:none;max-width:none;cursor:zoom-out}
#project-book .pb-count{font-variant-numeric:tabular-nums;font-size:14px}
body:has(#project-book dialog[open]){overflow:hidden}
#clientDemo .mt-stage small{white-space:nowrap;font-variant-numeric:tabular-nums}
@media(max-width:740px){#project-book .pb-intro{display:flex;flex-direction:column-reverse;align-items:stretch;gap:20px;padding:17px}#project-book .pb-topics{flex-wrap:nowrap;overflow-x:auto;padding-bottom:8px}#project-book .pb-topics button{white-space:nowrap}#project-book h2{margin:12px 0}#project-book dialog select{max-width:54%}}
@media(prefers-reduced-motion:no-preference){#project-book .pb-paper img{animation:pbIn .22s ease-out}@keyframes pbIn{from{opacity:.6;transform:translateX(6px)}}}
</style>
<div class="pb-intro"><div><small>Renovivo &nbsp; / &nbsp; Project Book &nbsp; 01</small><h2>Една линия</h2><p>Паспорт на проекта · 65 м²</p><p>Как се избира мястото на кухненския остров? Сравнете двата плана, вижте проходите около масата и проследете къде са предвидени осветлението и контактите.</p><div class="pb-tools"><button class="pb-dark" data-page="1">Разгледайте 28 страници →</button><a href="/project-book/one-line.pdf" download>PDF · 2 MB ↓</a></div><p style="font-size:13px;margin:15px 0 0">Самостоятелен демонстрационен проект. Бюджетът и графикът са примерни.</p></div><div class="pb-still"><img loading="lazy" src="${sheet(18)}" alt="Проектна визуализация на кухнята в „Една линия“"></div></div>
<div class="pb-tools pb-topics">${topics.slice(2).map(([n,t])=>`<button data-page="${n}">${t}</button>`).join('')}</div>
<dialog aria-label="Една линия · Project Book"><div class="pb-tools"><select aria-label="Страница">${Array.from({length:28},(_,j)=>`<option value="${j+1}">${j+1} · ${topics.slice().reverse().find(t=>t[0]<=j+1)[1]}</option>`).join('')}</select><button data-read="close">Затвори ×</button></div><div class="pb-paper" tabindex="0"></div><div class="pb-tools"><button data-read="back" aria-label="Предишна страница">←</button><span class="pb-count" aria-live="polite"></span><button data-read="next" aria-label="Следваща страница">→</button><button data-read="zoom">Увеличи</button></div></dialog>`
const slot=document.getElementById('project-book')
if(slot)slot.replaceWith(book)
else root.after(book)
const reader=book.querySelector('dialog'), paper=book.querySelector('.pb-paper'),pick=book.querySelector('select')
let number=1, finger
function showPage(n){
  number=Math.min(28,Math.max(1,n))
  pick.value=String(number)
  reader.querySelector('.pb-count').textContent=number+' / 28'
  reader.querySelector('[data-read=back]').disabled=number===1
  reader.querySelector('[data-read=next]').disabled=number===28
  paper.classList.remove('pb-big')
  reader.querySelector('[data-read=zoom]').textContent='Увеличи'
  const img=new Image()
  img.alt='Една линия · '+pick.selectedOptions[0].text
  img.src=sheet(number)
  img.onerror=()=>{if(img.isConnected)paper.innerHTML='<a href="/project-book/one-line.pdf">Вижте страницата в PDF</a>'}
  paper.replaceChildren(img)
  paper.scrollTo(0,0)
}
book.onclick=e=>{
  const btn=e.target.closest('button')
  if(btn?.dataset.page){reader.showModal();showPage(Number(btn.dataset.page));return}
  const op=btn?.dataset.read
  if(op==='close')reader.close()
  if(op==='next'||op==='back')showPage(number+(op==='next'?1:-1))
  if(op==='zoom'||e.target.matches('.pb-paper img')){
    const big=paper.classList.toggle('pb-big')
    reader.querySelector('[data-read=zoom]').textContent=big?'Намали':'Увеличи'
    if(big)paper.scrollTo((paper.scrollWidth-paper.clientWidth)/2,0)
  }
}
pick.onchange=()=>showPage(Number(pick.value))
reader.onkeydown=e=>{
  if(e.target===pick||paper.classList.contains('pb-big'))return
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();showPage(number+(e.key==='ArrowRight'?1:-1))}
}
paper.ontouchstart=e=>{finger=e.touches.length===1?e.touches[0]:null}
paper.ontouchend=e=>{
  if(!finger||paper.classList.contains('pb-big'))return
  const dx=e.changedTouches[0].clientX-finger.clientX, dy=e.changedTouches[0].clientY-finger.clientY
  if(Math.abs(dx)>Math.max(50,Math.abs(dy)*1.5))showPage(number+(dx<0?1:-1))
  finger=null
}
if(location.hash==='#project-book')book.scrollIntoView()

