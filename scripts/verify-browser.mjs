// Browser gate for the built site. `dist` is served to Chrome under the
// production host name entirely from disk: no request leaves the machine.
// hCaptcha and the mail endpoint are local stubs, so this checks our own form
// logic, not the real CAPTCHA and not real email delivery.
import assert from 'node:assert/strict'
import {existsSync,mkdirSync,readFileSync,statSync} from 'node:fs'
import path from 'node:path'
import puppeteer from 'puppeteer'
import estimateApi from '../api/estimate.js'
const site='https://www.renovivo.bg',dist=path.resolve('dist'),shots=process.env.SHOTS
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.json':'application/json','.ico':'image/x-icon'}
const chrome=process.env.CHROME_PATH||['/usr/bin/google-chrome','/opt/pw-browsers/chromium'].find(existsSync)
const captcha=`window.hcaptcha={o:null,render(id,o){this.o=o;return 0},reset(){},solve(){this.o.callback('stub-token')}};window[new URL(document.currentScript.src).searchParams.get('onload')]()`
// One browser per width: tabs of a shared browser block each other's screenshots.
const browsers=[]
const launch=async()=>{const b=await puppeteer.launch({executablePath:chrome,headless:true,protocolTimeout:30000,args:['--no-sandbox','--disable-dev-shm-usage']});browsers.push(b);return b}
// The real server function, called in this process. `stage` is the Vercel environment it believes it runs in.
let stage='production'
const priceApi=body=>{process.env.VERCEL_ENV=stage;return new Promise(done=>{const res={setHeader(){},status(c){this.code=c;return this},json(b){done([this.code,b])}};estimateApi({method:'POST',headers:{'content-type':'application/json'},body},res)})}
let checks=0;const ok=(value,message)=>{assert.ok(value,message);checks++}
async function open(browser,route,width,answers=[]){
 const page=await browser.newPage(),errors=[],posts=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.setViewport({width,height:800,isMobile:width<800,hasTouch:width<800})
 await (await page.createCDPSession()).send('Emulation.setFocusEmulationEnabled',{enabled:true})
 await page.setRequestInterception(true)
 page.on('request',request=>{
  const url=new URL(request.url())
  if(url.protocol==='data:'||url.protocol==='blob:')return request.continue()
  if(url.hostname==='js.hcaptcha.com')return request.respond({contentType:'text/javascript',body:captcha})
  if(url.origin!==site)return request.abort()
  if(url.pathname==='/api/send-inquiry'){
   if(request.method()==='GET')return request.respond({contentType:'application/json',body:'{"ready":true,"sitekey":"stub"}'})
   posts.push(JSON.parse(request.postData()));const [status,body]=answers.shift()
   return request.respond({status,contentType:'application/json',body:JSON.stringify(body)})
  }
  if(url.pathname==='/api/estimate')return void priceApi(JSON.parse(request.postData())).then(([status,body])=>request.respond({status,contentType:'application/json',body:JSON.stringify(body)}))
  let file=path.join(dist,decodeURIComponent(url.pathname))
  if(!file.startsWith(dist))return request.abort()
  if(existsSync(file)&&statSync(file).isDirectory())file=path.join(file,'index.html')
  if(!existsSync(file))return request.respond({status:404,body:''})
  request.respond({contentType:types[path.extname(file)]||'application/octet-stream',body:readFileSync(file)})
 })
 await page.goto(site+route,{waitUntil:'load'})
 return {page,errors,posts}
}
try{
 if(shots)mkdirSync(shots,{recursive:true})
 await Promise.all([360,390,768,1440].map(async width=>{const browser=await launch();for(const route of ['/','/services','/services/apartment-renovation','/services/finishing-works','/services/windows-doors','/services/interior-design','/portfolio','/mezonet','/kak-rabotim','/portfolio/tristaen-75','/budget','/about','/metra','/investitori','/3d-scanning','/model','/contact','/konsultacia','/blog']){
  const {page,errors}=await open(browser,route,width),at=route+' @'+width
  ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),at+': horizontal overflow '+await page.evaluate(()=>document.documentElement.scrollWidth))
  ok(await page.$$eval('h1',x=>x.length)===1,at+': one H1')
  if(route==='/services/windows-doors'){
   const next=await page.$eval('.wrap.next .more',link=>{
    const box=link.getBoundingClientRect()
    return {href:link.getAttribute('href'),left:box.left,right:box.right,height:box.height}
   })
   ok(next.href==='/services/finishing-works'&&next.left>=0&&next.right<=width&&next.height>=44,at+': next service link fits and remains usable')
  }
  if(shots&&width!==768)await page.screenshot({path:path.join(shots,(route.slice(1).replaceAll('/','-')||'home')+'-'+width+'.png')})
  const menu=await page.$('header .menu')
  if(menu&&width<=768){
   const box=await menu.boundingBox();ok(box&&box.width>=40&&box.height>=40&&box.x+box.width<=width,at+': menu button usable')
   await menu.click()
   ok(await page.evaluate(()=>{const a=document.activeElement,r=a.getBoundingClientRect();return document.querySelector('.menu').getAttribute('aria-expanded')==='true'&&a.closest('#nav')&&r.width>0&&r.height>0}),at+': menu opens and takes focus')
   ok(await page.$$eval('#nav a',links=>links.some(a=>a.getAttribute('href')==='/konsultacia'&&a.getClientRects().length)),at+': enquiry link in menu')
   if(shots&&route==='/'&&width===360)await page.screenshot({path:path.join(shots,'menu-360.png')})
   await page.keyboard.press('Escape')
   ok(await page.evaluate(()=>document.querySelector('.menu').getAttribute('aria-expanded')==='false'&&document.activeElement.matches('.menu')),at+': Escape closes menu')
  }
  ok(!errors.length,at+': '+errors.join());await page.close()
 }}))
 // The example project: opens by itself, turns pages both ways, shows a room and comes back to the plan.
 for(const width of [390,1440]){
  const {page,errors}=await open(await launch(),'/',width),at='book @'+width,now=()=>page.$eval('.bk-sheet',x=>x.dataset.page)
  await page.$eval('.bk-desk',x=>x.scrollIntoView({block:'center',behavior:'instant'}))
  await page.waitForFunction(()=>document.querySelector('.bk-cover').hidden&&document.querySelector('.bk-sheet[data-ready]'))
  ok(await now()==='today',at+': opens on the first page')
  const go=async(selector,name)=>{await page.$eval(selector,x=>x.click());await page.waitForFunction(n=>document.querySelector('.bk-sheet').dataset.page===n&&!document.querySelector('.bk-leaf')&&document.querySelector('.bk-sheet[data-ready]'),{},name)}
  await go('.bk-bar [data-step="1"]','new');await go('.bk-bar [data-step="-1"]','today');await go('[data-go="5"]','home')
  await page.$eval('[data-text=home] [data-pick=kitchen]',x=>x.click())
  await page.waitForFunction(()=>{const i=document.querySelector('.bk-room:not([hidden]) img');return i&&i.complete&&i.naturalWidth>0})
  await page.$eval('.bk-back',x=>x.click());ok(await page.$eval('.bk-room',x=>x.hidden),at+': back to the plan')
  ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),at+': no overflow');ok(!errors.length,at+': '+errors.join());await page.close()
 }
 const browser=await launch(),reference='1a2b3c4d-0000-4000-8000-000000000000',success=[200,{success:true,emailSent:true,reference}]
 const forms={
  '/konsultacia?type=old&goal=turnkey&area=80':{send:'#offer-submit',status:'#offer-result',draft:'#offer-draft',source:'consultation',fill:async p=>{await p.type('[name=name]','Тест');await p.type('[name=phone]','0880000000');await p.$eval('[name=consent]',x=>x.click())}},
  '/contact':{send:'#send',status:'#status',draft:'#draft',source:'contact',fill:async p=>{await p.type('[name=person]','Тест');await p.type('[name=reply]','test@example.com');await p.type('[name=place]','София');await p.type('[name=plan]','Проверка')}},
 }
 for(const [route,f] of Object.entries(forms))for(const [name,answers] of [['accepted',[success]],['captcha retry',[[422,{error:'CAPTCHA'}],success]],['mail refused',[[502,{error:'MAIL_REJECTED',reference}]]]]){
  const at=route+' '+name,{page,errors,posts}=await open(browser,route,390,answers)
  await page.waitForFunction(()=>window.hcaptcha?.o);await f.fill(page)
  ok(await page.$eval(f.send,x=>x.disabled),at+': blocked before CAPTCHA')
  const state=()=>page.$eval(f.status,x=>({state:x.dataset.state,text:x.textContent}))
  const send=async()=>{await page.evaluate(()=>hcaptcha.solve());ok(!await page.$eval(f.send,x=>x.disabled),at+': enabled after CAPTCHA');const n=posts.length;await page.$eval(f.send,x=>x.click());await page.waitForFunction((s)=>/success|error/.test(document.querySelector(s).dataset.state),{},f.status);ok(posts.length===n+1,at+': one request')}
  await send();let r=await state()
  if(name==='captcha retry'){ok(r.state==='error'&&r.text.includes('не е изпратено'),at+': honest refusal');await send();r=await state()}
  if(name==='mail refused'){ok(r.state==='error'&&!await page.$eval(f.draft,x=>x.hidden),at+': error with email fallback')}
  else ok(r.state==='success'&&r.text.includes('1A2B3C4D'),at+': confirmation with reference')
  ok(posts.at(-1).source===f.source&&posts.at(-1).consent===true&&posts.at(-1).message.length<=1000,at+': payload')
  if(route.startsWith('/konsultacia'))ok(posts.at(-1).message.includes('Старо жилище')&&posts.at(-1).message.includes('80'),at+': prefilled context')
  if(shots&&name==='accepted')await page.screenshot({path:path.join(shots,'success-'+f.source+'.png')})
  ok(!errors.length,at+': '+errors.join());await page.close()
 }
 // Calculator: four steps by keyboard and touch, honest result, answers carried to the enquiry.
 const events=p=>p.evaluate(()=>window.dataLayer||[])
 for(const [env,width] of [['production',390],['preview',390],['preview',1440]]){
  stage=env;const at='/budget '+env+' @'+width,{page,errors,posts}=await open(browser,'/budget',width,[success])
  const text=id=>page.$eval(id,x=>x.textContent),click=id=>page.$eval(id,x=>x.click()),shown=id=>page.$eval(id,x=>!!x.getClientRects().length)
  const nextStep=async()=>click('#cx-next'),shot=async name=>{if(shots)await page.screenshot({path:path.join(shots,'calc-'+env+'-'+width+'-'+name+'.png'),fullPage:true})}
  await nextStep();ok((await text('#cx-error')).includes('състоянието'),at+': step 1 needs an answer')
  await page.focus('[name=condition][value=old]');await page.keyboard.press('Space');await shot('1');await page.keyboard.press('Enter')
  ok((await text('#cx-now')).includes('2 от 4'),at+': Enter moves on')
  await nextStep();ok((await text('#cx-error')).includes('20 и 400'),at+': area is required')
  await page.type('#cx-area','0');await nextStep();ok(await shown('#cx-area'),at+': zero area refused');await page.$eval('#cx-area',x=>x.value='')
  await click('[data-area="90"]');ok(await page.$eval('#cx-area',x=>x.value)==='90'&&await page.$eval('#cx-rooms',x=>x.value)==='3',at+': home type fills the numbers')
  await page.$eval('#cx-area',x=>x.value='');await page.type('#cx-area','80');await click('[data-for=cx-baths][data-step="1"]');await shot('2');await nextStep()
  ok((await text('#cx-now')).includes('3 от 4'),at+': step 3');await click('[name=standard][value=medium]');await shot('3');await nextStep()
  await click('[value=cabinets]');await click('[value=heating]');await shot('4');await nextStep()
  await page.waitForFunction(()=>!document.getElementById('cx-result').hidden)
  const range=await text('#cx-range'),result=await text('#cx-result');await shot('result')
  if(env==='production')ok(!/€|EUR/.test(result)&&(await text('#cx-next')).includes('обхвата')&&!await shown('#cx-draft')&&result.includes('Плочки'),at+': scope without any sum')
  else ok(/^от [\d\s]+ до [\d\s]+ €$/.test(range)&&await shown('#cx-draft')&&/Подово отопление\s*уточнява се отделно/.test(result),at+': labelled range '+range)
  ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),at+': no overflow in the result')
  const seen=await events(page);ok(seen.map(e=>e.event).join()==='calculator_start,calculator_complete'&&seen[1].result===(env==='production'?'consultation':'range'),at+': events '+JSON.stringify(seen))
  const href=await page.$eval('#cx-consult',x=>x.href);await page.close()
  if(width===390){
   const c=await open(browser,href.replace(site,''),width,[success]);await c.page.waitForFunction(()=>window.hcaptcha?.o)
   const note=await c.page.$eval('#offer-calculator',x=>x.textContent);ok(note.includes('Старо жилище')&&note.includes('Стандартен')&&!/€/.test(note),at+': answers shown in the form')
   await forms['/konsultacia?type=old&goal=turnkey&area=80'].fill(c.page);await c.page.evaluate(()=>hcaptcha.solve());await c.page.$eval('#offer-submit',x=>x.click())
   await c.page.waitForFunction(()=>document.querySelector('#offer-result').dataset.state==='success')
   ok(['80 м²','Обхват: Стандартен','бани и тоалетни: 2','Подово отопление'].every(t=>c.posts[0].message.includes(t)),at+': answers sent with the enquiry')
   const sent=await events(c.page);ok(sent.map(e=>e.event).join()==='consultation_start,lead_submit_success'&&!/Тест|0880/.test(JSON.stringify(sent)),at+': events without personal data')
   const back=await c.page.$eval('#offer-calculator a',x=>x.getAttribute('href'));await c.page.close()
   const b=await open(browser,back,width);ok(await b.page.$eval('#cx-area',x=>x.value)==='80'&&await b.page.$eval('[value=heating]',x=>x.checked),at+': answers can be changed');await b.page.close()
  }
  ok(!errors.length&&!posts.length,at+': '+errors.join())
 }
 // The masonry light comparison belongs only to the optional Signature detail.
 {const {page,errors}=await open(browser,'/',390);ok(await page.$eval('#signature-wall',el=>!el.open&&el.querySelector('summary').textContent.includes('Signature')&&!!el.querySelector('#lamp')),'Signature comparison collapsed by default')
  await page.click('#signature-wall summary')
  const spread=()=>page.$$eval('[data-wall]',c=>c.map(x=>{const d=x.getContext('2d').getImageData(0,170,480,1).data,v=[];for(let i=0;i<d.length;i+=4)v.push(d[i]);let t=0;for(let i=8;i<v.length;i++)t+=Math.abs(v[i]-v[i-8]);return t}))
  const set=v=>page.$eval('#lamp',(x,v)=>{x.value=v;x.dispatchEvent(new Event('input'))},v).then(()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))))
  await page.$eval('#lamp',x=>x.scrollIntoView());await page.waitForFunction(()=>document.querySelector('[data-wall]').getContext('2d').getImageData(5,5,1,1).data[3]);await set(100);const [wavy,flat]=await spread();await set(0);const [front]=await spread();ok(wavy>flat*2&&wavy>front*2,'light demo '+[wavy,flat,front]);ok((await page.$eval('#lamp',x=>x.getAttribute('aria-valuetext'))).includes('срещу'),'light demo speaks its position');ok(!errors.length,errors.join());await page.close()}
 console.log('Browser gate: '+checks+' checks passed')
}finally{await Promise.all(browsers.map(b=>b.close()))}
