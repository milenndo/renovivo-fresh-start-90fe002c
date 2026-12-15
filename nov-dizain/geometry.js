// Metres, origin at the inside back left corner. Shared by SVG and WebGL.
export const layers=['Бетон','Профили','Трасета','Плоскости','Покрития','Под']
const dark='#303c40',steel='#849297',oak='#bc8655', glass='#bfdae1'
export function parts(stage,focus=-1){
 const out=[], exploded=stage===8
 let group=0,axis='base'
 function box(x,y,z,w,h,d,c){
   if(group>stage || (exploded && group>5))return
   if(exploded){
     if(axis!=='base'){x+=(group-2)*.62; z+=(group-2)*.62; y+=(4-group)*.25}
     if(axis==='base')y+=group===5?-.95:0
   }
   out.push({x,y,z,w,h,d,c,group,faded:exploded&&focus>=0&&focus!==group})
 }
 box(-.15,-.21,-.15,5.15,.21,4.15,'#a3aaa9')
 const wall=(g,t,color)=>{
   group=g
   const a=[-.15,0, .04,.081,.102][g]
   axis='side'
   box(a,0,0,t,2.7,2.3,color)
   box(a,2.1,2.3,t,.6,1,color)
   box(a,0,3.3,t,2.7,.7,color)
   axis='front'
   box(0,0,a,1.5,2.7,t,color)
   box(1.5,0,a,2.4,.65,t,color)
   box(1.5,2.4,a,2.4,.3,t,color)
   box(3.9,0,a,1.1,2.7,t,color)
 }
 wall(0,.15,'#b5b9b8')
 if(!exploded){
  box(1.5,.65,.01,2.4,1.75,.025,glass)
  for(const x of [1.5,2.67,3.84])box(x,.65,.03,.06,1.75,.09,dark)
  for(const y of [.65,2.34])box(1.5,y,.03,2.4,.06,.09,dark)
  box(1.45,.62,.03,2.5,.045,.22,'#ece8df')
 }
 group=1
 if(stage<4||exploded){
  axis='side'
  for(const z of [.12,.65,1.2,1.75,2.24,3.3,3.94])box(0,0,z,.075,2.7,.05,steel)
  axis='front'
  for(const x of [.1,.55,1,1.44,2,2.6,3.2,3.9,4.43,4.94]){
   const win=x>1.45&&x<3.9
   box(x,0,0,.05,win?.65:2.7,.075,steel)
   if(win)box(x,2.4,0,.05,.3,.075,steel)
  }
  for(const y of [0,2.64]){
   box(0,y,0,5,.06,.075,steel)
   axis='side'
   box(0,y,0,.075,.06,2.3,steel)
   box(0,y,3.3,.075,.06,.7,steel)
   axis='front'
  }
  if(!exploded)for(let i=.35;i<5;i+=.65)box(i,2.62,0,.05,.05,4,steel)
  group=2
  for(const [y,c] of [[.23,'#007cae'],[.32,'#de4818']]){
    box(.32,y,.077,4.25,.034,.034,c)
    box(4.54,y,.077,.034,1.25-y,.034,c)
    axis='side'
    box(.08,y,.32,.034,.034,1.55,c)
    box(.08,y,1.84,.034,1.1-y,.034,c)
    axis='front'
  }
  box(.38,.35,.08,.04,2.31,.04,'#ff912a')
  if(!exploded)box(.38,2.67,.08,.04,.04,3.45,'#ff912a')
 }
 wall(3,.02,'#deded2')
 if(stage===3){
   for(const x of [1.18,2.38,3.58,4.78])box(x,0,.102,.008,x<1.5||x>3.9?2.7:.65,.005,steel)
   for(const z of [1.2,2.28,3.32])box(.103,0,z,.004,2.7,.009,steel)
   for(let z=0;z<2;z+=1)box(0,2.59,z,5,.03,.95,'#dfdfd6')
 }
 wall(4,.011,stage===7?'#fff0d6':'#f6f5ee')
 group=5
 axis='base'
 for(let i=0;i<20;i++){
   const cut=1.1+(i*7%13)*.23
   box(.12,.001,i*.2,cut,.04,.198,['#dbb78b','#e2c29c','#d5ac80'][i%3])
   box(.125+cut,.001,i*.2,4.875-cut,.04,.198,['#e7c89e','#d4ad83','#dbb78b'][i%3])
 }
 group=6
 if(stage===6||stage===7){
   // Door, wall battens, illuminated rail
   box(.04,0,2.3,.08,2.1,1,oak)
   box(.125,1,3.06,.08,.04,.18,dark)
   for(let i=0;i<15;i++)box(.115,.05,.2+i*.098,.055,2.65,.079,oak)
   box(.17,2.43,.2,.04,.035,1.45,'#ffbd50')
   box(4,.32,.12,.92,.3,.36,oak)
   for(const x of [4.1,4.33,4.56])box(x,.62,.2,.12,.24,.14,dark)
   box(1.15,.046,1.34,2.95,.016,2.15,'#e6e1d6')
   // Low sofa
   box(.39,.11,.48,2.87,.29,.97,'#64706a')
   box(.39,.37,.45,2.87,.51,.22,'#839084')
   for(const x of [.39,3.05])box(x,.34,.55,.21,.33,.94,'#778478')
   for(let i=0;i<3;i++){
    box(.61+i*.81,.38,.7,.79,.16,.76,'#a9b5a2')
    box(.61+i*.81,.53,.67,.79,.41,.19,'#9dac99')
   }
   box(.75,.55,.88,.4,.32,.16,'#e9dfc9')
   box(2.54,.55,.87,.38,.35,.17,'#b95327')
   for(const x of [1.9,3.08])box(x,.06,2.01,.066,.32,.68,dark)
   box(1.75,.38,1.95,1.58,.075,.81,oak)
   box(2.58,.46,2.22,.44,.04,.3,'#fdfbf1')
   box(2.59,.5,2.21,.4,.025,.28,dark)
   box(4.13,.05,1.04,.42,.04,.42,dark)
   box(4.31,.09,1.22,.035,1.52,.035,dark)
   box(4.05,1.55,.97,.56,.34,.56,stage===7?'#ffbf57':'#eee7ce')
   if(stage===7){
    group=7
    box(1.96,.464,2.25,.42,.026,.046,'#f4b032')
    box(2.31,.46,2.25,.04,.03,.1,oak)
    box(1.9,.46,2.21,.13,.03,.13,oak)
   }
 }
 return out
}
