import {estimate} from "../src/lib/estimate"

export const standards=["Базов","Среден","Signature"]
export const standardNotes=["добро качество и чист завършен вид, с икономични материали.","повишена прецизност при стени, ъгли и преходи, с по-висок клас материали.","максимална прецизност, индивидуални детайли и материали от най-висок клас."]
export const works=[
 {id:"refresh",label:"Освежаване",included:"защита, шпакловка и боядисване на стени и тавани, почистване.",excluded:"цялостно изравняване на стените, бани, настилки, врати, ток и вода."},
 {id:"new",label:"Довършване на ново жилище",included:"шпакловка и боя, подови настилки, бани с плочки и санитария, интериорни врати, ключове, контакти и осветителни тела.",excluded:"нови трасета за ток и вода, местене на стени."},
 {id:"full",label:"Основен ремонт",included:"демонтаж и извозване, нови ток и вода, изравняване, шпакловка и боя, подови настилки, бани с плочки и санитария, интериорни врати и осветителни тела.",excluded:"дограма, отоплителна система и промяна на носещи стени."}
] as const
export const never="Кухня, мебели, електроуреди и климатици не влизат в никой от видовете."

// Only rounded totals reach the page. The unit prices stay in the price list.
export const bathCounts=[1,2,3]
const areas=[20,30,40,50,65,80,100,120,150,200,250,300]
export const table={areas,sums:Object.fromEntries(works.map(w=>[w.id,standards.map((_,tier)=>bathCounts.map(baths=>areas.map(area=>estimate({area,baths},w.id,tier as 0|1|2).mid)))]))}
export function budget(area:number,work:string,tier:number,baths=1){
 const i=Math.max(1,areas.findIndex(a=>a>=area)),row=table.sums[work][tier][baths-1]
 const sum=row[i-1]+(row[i]-row[i-1])*(area-areas[i-1])/(areas[i]-areas[i-1])
 return "около "+new Intl.NumberFormat("fr-FR").format(Math.round(sum/500)*500)+" €"
}
