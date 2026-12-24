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
  if(url.pathname==='/api/estimate'){
   const reply={setHeader(){},status(c){this.code=c;return this},json(b){request.respond({status:this.code,contentType:'application/json',body:JSON.stringify(b)})}}
   return estimateApi({method:request.method(),headers:{...request.headers(),'content-type':'application/json'},body:JSON.parse(request.postData())},reply)
  }
  if(url.pathname==='/api/send-inquiry'){
   if(request.method()==='GET')return request.respond({contentType:'application/json',body:'{"ready":true,"sitekey":"stub"}'})
   posts.push(JSON.parse(request.postData()));const [status,body]=answers.shift()
   return request.respond({status,contentType:'application/json',body:JSON.stringify(body)})
  }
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
 await Promise.all([360,390,768,1440].map(async width=>{const browser=await launch();for(const route of ['/','/services','/services/apartment-renovation','/services/finishing-works','/portfolio','/budget','/contact','/konsultacia','/blog']){
  const {page,errors}=await open(browser,route,width),at=route+' @'+width
  ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),at+': horizontal overflow '+await page.evaluate(()=>document.documentElement.scrollWidth))
  ok(await page.$$eval('h1',x=>x.length)===1,at+': one H1')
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
 // The pricing concept exists only outside production builds.
 if(existsSync(path.join(dist,'kalkulator')))await Promise.all([360,768,1440].map(async width=>{
  const browser=await launch()
  for(const demo of [false,true]){
   const {page,errors,posts}=await open(browser,'/kalkulator'+(demo?'?demo=1':''),width,[success]),at='/kalkulator @'+width
   const snap=async name=>shots&&page.screenshot({path:path.join(shots,'kalkulator-'+name+'-'+width+'.png')})
   const next=()=>page.click('#cx-next'),panel=()=>page.$eval('#calculator fieldset:not([hidden])',x=>x.dataset.panel)
   const fits=async()=>ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),at+': overflow')
   ok(await page.$$eval('#calculator [type=tel],#calculator [type=email]',x=>!x.length),at+': no contact details asked')
   await next();ok(await page.$eval('#cx-error',x=>x.textContent.length>0)&&await panel()==='1',at+': explains missing answer')
   await page.click('[name=condition][value=old]');ok(await page.$eval('#cx-systems',x=>!x.hidden),at+': asks about systems in old homes')
   await page.click('[name=systems][value=unknown]');await fits();if(!demo)await snap('1');await next()
   ok(await panel()==='2'&&await page.evaluate(()=>document.activeElement.tagName==='LEGEND'),at+': step 2 focused')
   await page.type('#cx-area','80');await page.click('[data-for=cx-rooms][data-step="1"]');ok(await page.$eval('#cx-rooms',x=>x.value)==='3',at+': stepper')
   await fits();if(!demo)await snap('2');await next();await page.click('[name=standard][value=medium]');await fits();if(!demo)await snap('3');await next()
   await page.click('[name=extras][value=kitchen]');await fits();if(!demo)await snap('4');await next()
   await page.waitForSelector('#cx-result:not([hidden])');await fits();await snap(demo?'demo':'result')
   const range=await page.$eval('#cx-range',x=>x.textContent)
   ok(demo?/\d.*€/.test(range):!/\d/.test(range),at+': '+range);ok(await page.$eval('#cx-demo',x=>x.hidden)!==demo,at+': demo label')
   const href=await page.$eval('#cx-consult',x=>x.getAttribute('href'));ok(!errors.length,at+': '+errors.join());await page.close()
   if(!demo){const c=await open(browser,href,width,[success]);ok(await c.page.$eval('[name=area]',x=>x.value)==='80'&&await c.page.$eval('#offer-calculator',x=>x.textContent.includes('Среден')&&x.textContent.includes('Кухня')),at+': answers reach the form');if(shots)await(await c.page.$('#offer-calculator')).screenshot({path:path.join(shots,'kalkulator-form-'+width+'.png')});ok(!c.errors.length,c.errors.join());await c.page.close()}
  }
 }))
 console.log('Browser gate: '+checks+' checks passed')
}finally{await Promise.all(browsers.map(b=>b.close()))}
