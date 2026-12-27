import {services} from "./service-data"
import {chapters} from "./content"
const colors:Record<string,string[]>={microcement:["#b5aaa0","#c8b49a","#858783"],terrazzo:["#ddd4c6","#aaa79b","#928477"],"stone-carpet":["#d2ba92","#a29b8c","#77746d"],"flake-floor":["#a8a6a2","#777a78","#d1c7b9"],"decorative-plaster":["#d5c7b8","#a99b8a","#9a8b7b"]}
const table=[
 ["microcement","Стени, под, баня","2–4 мм","Гладка","Мек препарат, нов лак при износване"],
 ["terrazzo","Под, стълби, плот","6 мм и повече","Гладка, полирана","Мек препарат, импрегниране"],
 ["stone-carpet","Тераса, вход, стъпала","Според системата","Грапава","Измиване с вода"],
 ["flake-floor","Гараж, мазе, пералня","2–3 мм","Леко грапава","Измиване с вода и мек препарат"],
 ["decorative-plaster","Сухи стени","Под 2 мм","Гладка или релефна","Суха или леко влажна кърпа"]
]
export const isCoating=(id:string)=>id in colors
const nameOf=(id:string)=>chapters.find(c=>c[0]===id)![3]
export function Coatings(){
 return <section className="wrap cp" id="specialized-coatings"><h2>Пет покрития <em>едно до друго.</em></h2><p>Изберете според мястото, а после според вида. За всяко ще намерите слоевете, етапите, поддръжката и какво получавате накрая.</p>
  <div className="cp-grid">{Object.keys(colors).map(id=>{const p=services[id].pictures[0],c=chapters.find(x=>x[0]===id)!;return <a key={id} href={"/services/"+id}><figure><img src={p.src} alt={p.alt} loading="lazy" decoding="async"/><figcaption>{p.note?"Концептуален проект":"Илюстрация"}</figcaption></figure><h3>{c[3]}</h3><p>{c[4]}</p></a>})}</div>
  <div className="cp-table" role="region" aria-label="Сравнение на покритията" tabIndex={0}><table><thead><tr><th scope="col">Покритие</th><th scope="col">Къде</th><th scope="col">Дебелина</th><th scope="col">Повърхност</th><th scope="col">Поддръжка</th></tr></thead><tbody>{table.map(([id,...cells])=><tr key={id}><th scope="row"><a href={"/services/"+id}>{nameOf(id)}</a></th>{cells.map((x,i)=><td key={i}>{x}</td>)}</tr>)}</tbody></table></div>
  <p>Нито едно от тях не замества хидроизолацията и не изправя крива основа. Цветът се избира по мостра в самото помещение.</p></section>
}
/** Colour chips and, for the flake floor, a photograph of a real floor by another contractor. */
export function CoatingExtra({id}:{id:string}){
 return <section className="sv-row"><h2>Цвят <em>и мостра.</em></h2><div><div className="ril-samples">{colors[id].map((color,i)=><span key={color} className="ril-sample" role="img" style={{background:color}} aria-label={"Примерен цвят "+(i+1)}/>)}</div>
  <p>Цветовете на екрана са ориентир. Избирате по истинска мостра, която гледате в помещението на дневна и на вечерна светлина.</p>
  {id==="flake-floor"&&<><figure style={{margin:"24px 0",aspectRatio:"auto",background:"none",maxWidth:560}}><img src="/images/services/flake-acabashi.webp" width="560" height="560" loading="lazy" decoding="async" style={{width:"100%",height:"auto"}} alt="Цветни люспи отблизо в готов смолен под в Лондон"/><figcaption style={{fontSize:13,lineHeight:1.55,position:"static",color:"inherit",background:"none",letterSpacing:"normal",textTransform:"none",padding:"10px 0"}}>Готов под в медицински център в Лондон. Не е изпълнен от нас. <a href="https://commons.wikimedia.org/wiki/File:Flake_epoxy_flooring_medical_centre_Haringey_London_England.jpg">Снимка © Acabashi</a>. Умалена версия WebP, достъпна при същия лиценз <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, без гаранции.</figcaption></figure>
  <p>Вижте как се полага: <a href="https://videos.belzona.com/belzona_video/how-to-install-a-full-broadcast-flake-floor-with-belzona/">видео от производителя Belzona</a>.</p></>}</div></section>
}
