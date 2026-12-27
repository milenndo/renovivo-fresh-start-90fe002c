// Small shared pieces of the static site.
// The same rule as api/estimate.js: without approved prices the public pages
// promise the scope of the renovation, never a sum the calculator will not show.
export const showsSums=["preview","development"].includes(process.env.VERCEL_ENV||"")||process.env.RENOVIVO_PRICING_PUBLIC==="approved"
export const link=(slug="")=>"/"+slug
export const num=(n:number)=>String(n+1).padStart(2,"0")
export const arrow=<svg className="arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
export const more=(url:string,text:string,cls="more")=><a className={cls} href={link(url)}>{text}{arrow}</a>
export const phone=<a href="tel:+359893712919">+359 89 371 29 19</a>
export const mail=<a href="mailto:office@renovivo.bg">office@renovivo.bg</a>
export const tag=(text:string)=><span className="tag">{text}</span>
// Owner-approved technical illustrations: never presented as finished projects.
const small=new Set(["apartment-renovation","finishing-works","drywall-attic"])
export function photo(src:string,alt:string,cls="",first=false){
 const name=src.match(/^\/images\/services\/([\w-]+)\.webp$/)?.[1]
 return <figure className={cls}><img loading={first?"eager":"lazy"} {...(first?{fetchpriority:"high"}:{})} decoding="async" src={src} srcSet={name&&small.has(name)?`/images/services/${name}-768.webp 768w, /images/services/${name}-1100.webp 1100w, ${src} 1536w`:undefined} sizes={name&&small.has(name)?cls==="cf-photo"?"(max-width:900px) 88vw, 28vw":"(max-width:800px) 90vw, 45vw":undefined} alt={alt}/><figcaption>{/^\/(homes|gallery|studio|edna)\//.test(src)?"Концептуален проект":"Илюстрация"}</figcaption></figure>
}
