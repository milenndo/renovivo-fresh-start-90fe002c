// Compares model quantities with a completed project. A small sample never
// earns the word "validated": three independent projects are the minimum.
export function compareQuantities(predicted,actual){
 const known=new Map(predicted.map(l=>[l.operation_id,l.quantity])),rows=[];
 for(const [operation_id,value] of Object.entries(actual)){
  const model=known.get(operation_id)??0;
  rows.push({operation_id,model,actual:value,difference:Math.round((model-value)*1000)/1000,relative:value?Math.round((model-value)/value*1000)/1000:null});
 }
 return rows;
}
export const validationStatus=projects=>projects.filter(p=>p.role==='validation').length>=3&&projects.some(p=>p.role==='calibration')?'READY_FOR_REVIEW':'NOT_VALIDATED';
