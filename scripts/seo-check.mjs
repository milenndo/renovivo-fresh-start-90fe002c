/** Checks static Vite output only; no network, credentials or paid dependencies.
 * The renderer produces conventional HTML. This is a targeted token scanner,
 * not a browser or general-purpose HTML parser. Runtime HTTP checks are separate.
 */
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const SITE='https://www.renovivo.bg';
const decode=s=>s.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[0-9a-f]+);/gi,m=>{
  const k=m.slice(1,-1).toLowerCase();
  if(k.startsWith('#')) {const n=k[1]==='x'?parseInt(k.slice(2),16):Number(k.slice(1));return n<=0x10ffff?String.fromCodePoint(n):m}
  return ({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>'})[k]||m;
});
const normalized=s=>decode(s.replace(/<[^>]*>/g,'')).replace(/\s+/g,' ').trim();
const attr=s=>Object.fromEntries([...s.matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+)))?/g)].map(m=>[m[1].toLowerCase(),decode(m[2]??m[3]??m[4]??'')]));
function tags(s,name){return [...s.matchAll(new RegExp('<'+name+'\\b((?:"[^"]*"|\'[^\']*\'|[^"\'>])*)>','gi'))].map(m=>attr(m[1]))}
const stripRaw=s=>s.replace(/<!--[\s\S]*?-->/g,'').replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'');
const read=(dir,file)=>{try{return fs.readFileSync(path.join(dir,file),'utf8')}catch{return null}};
const exists=(dir,file)=>{try{return fs.statSync(path.join(dir,file)).isFile()}catch{return false}};
const fileFor=p=>p==='/'?'index.html':p.replace(/^\//,'').replace(/\/$/,'')+'/index.html';
const safePath=p=>{try {const x=decodeURIComponent(p);return x.startsWith('/')&&!x.split('/').includes('..')&&!x.includes('\\')?x:null}catch{return null}};
const noindex=v=>/(?:^|[\s,])noindex(?:$|[\s,])/i.test(v||'');
const meta=(h,name,key='name')=>tags(h,'meta').filter(a=>a[key]?.toLowerCase()===name).map(a=>a.content||'');
const one=v=>v.length===1&&v[0].trim();
export function inspectDist(dir,{assetCheck=true}={}){
  const issues=[], rows=[], urls=[], seen=new Set(), titles=new Map(), descriptions=new Map();
  const issue=(priority,code,url,detail='')=>issues.push({priority,code,url,detail});
  const sitemap=read(dir,'sitemap.xml');
  if(!sitemap)issue('P0','SITEMAP_MISSING','/sitemap.xml');
  else {
    if(!/<urlset\b[^>]*xmlns=["']http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9["']/.test(sitemap)||!/<\/urlset>\s*$/.test(sitemap))issue('P0','SITEMAP_FORMAT','/sitemap.xml');
    for(const m of sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)){
      const raw=decode(m[1]);let u;try{u=new URL(raw)}catch{issue('P0','SITEMAP_URL',raw);continue}
      const p=safePath(u.pathname);
      if(u.origin!==SITE||u.search||u.hash||!p||raw!==SITE+u.pathname||p!=='/'&&p.endsWith('/')){issue('P0','SITEMAP_URL',raw);continue}
      if(seen.has(raw)){issue('P0','SITEMAP_DUPLICATE',raw);continue}
      seen.add(raw);urls.push({raw,p});
    }
  }
  if(!urls.length)issue('P0','SITEMAP_EMPTY','/sitemap.xml');
  const robots=read(dir,'robots.txt')||'';
  if(!/^[ \t]*sitemap:\s*https:\/\/www\.renovivo\.bg\/sitemap\.xml\s*$/im.test(robots))issue('P0','ROBOTS_SITEMAP','/robots.txt');
  if(/^\s*disallow:\s*\/\s*(?:#.*)?$/im.test(robots))issue('P0','ROBOTS_ROOT_BLOCK','/robots.txt');
  const checkLink=(raw,base,asset=false)=>{
    if(!raw?.trim()||raw.startsWith('#'))return;
    let u;try{u=new URL(raw,base)}catch{issue('P1','INVALID_LINK',base,raw);return}
    if(![SITE,'https://renovivo.bg','http://renovivo.bg','http://www.renovivo.bg'].includes(u.origin))return;
    const p=safePath(u.pathname);if(!p){issue('P1','INVALID_PATH',base,raw);return}
    if(asset){if(assetCheck&&!exists(dir,p.slice(1)))issue('P1','ASSET_MISSING',base,p);return}
    if(/^\/(auth|admin|\.lovable)(\/|$)/.test(p))return;
    if(!seen.has(SITE+p)&&!exists(dir,p.slice(1))&&!exists(dir,fileFor(p)))issue('P1','LINK_TARGET_MISSING',base,p);
    else if(!seen.has(SITE+p)&&exists(dir,fileFor(p)))issue('P1','LINK_NOT_IN_SITEMAP',base,p);
  };
  for(const {raw,p} of urls){
    const src=read(dir,fileFor(p));if(!src){issue('P0','PAGE_MISSING',raw);continue}
    const h=stripRaw(src),head=h.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1]||'';
    const title=[...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map(m=>normalized(m[1]));
    const desc=meta(head,'description');
    const canonical=tags(head,'link').filter(a=>a.rel?.toLowerCase().split(/\s+/).includes('canonical')).map(a=>a.href||'');
    const h1=[...h.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m=>normalized(m[1]));
    if(!one(title))issue('P0','TITLE',raw,JSON.stringify(title));
    if(!one(desc))issue('P1','DESCRIPTION',raw,JSON.stringify(desc));
    if(!one(h1))issue('P1','H1',raw,JSON.stringify(h1));
    if(canonical.length!==1||canonical[0]!==raw)issue('P0','CANONICAL',raw,JSON.stringify(canonical));
    if(meta(head,'robots').some(noindex)||meta(head,'googlebot').some(noindex))issue('P0','NOINDEX_PUBLIC',raw);
    if(!/^bg(?:-|$)/i.test(tags(h,'html')[0]?.lang||''))issue('P1','LANG',raw);
    if(!one(meta(head,'viewport')))issue('P1','VIEWPORT',raw);
    for(const key of ['og:title','og:description','og:image','og:url']){
      const v=meta(head,key,'property');
      if(!one(v))issue('P1','OPEN_GRAPH',raw,key);
      else if(key==='og:url'&&v[0]!==raw)issue('P1','OG_CANONICAL',raw,v[0]);
      else if(key==='og:image')checkLink(v[0],raw,true);
    }
    const schemas=[...src.matchAll(/<script\b((?:"[^"]*"|'[^']*'|[^"'>])*)>([\s\S]*?)<\/script>/gi)].filter(m=>attr(m[1]).type==='application/ld+json');
    if(!schemas.length)issue('P1','SCHEMA_MISSING',raw);
    for(const m of schemas)try{const j=JSON.parse(m[2]);if(!j||typeof j!=='object')throw Error('not an object')}catch(e){issue('P0','JSON_LD_SYNTAX',raw,e.message)}
    for(const [values,map,code] of [[title,titles,'DUPLICATE_TITLE'],[desc,descriptions,'DUPLICATE_DESCRIPTION']]){
      if(one(values)){const k=values[0].replace(/\s+/g,' ').trim().toLowerCase();if(map.has(k))issue('P1',code,raw,map.get(k));else map.set(k,raw)}
    }
    for(const a of tags(h,'a'))checkLink(a.href,raw);
    for(const a of tags(h,'img')){if(!Object.hasOwn(a,'alt'))issue('P1','ALT_MISSING',raw,a.src);checkLink(a.src,raw,true)}
    rows.push({url:raw,title:title[0],h1:h1[0],description:desc[0],canonical:canonical[0]});
  }
  for(const f of ['_app.html','404.html']){
    const s=read(dir,f);
    if(!s||!meta(stripRaw(s),'robots').some(noindex))issue('P0','SERVICE_NOINDEX','/'+f);
  }
  return {pages:rows.length,sitemapUrls:urls.length,blocking:issues.filter(x=>x.priority==='P0').length,warnings:issues.filter(x=>x.priority==='P1').length,issues,rows};
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
  const args=process.argv.slice(2),dir=args.find(x=>!x.startsWith('--'))||'dist';
  const r=inspectDist(dir);
  const out=args.find(x=>x.startsWith('--json='));
  if(out)fs.writeFileSync(out.slice(7),JSON.stringify(r,null,2)+'\n');
  console.log('SEO release gate: '+r.pages+'/'+r.sitemapUrls+' pages, '+r.blocking+' P0, '+r.warnings+' P1');
  for(const i of r.issues)console.log(i.priority,i.code,i.url,i.detail);
  if(r.blocking&&!args.includes('--report-only'))process.exitCode=1;
}
