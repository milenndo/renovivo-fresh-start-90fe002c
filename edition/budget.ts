import {estimate} from "../src/lib/estimate"

export const standards=["Базов","Стандарт","Signature"]
export const standardNotes=[
 "материали от среден до висок клас, стандартни подови настилки, бани без специфични детайли, стандартни ключове и осветителни тела.",
 "по-висок клас настилки и по-прецизни довършителни работи, бани с ниши, скрито осветление и скрити корнизи.",
 "индивидуален проект и решение за всяка част от дома, от функциите до последния детайл. Прецизно изравнени повърхности, скрити детайли, магнитно осветление, настилки от най-висок клас и бани с вградени смесители и ниши."
]
export const works=[
 {id:"new",label:"Довършване на ново жилище",included:"ток и вода според новото разпределение, шпакловка и боя, подови настилки, бани с плочки и санитария, интериорни врати, ключове, контакти и осветителни тела."},
 {id:"full",label:"Основен ремонт",included:"демонтаж и извозване, нови ток и вода, изравняване, шпакловка и боя, подови настилки, бани с плочки и санитария, интериорни врати, ключове, контакти и осветителни тела."}
] as const
export const never="дограма, отопление и климатици."
// Furniture and appliances are separate items, each with its own sum.
export const extras=[
 {legend:"Мебели",items:[{id:"cabinets",label:"Кухня и гардероби по поръчка"},{id:"loose",label:"Диван, маси, столове и легла"}]},
 {legend:"Електроуреди",items:[{id:"appliances",label:"Кухненски уреди, пералня и сушилня"}]}
]
export const items=extras.flatMap(x=>x.items)
export const defaults=[[],["cabinets"],["cabinets"]]

export const bathCounts=[1,2,3]
const areas=[20,30,40,50,65,80,100,120,150,200,250,300]
type Sum=[number,number]
// Built-in furniture: owner's price per metre, December 2026. The rest: Bulgarian shop prices, December 2026.
const metres=(area:number)=>area/8,bedrooms=(area:number)=>Math.min(5,Math.max(1,Math.round(area/35)))
const living:Sum[]=[[950,1450],[2000,3200],[5000,9000]],bedroom:Sum[]=[[500,800],[800,1300],[1500,2500]],appliances:Sum[]=[[1800,2500],[2600,3600],[6000,9000]]
const extra:Record<string,(area:number,tier:number)=>Sum>={
 cabinets:area=>[metres(area)*1000,metres(area)*1200],
 loose:(area,tier)=>[0,1].map(k=>living[tier][k]+bedrooms(area)*bedroom[tier][k]) as Sum,
 appliances:(_,tier)=>appliances[tier]
}
// Only totals reach the page. The unit prices stay here and in the price list.
export const table={areas,
 sums:Object.fromEntries(works.map(w=>[w.id,standards.map((_,tier)=>bathCounts.map(baths=>areas.map(area=>{const e=estimate({area,baths},w.id,tier as 0|1|2);return [e.low,e.high] as Sum})))])) as Record<string,Sum[][][]>,
 extra:Object.fromEntries(items.map(x=>[x.id,standards.map((_,tier)=>areas.map(area=>extra[x.id](area,tier)))])) as Record<string,Sum[][]>}
export function between(row:Sum[],area:number):Sum{
 const i=Math.max(1,areas.findIndex(a=>a>=area)),t=(area-areas[i-1])/(areas[i]-areas[i-1])
 return [0,1].map(k=>Math.round((row[i-1][k]+(row[i][k]-row[i-1][k])*t)/500)*500) as Sum
}
export function lines(area:number,work:string,tier:number,baths=1,chosen:string[]=[]){
 return [between(table.sums[work][tier][baths-1],area),...items.map(x=>chosen.includes(x.id)?between(table.extra[x.id][tier],area):null)]
}
export const total=(rows:(Sum|null)[])=>rows.reduce<Sum>((s,r)=>r?[s[0]+r[0],s[1]+r[1]]:s,[0,0])
const number=(n:number)=>new Intl.NumberFormat("fr-FR").format(n)
export const money=([low,high]:Sum)=>"от "+number(low)+" до "+number(high)+" €"
