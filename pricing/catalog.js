// Loads the private catalogue from the server environment. The value is
// gzip+base64 JSON, so it never has to touch this public repository.
import {gunzipSync} from 'node:zlib'
let cache={raw:undefined,value:null};
export function loadCatalog(raw=process.env.RENOVIVO_PRICING_CATALOG){
 if(cache.raw===raw)return cache.value;
 let value=null;
 try{if(raw)value=JSON.parse(gunzipSync(Buffer.from(raw,'base64'),{maxOutputLength:2000000}).toString('utf8'))}catch{console.error(JSON.stringify({event:'pricing_catalog_unreadable'}))}
 cache={raw,value};return value;
}
