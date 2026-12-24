import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {inspectDist} from './seo-check.mjs';
const root='https://www.renovivo.bg';
function fixture(t,change=(s)=>s,extra=false){
 const d=fs.mkdtempSync(path.join(os.tmpdir(),'seo-'));t.after(()=>fs.rmSync(d,{recursive:true,force:true}));
 const html=(url)=>'<html lang="bg"><head><title>Страница</title><meta name="description" content="Описание"><link rel="canonical" href="'+url+'"><meta name="viewport" content="width=device-width"><meta property="og:title" content="Заглавие"><meta property="og:description" content="Описание"><meta property="og:image" content="/image.webp"><meta property="og:url" content="'+url+'"><script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage"}</script></head><body><main><h1>Заглавие</h1><a href="/">Начало</a><img src="/image.webp" alt=""></main></body></html>';
 fs.writeFileSync(path.join(d,'sitemap.xml'),'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+root+'/</loc></url>'+(extra?'<url><loc>'+root+'/other</loc></url>':'')+'</urlset>');
 fs.writeFileSync(path.join(d,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml\n');
 fs.writeFileSync(path.join(d,'index.html'),change(html(root+'/')));
 for(const f of ['_app.html','404.html'])fs.writeFileSync(path.join(d,f),'<html><meta name="robots" content="noindex"></html>');
 fs.writeFileSync(path.join(d,'image.webp'),'fixture');
 if(extra){fs.mkdirSync(path.join(d,'other'));fs.writeFileSync(path.join(d,'other/index.html'),html(root+'/other'))}
 return d;
}
test('valid output passes',t=>assert.equal(inspectDist(fixture(t)).issues.length,0));
test('canonical mismatch and public noindex block',t=>{const r=inspectDist(fixture(t,s=>s.replace('rel="canonical" href="'+root+'/','rel="canonical" href="https://bad.example/').replace('</head>','<meta name="robots" content="noindex"></head>')));assert.equal(r.blocking,2)});
test('bad JSON-LD blocks',t=>assert.equal(inspectDist(fixture(t,s=>s.replace('{"@context":"https://schema.org","@type":"WebPage"}','{broken'))).blocking,1));
test('missing page blocks',t=>{const d=fixture(t);fs.unlinkSync(path.join(d,'index.html'));assert.equal(inspectDist(d).blocking,1)});
test('duplicate metadata warns',t=>{const r=inspectDist(fixture(t,s=>s,true));assert.equal(r.blocking,0);assert.ok(r.issues.some(i=>i.code==='DUPLICATE_TITLE'));assert.ok(r.issues.some(i=>i.code==='DUPLICATE_DESCRIPTION'))});
test('bad asset and internal link warn, decorative alt allowed',t=>{const r=inspectDist(fixture(t,s=>s.replace('href="/"','href="/missing"').replace('src="/image.webp"','src="/broken.webp"')));assert.ok(r.issues.some(i=>i.code==='ASSET_MISSING'));assert.ok(r.issues.some(i=>i.code==='LINK_TARGET_MISSING'));assert.ok(!r.issues.some(i=>i.code==='ALT_MISSING'))});
test('service indexability blocks',t=>{const d=fixture(t);fs.writeFileSync(path.join(d,'_app.html'),'<html></html>');assert.equal(inspectDist(d).blocking,1)});
test('robots root block fails',t=>{const d=fixture(t);fs.appendFileSync(path.join(d,'robots.txt'),'Disallow: /\n');assert.equal(inspectDist(d).blocking,1)});
