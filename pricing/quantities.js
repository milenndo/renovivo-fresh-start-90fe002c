// Turns the few facts a client knows into preliminary construction quantities.
// The three scenarios are three coherent homes, not one number with a percentage.
import {coefficients,COEFFICIENTS_VERSION} from './coefficients.v1.js'
import {operations} from './operations.js'
export const scenarios=['low','base','high'];
const round=n=>Math.round(n*1000)/1000;
export function geometry(input,index,table=coefficients){
 const c=Object.fromEntries(Object.entries(table).map(([k,v])=>[k,v[index]]));
 const {area:A,rooms,baths,condition}=input;
 const corridor=A*c.corridorShare,bathFloor=baths*c.bathArea,dry=A-corridor-bathFloor;
 const kitchens=condition==='old'?c.kitchenSeparateOld:c.kitchenSeparateNew,dryRooms=rooms+kitchens;
 const around=(area,k)=>2*(Math.sqrt(area*k)+Math.sqrt(area/k));
 const doors=dryRooms+baths;
 const dryPerimeter=dryRooms*around(dry/dryRooms,c.roomAspect)+2*(corridor/c.corridorWidth+c.corridorWidth);
 const bathPerimeter=baths*around(c.bathArea,1.3);
 // Every internal door is an opening on two sides; a bathroom side is counted with the bathroom.
 const dryDoorSides=dryRooms*2+baths+1;
 return {c,A,rooms,baths,dryRooms,doors,corridor,bathFloor,dryFloor:dry+corridor,
  dryWalls:Math.max(0,dryPerimeter*c.height-dryDoorSides*c.doorArea-dryRooms*c.windowArea),
  bathWalls:Math.max(0,bathPerimeter*c.height-baths*c.doorArea),
  bathPerimeter,baseboard:Math.max(0,dryPerimeter-dryDoorSides*c.doorWidth),
  electric:c.electricPerRoom*rooms+c.electricFixed,plumbing:c.plumbingPerBath*baths+c.plumbingFixed,lights:c.lightsPerRoom*rooms+baths+2};
}
export function quantify(input,index,table=coefficients){
 const g=geometry(input,index,table),{condition,systems}=input;
 const old=condition==='old',partial=condition==='partial';
 // Full replacement only when asked for; "unknown" adds it to the high scenario alone.
 // "new" keeps the building's risers and panel, but every route follows the client's layout.
 const replace=old&&(systems==='replace'||systems==='unknown'&&index===2);
 const state={old,partial,shell:condition==='shell',replace,remaining:partial?g.c.partialRemaining:1,
  moved:kind=>systems==='new'?1:g.c[kind+'Moved'+(old?'Old':partial?'Partial':'Shell')],has:key=>input.extras.includes(key)};
 return operations.filter(op=>!op.derived).map(op=>({operation_id:op.id,wbs:op.wbs,name:op.name,unit:op.unit,quantity:round(op.quantity(g,state)),rule:op.rule,provenance:'MODEL '+COEFFICIENTS_VERSION})).filter(line=>line.quantity>0);
}
