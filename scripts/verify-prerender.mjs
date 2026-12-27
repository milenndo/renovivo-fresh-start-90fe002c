import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { findPrices } from "./public-prices.mjs";

const dist = resolve("dist");
const sitemap = readFileSync(resolve(dist, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map(m => new URL(m[1]));
const localBlog = new Set([
  "osnoven-remont-apartament-sofia-ceni-2026",
  "remont-banya-stapki-vik-hidroizolatsiya",
  "remont-staro-stroitelstvo-panel-epk-sofia",
  "podgotovka-zhilishte-remont-cheklist",
  "shpaklovka-izravnyavane-steni-kachestvo",
  "kak-da-planirate-remont-step-by-step-2026",
  "mikrociment-moderno-reshenie-steni-podove",
]);
let checked = 0;
const errors = [];
const expectedPortfolio = Array.from({ length: 5 }, (_, index) => `/portfolio/apartment-${String(index + 1).padStart(2, "0")}`);
const portfolioUrls = urls.filter(url => url.pathname.startsWith("/portfolio/"));
if (portfolioUrls.length !== 14 || expectedPortfolio.some(route => !portfolioUrls.some(url => url.pathname === route))) {
  errors.push("Sitemap must include exactly 14 interiors");
}
const portfolioHeadings = new Set();
const paths=new Set(urls.map(url=>url.pathname));
const titlesSeen=new Set(), descriptions=new Set(), linked=new Set();
for (const route of ["/","/model","/dnevna","/kak-rabotim","/mezonet","/portfolio/tristaen-75",...[56,78,96,126,148,185,240,310].map(a=>"/portfolio/apartment-"+a),"/budget","/portfolio/apartment-56","/portfolio/apartment-126","/razhodka","/metra","/privacy","/blog","/about","/portfolio","/contact","/3d-scanning","/services/specialized-coatings","/konsultacia","/services",...Array.from(localBlog,slug=>"/blog/"+slug),..."interior-design apartment-renovation house-renovation finishing-works bathroom drywall-construction custom-furniture windows-doors doors-installation microcement terrazzo flake-floor stone-carpet smart-installations".split(" ").map(slug=>"/services/"+slug)]) {
  if(!paths.has(route))errors.push("Missing "+route);
}
if(paths.size!==urls.length)errors.push("Duplicate URL");
// Known mismatches from the owner's visual review. New images still need human approval.
const rejectedFrames = new Map([
  ["/3d-scanning", /\/images\/services\/drywall-/],
  ["/budget", /\/edition\/M4\.webp/],
  ["/metra", /\/edition\/M1\.webp/],
  ["/blog/ravninnost-i-finish", /drywall-details/],
  ["/blog/zvukoizolacia-na-zhilishte", /drywall-attic/],
  ["/blog/dosie-na-remonta", /drywall-attic/],
  ["/blog/parket-i-granitogres-prehod", /\/edition\/oak\.webp/],
  ["/blog/kak-da-planirate-remont-step-by-step-2026", /\/edition\/M3\.webp/],
]);
// Removed by the owner. Check the actual HTML including srcset, stage data and social cards.
const workerFrames=/\/images\/services\/(?:finishing-works|apartment-renovation|drywall-attic|drywall-details|doors-installation|windows-installation|smart-installations|bathroom-waterproofing)(?:-\d+)?\.webp|\/edition\/oak\.webp/i;
for (const url of urls) {
  if (url.hostname !== "www.renovivo.bg") { errors.push("Unexpected sitemap host: " + url.href); continue; }
  const route = url.pathname === "/" ? "/" : url.pathname.replace(/\/$/, "");

  const file = resolve(dist, route === "/" ? "index.html" : route.slice(1) + "/index.html");
  if (!existsSync(file)) { errors.push(route + ": missing HTML"); continue; }
  const html = readFileSync(file, "utf8");
  if(rejectedFrames.get(route)?.test(html)) errors.push(route + ": unrelated image restored");
  if(["/","/services","/konsultacia","/3d-scanning","/metra"].includes(route)||route.startsWith("/services/")){
    if(workerFrames.test(html)) errors.push(route + ": removed worker photo referenced");
    if(/<img[^>]+\ssrc=""/i.test(html)) errors.push(route + ": empty image src");
  }
  if(route==="/services"){
    const stages=[...html.matchAll(/<details[^>]+data-step-frame="([^"]*)"[^>]*>/g)]
    if(stages.length!==4) errors.push("Missing service stage");
    for(const [tag,src] of stages){
      if(src&&!/data-frame-alt="[^"]+"/.test(tag)) errors.push("Missing process photo description: "+tag);
    }
  }
  const expectedCanonical = "https://www.renovivo.bg" + (route === "/" ? "" : route);
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1] ?? "";
  const titles = [...html.matchAll(/<title\b[^>]*>(.*?)<\/title>/gis)];
  if (canonical.replace(/\/$/, "") !== expectedCanonical) errors.push(route + ": bad canonical " + canonical);
  if (titles.length !== 1) errors.push(route + ": " + titles.length + " titles");
  if (!/<h1(?:\s|>)/i.test(html)) errors.push(route + ": missing h1");
  if(!html.includes('<main id="main">') || html.includes('/nov-dizain') || html.includes('noindex'))errors.push(route+" incorrect template");
  const description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  if (!description || descriptions.has(description) || titlesSeen.has(titles[0]?.[1])) errors.push(route+" invalid or duplicate metadata");
  descriptions.add(description);titlesSeen.add(titles[0]?.[1]);
  if ((html.match(/<h1[ >]/g)||[]).length!==1) errors.push(route+" expected one H1");
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1]||"{}")["@graph"];
  if (!graph?.some(node=>node.url===url.href) || (route!=="/" && !graph?.some(node=>node["@type"]==="BreadcrumbList")))errors.push(route+" structured data");
  const sets=[...html.matchAll(/srcSet="([^"]+)"/gi)].flatMap(m=>m[1].split(",").map(x=>x.trim().split(/\s/)[0]).filter(x=>x.startsWith("/")));
  for(const value of new Set([...[...html.matchAll(/\s(?:href|src)="(\/[^"?#]*)/gi)].map(m=>m[1]),...sets])){
    if(paths.has(value))linked.add(value);
    else if(!existsSync(resolve(dist,value.slice(1))))errors.push(route+" missing "+value);
  }
  if (expectedPortfolio.includes(route)) {
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
    if (!heading || portfolioHeadings.has(heading)) errors.push(route + ": missing or duplicated project heading");
    portfolioHeadings.add(heading);
    if (!html.includes(`/images/portfolio/${route.split("/").at(-1)}/hall.webp`)) errors.push(route + ": missing project-specific hallway image");
  }
  // A link to a section must land on a section that exists.
  for(const [,target,id] of html.matchAll(/\shref="(\/[^"?#]*)?(?:\?[^"#]*)?#([\w-]+)"/gi)){
    const page=resolve(dist,(target||route).slice(1)||".","index.html");
    if(id!=="top"&&existsSync(page)&&!readFileSync(page,"utf8").includes(`id="${id}"`))errors.push(route+" broken section link "+(target||"")+"#"+id);
  }
  checked++;
}
for(const path of paths)if(!linked.has(path))errors.push("Orphan "+path);
// Retired addresses must keep redirecting to a page that exists.
const redirects=JSON.parse(readFileSync(resolve("vercel.json"),"utf8")).redirects;
for(const [source,destination] of [["/nov-dizain","/"],["/edna-linia","/mezonet"],["/innovative-coatings","/services/specialized-coatings"],["/services/full-renovation","/services"],["/services/kitchen","/services/custom-furniture"],["/privacy-policy","/privacy"],["/prices","/budget"],["/services/painting","/services/finishing-works"],["/portfolio/terrazzo-living-room","/services/terrazzo"]]){
  const rule=redirects.find(item=>item.source===source);
  if(!rule||rule.destination!==destination||rule.permanent!==true||!paths.has(destination)||paths.has(source))errors.push("Redirect "+source);
}
const home=readFileSync(resolve(dist,"index.html"),"utf8");
for(const text of ["Цялостни ремонти","довършителни работи",'href="/konsultacia"','href="/portfolio"','href="/budget"','id="uslugi"','id="process"'])if(!home.includes(text))errors.push("Homepage missing "+text);
if(home.includes('id="estimator"'))errors.push("The calculator belongs to /budget, not to the homepage");
if(!readFileSync(resolve(dist,"budget/index.html"),"utf8").includes('id="estimator"'))errors.push("/budget missing calculator");
// The 3D explorer lives on /model since the client-journey release (PR #13).
if(!readFileSync(resolve(dist,"model/index.html"),"utf8").includes('id="explore"'))errors.push("/model missing 3D explorer");
// Owner's decision: no prices anywhere, including scripts, structured data and articles from the CMS.
for(const file of readdirSync(dist,{recursive:true}).filter(f=>/\.(html|js|json|txt|xml|md|svg)$/.test(f))){
  const found=findPrices(readFileSync(resolve(dist,file),"utf8"));
  if(found.length)errors.push(file+" shows a price ("+found.length+"): "+found.slice(0,3).join(" | "));
}
// A PDF or an office file hides its text from the check above, so none is published.
for(const file of readdirSync(dist,{recursive:true}).filter(f=>/\.(pdf|docx?|xlsx?|pptx?|csv|zip)$/i.test(f)&&f!=="guides/renovivo-luxury-renovation-guide.pdf"))errors.push(file+": documents are not published, their text cannot be checked for prices");
if(errors.length){console.error(errors);process.exit(1)}
console.log("Verified "+checked+" pages, metadata, internal links and images.");
