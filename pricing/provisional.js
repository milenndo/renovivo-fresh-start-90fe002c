// UNCONFIRMED sums, shown only on preview deployments and never in production.
// The coefficients are src/lib/estimate.ts collapsed per dwelling, so no unit
// rate is repeated here; scripts/pricing.test.mjs fails if the two drift apart.
import {coefficients} from './coefficients.v1.js'
const drivers=(i,doors)=>[i.area,Math.sqrt(i.area),i.rooms,i.baths,doors,1];
const model={
 fresh:{labour:[119.3283,79.535,658.6816,3354.8403,93.3314,2593.458],materials:[79.4841,59.8342,484.9154,4191.4279,458.1723,1142.9183]},
 full:{labour:[213.8474,79.535,729.9526,3879.1919,123.8762,3122.901],materials:[117.6652,59.8342,484.9154,4191.4279,458.1723,1516.2439]}
};
const standard={basic:[.88,.72],medium:[1,1],signature:[1.22,1.85]},SPREAD=[.92,1.14];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),half=n=>Math.round(n/500)*500;
// side 0 is the lower end of the range, side 1 the upper end.
export function works(input,side,{floor=input.extras.includes('nolift')?[4,8][side]:3}={}){
 const {labour,materials}=model[input.condition==='old'?'full':'fresh'],[work,goods]=standard[input.standard];
 const x=drivers(input,Math.max(2,Math.round(input.area/20)));
 let site=1+(floor>3?Math.min(.18,(floor-3)*.03):0)+(input.extras.includes('occupied')?.22:0);
 if(input.area<45)site+=.1;else if(input.area>200)site-=.07;
 const left=input.condition==='partial'?coefficients.partialRemaining[side?2:0]:1;
 return (dot(labour,x)*work*site+dot(materials,x)*goods)*SPREAD[side]*left;
}
// Owner's price per metre for built-in furniture; shop prices for the rest. December 2026, not re-confirmed.
const tier={basic:0,medium:1,signature:2};
const living=[[950,1450],[2000,3200],[5000,9000]],bedroom=[[500,800],[800,1300],[1500,2500]],kitchenSet=[[1800,2500],[2600,3600],[6000,9000]];
const items={
 cabinets:(i,side)=>i.area/8*[1000,1200][side],
 loose:(i,side)=>living[tier[i.standard]][side]+Math.max(1,i.rooms-1)*bedroom[tier[i.standard]][side],
 appliances:(i,side)=>kitchenSet[tier[i.standard]][side]
};
export const pricedExtras=Object.keys(items);
// variants: the concrete homes behind the answers, cheapest first.
export function provisional(variants){
 const span=f=>[half(Math.min(...variants.map(v=>f(v,0)))),half(Math.max(...variants.map(v=>f(v,1))))];
 return {works:span(works),...Object.fromEntries(pricedExtras.filter(k=>variants[0].extras.includes(k)).map(k=>[k,span(items[k])]))};
}
