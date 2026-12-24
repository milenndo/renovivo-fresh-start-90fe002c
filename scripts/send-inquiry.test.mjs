import test from 'node:test'
import assert from 'node:assert/strict'

// Provider calls are replaced with stubs: no network, no real CAPTCHA, no email.
Object.assign(process.env,{RENOVIVO_RESEND_API_KEY:'test-key',HCAPTCHA_SECRET:'test-secret',HCAPTCHA_SITE_KEY:'test-site',VERCEL_GIT_COMMIT_SHA:'0123456789abcdef'})
const {default:handler}=await import('../api/send-inquiry.js')
const valid={source:'consultation',name:'Тест Проверка',phone:'+359 88 000 0000',email:'',message:'Проверка',consent:true,captcha_token:'token'}
async function call({method='POST',headers={},body=valid,captcha={success:true,hostname:'www.renovivo.bg'},mail={status:200,json:{id:'mail-1'}}}={}){
 const calls=[],logs=[],original={fetch:globalThis.fetch,log:console.log,error:console.error}
 globalThis.fetch=async(url,init)=>{calls.push({url:String(url),init});
  if(String(url).includes('hcaptcha')){if(captcha==='down')throw Error('down');return Response.json(captcha)}
  if(String(url).includes('resend')){if(mail==='timeout')throw Error('timeout');return Response.json(mail.json,{status:mail.status})}
  throw Error('Unexpected '+url)}
 console.log=console.error=x=>logs.push(String(x))
 const res={headers:{},setHeader(k,v){this.headers[k]=v},status(c){this.code=c;return this},json(b){this.body=b;return this}}
 try{await handler({method,headers:{origin:'https://www.renovivo.bg','content-type':'application/json','content-length':'200',...headers},body},res)}
 finally{globalThis.fetch=original.fetch;console.log=original.log;console.error=original.error}
 return {code:res.code,body:res.body,calls,logs,mails:calls.filter(c=>c.url.includes('resend'))}
}
test('GET reports readiness and release without secrets',async()=>{
 const r=await call({method:'GET'});assert.deepEqual(r.body,{ready:true,release:'0123456789ab',sitekey:'test-site'})
})
test('success only after CAPTCHA and provider acceptance',async()=>{
 const r=await call();assert.equal(r.code,200);assert.equal(r.body.emailSent,true);assert.match(r.body.reference,/^[0-9a-f-]{36}$/)
 assert.ok(r.calls[0].url.includes('hcaptcha'));assert.equal(r.mails.length,1)
 const mail=JSON.parse(r.mails[0].init.body);assert.deepEqual(mail.to,['office@renovivo.bg']);assert.ok(mail.text.includes(r.body.reference));assert.deepEqual(mail.tags,[{name:'form',value:'consultation'}])
})
test('logs carry no personal data',async()=>{
 for(const mail of [undefined,{status:403,json:{}},'timeout']){const r=await call({mail});const text=r.logs.join();assert.ok(text.includes(r.body.reference));for(const x of ['Тест','88 000','test-key'])assert.ok(!text.includes(x))}
})
for(const [name,options,code,error] of [
 ['foreign origin',{headers:{origin:'https://example.com'}},403,'ORIGIN'],
 ['wrong method',{method:'PUT'},405,'METHOD'],
 ['wrong content type',{headers:{'content-type':'text/plain'}},415,'CONTENT_TYPE'],
 ['oversized body',{headers:{'content-length':'20001'}},413,'SIZE'],
 ['missing CAPTCHA token',{body:{...valid,captcha_token:''}},400,'INVALID_DATA'],
 ['missing consent',{body:{...valid,consent:false}},400,'INVALID_DATA'],
 ['no contact details',{body:{...valid,phone:''}},400,'INVALID_DATA'],
 ['message too long',{body:{...valid,message:'ж'.repeat(1001)}},400,'INVALID_DATA'],
 ['refused CAPTCHA',{captcha:{success:false}},422,'CAPTCHA'],
 ['CAPTCHA from another site',{captcha:{success:true,hostname:'example.com'}},422,'CAPTCHA'],
 ['CAPTCHA provider down',{captcha:'down'},502,'CAPTCHA_UNAVAILABLE'],
])test('no email: '+name,async()=>{const r=await call(options);assert.equal(r.code,code);assert.equal(r.body.error,error);assert.equal(r.mails.length,0)})
test('provider refusal and timeout are never reported as success',async()=>{
 const refused=await call({mail:{status:403,json:{message:'x'}}});assert.equal(refused.code,502);assert.equal(refused.body.success,undefined)
 const unknown=await call({mail:'timeout'});assert.equal(unknown.code,504);assert.equal(unknown.body.success,undefined)
})
