const root="https://www.renovivo.bg/"
const business={"@id":root+"#organization"}
const website={"@id":root+"#website"}
const city={"@type":"City",name:"София"}
const parents:Record<string,string>={services:"Услуги",portfolio:"Нашата работа",blog:"Журнал"}
function trail(slug:string,title:string){
 const prefix=slug.split("/")[0]
 return [["","Начало"],...(slug.includes("/")?[[prefix,parents[prefix]]]:slug==="mezonet"?[["portfolio",parents.portfolio]]:[]),[slug,slug==="mezonet"?"Мезонет на две нива":title]]
}
export function Trail({slug,title}:{slug:string,title:string}){
 return <div className="trail" role="navigation" aria-label="Път до страницата">{trail(slug,title).map(([path,label])=>path===slug?<span key={path} aria-current="page">{label}</span>:<a key={path} href={"/"+path}>{label}</a>)}</div>
}
type Meta={slug:string,title:string,description:string,photo?:string,created_at?:string,updated_at?:string}
export function Seo({slug,title,description,photo,created_at,updated_at}:Meta){
 const url=root+slug
 const image=new URL(photo||"/edition/sofia.webp",root).href
 const blog=slug.startsWith("blog/")
 const service=!slug||slug==="services"||slug.startsWith("services/")||slug==="3d-scanning"
 const name=title+" | Renovivo"
 const graph:object[]=[
  {"@type":"GeneralContractor",...business,name:"Renovivo",alternateName:"Реновиво",url:root,
   logo:root+"brand/renovivo-b1-horizontal-dark-on-light.png",image:root+"edition/sofia.webp",
   telephone:"+359893712919",email:"office@renovivo.bg",areaServed:city,
   address:{"@type":"PostalAddress",addressLocality:"София",addressCountry:"BG"},
   openingHoursSpecification:{"@type":"OpeningHoursSpecification",dayOfWeek:["Monday","Tuesday","Wednesday","Thursday","Friday"],opens:"08:00",closes:"18:00"},
   sameAs:["https://www.instagram.com/renovivo.bg","https://www.facebook.com/renovivo.bg"]},
  {"@type":"WebSite",...website,name:"Renovivo",url:root,inLanguage:"bg-BG",publisher:business},
  {"@type":slug==="contact"?"ContactPage":slug==="about"?"AboutPage":parents[slug]?"CollectionPage":"WebPage",
   "@id":url+"#page",url,name:title,inLanguage:"bg-BG",description,isPartOf:website,publisher:business,
   breadcrumb:slug?{"@id":url+"#breadcrumb"}:undefined,mainEntity:service||blog?{"@id":url+"#main"}:undefined}
 ]
 if(slug)graph.push({"@type":"BreadcrumbList","@id":url+"#breadcrumb",itemListElement:trail(slug,title).map(([path,name],i)=>({"@type":"ListItem",position:i+1,name,item:root+path}))})
 if(service)graph.push({"@type":"Service","@id":url+"#main",name:title,url,description,image,provider:business,areaServed:city,serviceType:slug==="services"?"Цялостен ремонт":title})
 if(blog)graph.push({"@type":"BlogPosting","@id":url+"#main",mainEntityOfPage:{"@id":url+"#page"},headline:title,description,image,author:business,publisher:business,inLanguage:"bg-BG",datePublished:created_at,dateModified:updated_at})
 return <>
 <title>{name}</title><meta name="description" content={description}/>
 <link rel="canonical" href={url}/><meta name="robots" content="index,follow,max-image-preview:large"/>
 <meta property="og:type" content={blog?"article":"website"}/><meta property="og:locale" content="bg_BG"/><meta property="og:site_name" content="Renovivo"/>
 <meta property="og:title" content={name}/><meta property="og:description" content={description}/><meta property="og:image" content={image}/><meta property="og:url" content={url}/>
 <meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={name}/><meta name="twitter:description" content={description}/><meta name="twitter:image" content={image}/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>
 </>
}
