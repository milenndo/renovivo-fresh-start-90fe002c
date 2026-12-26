// Read-only check of the live site after a deployment. It never sends an
// enquiry: probes from both forms are refused before the mail provider is called.
// Exit codes: 0 healthy, 1 needs attention, 2 critical regression (site broken).
import {findPrices} from './public-prices.mjs'
const base=(process.env.SMOKE_BASE||'https://www.renovivo.bg').replace(/\/$/,'')
const expected=(process.env.EXPECT_RELEASE||'').slice(0,12),wait=Number(process.env.WAIT_SECONDS||0)*1000
const pause=ms=>new Promise(r=>setTimeout(r,ms))
const get=(route,init={})=>fetch(base+route,{redirect:'manual',signal:AbortSignal.timeout(20000),...init})
const critical=[],attention=[]
const officeLink='href="mailto:office@renovivo.bg"'
const contactMarkers=['id="request"','id="captcha"','id="email"','id="draft"','src="/edition/inquiry.js"']
const consultationMarkers=['id="offer-form"','id="offer-captcha"','id="offer-fallback"','id="offer-mail"','src="/edition/offer-inquiry.js"']
const enquiryPages={'/contact':contactMarkers,'/konsultacia':consultationMarkers,'/bezplatna-oferta':consultationMarkers}
const status=async()=>{try{return await (await get('/api/send-inquiry')).json()}catch{return {}}}
const post=async body=>{const r=await get('/api/send-inquiry',{method:'POST',headers:{origin:'https://www.renovivo.bg','content-type':'application/json'},body:JSON.stringify(body)});return r.status+' '+(await r.json().catch(()=>({}))).error}
if(expected){
 const end=Date.now()+wait
 while((await status()).release!==expected){if(Date.now()>end){console.error('Release '+expected+' is not live yet');process.exit(1)}await pause(10000)}
 console.log('Live release: '+expected)
}
async function round(){
 critical.length=attention.length=0
 const must={'/':'/konsultacia','/services':'','/services/apartment-renovation':'','/services/finishing-works':'','/portfolio':'','/kak-rabotim':'','/portfolio/tristaen-75':'','/mezonet':'','/budget':'id="estimator"','/contact':'id="request"','/konsultacia':'id="offer-form"','/bezplatna-oferta':'id="offer-form"'}
 const page=async(route,marker)=>{try{
  const r=await get(route),html=await r.text(),canonical=route==='/bezplatna-oferta'?'/konsultacia':route
  if(r.status!==200)return critical.push(route+' HTTP '+r.status)
  if((html.match(/<h1[ >]/g)||[]).length!==1||!html.includes(marker))critical.push(route+' content')
  if(enquiryPages[route]){
   for(const expected of [...enquiryPages[route],officeLink]){
    if(!html.includes(expected))attention.push(route+' missing form or fallback markup: '+expected)
   }
  }
  if(/<meta name="robots" content="[^"]*noindex/.test(html)||/noindex/.test(r.headers.get('x-robots-tag')||''))critical.push(route+' noindex')
  if(!html.includes('rel="canonical" href="https://www.renovivo.bg'+canonical+'"'))attention.push(route+' canonical')
 }catch(e){critical.push(route+' '+e.name)}}
 const redirect=async([from,to])=>{try{const r=await get(from),target=new URL(r.headers.get('location')||'/missing-location',base).pathname;if(![301,308].includes(r.status)||target!==to)(from==='/nov-dizain'?critical:attention).push('redirect '+from+' → '+r.status+' '+target)}catch(e){attention.push(from+' '+e.name)}}
 const asset=async route=>{try{const r=await get(route,{method:'HEAD'});if(r.status!==200)critical.push(route+' HTTP '+r.status)}catch(e){critical.push(route+' '+e.name)}}
 await Promise.all([
  ...Object.entries(must).map(x=>page(...x)),
  ...[['/nov-dizain','/'],['/innovative-coatings','/services/specialized-coatings'],['/services/full-renovation','/services'],['/services/kitchen','/services/custom-furniture']].map(redirect),
  ...['/edition/site.css','/edition/site.js','/edition/inquiry.js','/edition/offer-inquiry.js'].map(asset),
  (async()=>{try{const r=await get('/page-that-does-not-exist');if(r.status!==404)attention.push('missing page HTTP '+r.status)}catch(e){attention.push('404 '+e.name)}})(),
  (async()=>{try{const t=await (await get('/robots.txt')).text();if(!t.includes('Sitemap: https://www.renovivo.bg/sitemap.xml')||/^Disallow: \/\s*$/m.test(t))attention.push('robots.txt')}catch(e){attention.push('robots '+e.name)}})(),
  (async()=>{try{
   const urls=[...(await (await get('/sitemap.xml')).text()).matchAll(/<loc>https:\/\/www\.renovivo\.bg([^<]*)<\/loc>/g)].map(m=>m[1]||'/')
   if(urls.length<50)critical.push('sitemap '+urls.length+' URLs')
   const priced=[]
   const bad=(await Promise.all(urls.map(async u=>{const r=await get(u),html=await r.text();if(findPrices(html).length)priced.push(u);return r.status===200?'':u}))).filter(Boolean)
   if(priced.length)attention.push('pages with a price: '+priced.slice(0,8).join(' '))
   if(bad.length)(bad.length>5?critical:attention).push('sitemap not 200: '+bad.slice(0,8).join(' '))
   console.log('Sitemap: '+(urls.length-bad.length)+'/'+urls.length+' URLs return 200, '+priced.length+' show a price')
  }catch(e){attention.push('sitemap '+e.name)}})(),
  (async()=>{try{
   const s=await status()
   if(s.ready!==true||typeof s.sitekey!=='string'||!s.sitekey.trim()){
    attention.push('mail or CAPTCHA configuration is not ready')
    return
   }
   for(const source of ['contact','consultation']){
    const probe={source,name:'Smoke check',phone:'',email:'smoke@example.com',message:'Automated refusal probe',consent:true,captcha_token:''}
    const none=await post(probe)
    if(none!=='400 INVALID_DATA')(none.startsWith('200')?critical:attention).push(source+' no CAPTCHA → '+none)
    const fake=await post({...probe,captcha_token:'invalid'})
    if(fake!=='422 CAPTCHA')(fake.startsWith('200')?critical:attention).push(source+' invalid CAPTCHA → '+fake)
    console.log('Enquiry API ('+source+'): no CAPTCHA → '+none+', invalid CAPTCHA → '+fake)
   }
  }catch(e){attention.push('enquiry API '+e.name)}})(),
 ])
}
await round()
// A critical verdict must survive a second look, so a network blip never rolls back.
if(critical.length){console.error('Critical, checking again: '+critical.join(' | '));await pause(30000);await round()}
for(const x of critical)console.error('CRITICAL '+x)
for(const x of attention)console.error('ATTENTION '+x)
if(critical.length)process.exit(2)
if(attention.length)process.exit(1)
console.log('Production is healthy: '+base)
