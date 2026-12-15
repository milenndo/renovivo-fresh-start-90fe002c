import assert from 'node:assert/strict'
import {roomSize,sofa,coffee,dining,chairs,hearth,entry,points,routes,services} from './layout.js'
const near=(x,y)=>Math.abs(x-y)<1e-6
const footprints=[sofa,[coffee[0],coffee[1],coffee[2]*2,coffee[2]*2],dining,...chairs.map(([x,z])=>[x,z,.48,.48])]
assert.equal(chairs.length,6)
assert.equal(roomSize.x*roomSize.z,54)
for(const [i,[x,z,w,d]] of footprints.entries()){
 assert(Math.abs(x)-w/2>hearth[2]/2,'keep the fireplace axis clear')
 assert(Math.abs(x)+w/2<4.32&&Math.abs(z)+d/2<2.82)
 for(const [x2,z2,w2,d2] of footprints.slice(i+1)){
  assert(Math.abs(x-x2)>(w+w2)/2||Math.abs(z-z2)>(d+d2)/2,'furniture collision')
 }
}
assert(sofa[1]-sofa[3]/2>entry[1])
assert.equal(points[5][1][0],dining[0])
assert.equal(points[5][1][2],dining[1])
for(const [kind,[x,y,z],host] of points){
 if(host==='left')assert(z+.086<entry[0]||z-.086>entry[1])
 if(host==='left'&&kind==='power')assert(Math.abs(sofa[1]-z)>sofa[3]/2+.086)
 if(host==='back'&&kind!=='light'){
  assert(Math.abs(x-2.78)>1.02+.086,'sideboard blocks outlet')
  assert(x>hearth[2]/2+.086)
 }
 assert(y>0&&y<roomSize.h)
}
// A drawing check, not validation of an electrical design.
for(const kind of services){
 const runs=routes.filter(r=>r.kind===kind).map(r=>r.vertices)
 const reaches=(v,path)=>path.some((a,i)=>{
  if(!i)return false
  const b=path[i-1]
  assert(a.filter((n,j)=>!near(n,b[j])).length===1,'non-orthogonal route')
  return v.every((n,j)=>n>=Math.min(a[j],b[j])&&n<=Math.max(a[j],b[j]))
 })
 const live=runs.filter(r=>r[0][0]<-roomSize.x/2)
 assert.equal(live.length,1)
 for(let pass=0;pass<runs.length;pass++)
  for(const path of runs)if(!live.includes(path)&&live.some(other=>reaches(path[0],other)))live.push(path)
 assert.equal(live.length,runs.length,'disconnected path')
 for(const [k,v,,title] of points.filter(p=>p[0]===kind)){
  assert(live.some(r=>reaches(v,r)),title+' missing endpoint')
 }
 for(const v of live.flat())assert(Math.abs(v[0])>hearth[2]/2||v[2]>-2,'route in chimney zone')
 console.log(kind,live.length,points.filter(p=>p[0]===kind).length)
}
console.log('Verified furniture, passage and routes to all '+points.length+' illustrated points')
