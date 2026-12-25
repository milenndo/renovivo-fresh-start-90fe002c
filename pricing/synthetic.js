// SYNTHETIC numbers for tests and the labelled preview. Every rate is the same
// round placeholder on purpose, and absurdly high, so it cannot be mistaken for a Renovivo price.
import {operations} from './operations.js'
export function syntheticCatalog(){
 const ok={approval_status:'APPROVED',evidence_status:'VERIFIED_QUOTE',valid_from:'2020-01-01',valid_to:'2099-12-31'};
 const rate=h=>({labour_hours:h,labour_resource:'TEST-LABOUR',materials:[{resource:'TEST-MATERIAL',per_unit:'1',waste:'0.1'}],equipment_net:'0',subcontract_net:'0'});
 return {schema:1,version:'SYNTHETIC',currency:'EUR',valid_to:'2099-12-31',approval:{status:'APPROVED',by:'TEST',date:'2020-01-01'},
  resources:{'TEST-LABOUR':{...ok,type:'labour',net_cost:'100'},'TEST-MATERIAL':{...ok,type:'material',net_cost:'100',nonrecoverable_tax:'0',delivery_cost:'0',pack_size:'5'}},
  operations:Object.fromEntries(operations.map(o=>[o.id,{...ok,standards:{basic:rate('1'),medium:rate('1.5'),signature:rate('2')}}])),
  settings:{tax:{mode:'excluded',rate:'0.2',approval_status:'APPROVED'},target_margin:'0.2',minimum_margin:'0.1',minimum_net_sale:'0',overhead:{basis:'percent_of_direct',value:'0.1'},project_indirect:[{id:'TEST',net:'100'}],risks:[{id:'TEST',impact_net:'1000',probability:{low:'0.1',base:'0.2',high:'0.3'}}]}};
}
