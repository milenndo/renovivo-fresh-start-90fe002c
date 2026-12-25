// The example project. One sheet holds the plan; its state lives in data-page,
// data-pick and data-dusk and the drawing itself is animated in book.css.
// Turning a page lifts a copy of the old sheet, so the plan never reloads.
for(const album of document.querySelectorAll('[data-book]')){
 const $=s=>album.querySelector(s),all=s=>[...album.querySelectorAll(s)]
 const desk=$('.bk-desk'),sheet=$('.bk-sheet'),cover=$('.bk-cover'),bar=$('.bk-bar'),tabs=all('[data-go]')
 const texts=all('[data-text]'),pages=texts.map(x=>x.dataset.text),names=tabs.map(x=>x.lastChild.textContent)
 const room=$('.bk-room'),photo=room.querySelector('img'),dusk=$('.bk-dusk'),still=matchMedia('(prefers-reduced-motion:reduce)')
 let page=0,busy=false
 const text=()=>texts[page]
 function pick(key){
  sheet.dataset.pick=key
  for(const b of text().querySelectorAll('[data-pick]')){
   const on=b.dataset.pick===key
   b.setAttribute('aria-pressed',String(on));b.closest('li').classList.toggle('on',on)
  }
  for(const g of all('.bk-stage [data-on]'))g.classList.toggle('on',g.dataset.on===key)
  for(const b of all('.bk-pins [data-pick]'))b.classList.toggle('on',b.dataset.pick===key)
  const source=text().querySelector('[data-photo][data-pick="'+key+'"]')
  if(!source)return void(room.hidden=true)
  const pin=$('.bk-pins.for-home [data-pick="'+key+'"]')
  room.style.setProperty('--x',pin.style.left);room.style.setProperty('--y',pin.style.top)
  const file='/homes/'+source.dataset.photo
  photo.srcset=file+'-s.webp 800w, '+file+'.webp 1600w';photo.sizes='(max-width:900px) 100vw, 62vw';photo.src=file+'.webp'
  photo.alt=source.dataset.alt;room.querySelector('p').textContent=source.textContent
  room.hidden=true;void room.offsetWidth;room.hidden=false
 }
 function setDusk(on){sheet.toggleAttribute('data-dusk',on);dusk.setAttribute('aria-pressed',String(on));dusk.lastChild.textContent=on?'Ден':'Вечер'}
 /** Puts the sheet on a page; the drawing waits for settle(). */
 function show(n){
  page=n;sheet.removeAttribute('data-ready');sheet.dataset.page=pages[n]
  texts.forEach((x,i)=>{x.classList.toggle('now',i===n);x.inert=i!==n})
  tabs.forEach((x,i)=>i===n?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'))
  bar.querySelector('p').textContent=(n+1)+' от '+pages.length+' · '+names[n]
  bar.querySelector('[data-step="-1"]').disabled=!n;bar.querySelector('[data-step="1"]').disabled=n===pages.length-1
  desk.style.setProperty('--rest',pages.length-1-n)
  setDusk(false);pick('')
 }
 function settle(){
  busy=false;void sheet.offsetWidth;sheet.setAttribute('data-ready','')
  const first=text().querySelector('[data-pick]')
  if(first&&pages[page]!=='home')pick(first.dataset.pick)
 }
 const copy=()=>{const c=sheet.cloneNode(true);c.classList.add('bk-leaf');c.inert=true;c.setAttribute('aria-hidden','true');return c}
 function go(n){
  if(busy||n===page||n<0||n>=pages.length)return
  opened()
  if(still.matches){show(n);return settle()}
  busy=true
  const next=n>page,old=copy()
  let leaf=old
  desk.append(old);show(n)
  if(!next){leaf=copy();desk.append(leaf)}
  const turn=leaf.animate([{transform:'rotateY(0)',filter:'brightness(1)'},{transform:'rotateY(-70deg)',filter:'brightness(.9)',offset:.5},{transform:'rotateY(-178deg)',filter:'brightness(.96)'}],{duration:820,easing:'cubic-bezier(.45,.05,.3,1)',direction:next?'normal':'reverse',fill:'both'})
  const done=()=>{old.remove();leaf.remove();settle()}
  turn.finished.then(done,done)
 }
 let closed=true
 function opened(){
  if(!closed)return
  closed=false
  if(still.matches)cover.hidden=true
  else{cover.classList.add('open');setTimeout(()=>cover.hidden=true,1500)}
 }
 const open=()=>{if(closed){opened();setTimeout(settle,still.matches?0:900)}}
 show(0)
 for(const x of [$('.bk-tabs'),bar,dusk])x.hidden=false
 album.classList.add('on')
 if(still.matches){closed=false;settle()}
 else{
  cover.hidden=false
  cover.onclick=()=>{open();text().querySelector('h3').focus({preventScroll:true})}
  // The book opens by itself once most of it is on screen.
  new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();setTimeout(open,650)}},{threshold:.55}).observe(desk)
 }
 // Links elsewhere on the page can open the book at once.
 for(const a of document.querySelectorAll('a[href="#proekt"]'))a.addEventListener('click',()=>setTimeout(open,500))
 tabs.forEach((x,i)=>x.onclick=()=>go(i))
 for(const b of all('[data-step]'))b.onclick=()=>go(page+Number(b.dataset.step))
 dusk.onclick=()=>{room.hidden=true;const on=!sheet.hasAttribute('data-dusk');pick('');setDusk(on)}
 room.querySelector('button').onclick=()=>{const last=text().querySelector('[aria-pressed="true"]');pick('');last?.focus({preventScroll:true})}
 sheet.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b&&!busy)pick(b.dataset.pick)})
 album.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!room.hidden)return pick('')
  if(e.key==='ArrowRight')go(page+1);else if(e.key==='ArrowLeft')go(page-1)
 })
 let from=null
 desk.addEventListener('pointerdown',e=>{from=e.pointerType==='touch'?[e.clientX,e.clientY]:null})
 desk.addEventListener('pointerup',e=>{
  if(!from)return
  const x=e.clientX-from[0],y=e.clientY-from[1];from=null
  if(Math.abs(x)>48&&Math.abs(x)>1.6*Math.abs(y))go(page+(x<0?1:-1))
 })
 desk.addEventListener('pointercancel',()=>{from=null})
}
