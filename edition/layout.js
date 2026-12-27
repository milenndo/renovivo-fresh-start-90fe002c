// Display model in metres. X runs left to right, Z from the hearth to the viewer.
// These are paths for illustration, not cable or protection specifications.
export const roomSize={x:9,z:6,h:3.2}
export const sofa=[-3.54,1.03,1.08,3.10], coffee=[-2.03,.96,.53]
export const dining=[2.52,.36,1.13,2.38]
export const chairs=[
 [1.66,-.20,Math.PI/2],[1.66,.92,Math.PI/2],
 [3.38,-.20,-Math.PI/2],[3.38,.92,-Math.PI/2],
 [2.52,-1.10,0],[2.52,1.82,Math.PI]
]
export const hearth=[0,-2.43,2.56,.86]
export const entry=[-2.15,-1.05]
export const points=[
 // Kind, position at the lining, host surface and description
 ['light',[-4.32,1.12,-.87],'left','Ключове при входа'],
 ['light',[-3.57,2.96,-1.40],'ceiling','Луна при библиотеката'],
 ['light',[-1.85,2.96,-1.40],'ceiling','Луна при библиотеката'],
 ['light',[1.85,2.96,-1.40],'ceiling','Луна над шкафа'],
 ['light',[3.57,2.96,-1.40],'ceiling','Луна над шкафа'],
 ['light',[dining[0],2.96,dining[1]],'ceiling','Висяща лампа над масата'],
 ['light',[-3.88,2.57,-2.82],'back','Осветление на библиотеката'],
 ['light',[-4.21,3.02,2.40],'ceiling','Скрито осветление'],
 ['power',[-4.32,.37,-.70],'left','До дивана'],
 ['power',[-4.32,.37,2.77],'left','До дивана'],
 ['power',[1.42,.37,-2.82],'back','До ниския шкаф'],
 ['power',[3.96,.37,-2.82],'back','До прозорците'],
 ['data',[1.66,.37,-2.82],'back','Интернет извод до шкафа']
]
export const colors={light:0xe8931a,power:0xb33429,data:0x007e89}
export const services=['light','power','data']
const switchPoint=points[0][1]
const routes=[]
function line(kind,...vertices){routes.push({kind,vertices})}
// Separate incoming groups over the doorway. The fireplace zone is kept clear.
const L=[-4.39,3.11,-.87],P=[-4.39,3.18,-.70]
line('light',[-4.64,L[1],-1.6],[-4.39,L[1],-1.6],L,[-4.39,switchPoint[1],L[2]],switchPoint)
line('light',L,[-4.01,L[1],L[2]],[-4.01,L[1],-1.4],...[1,2,3,4].map(i=>[points[i][1][0],L[1],-1.40]))
for(const i of [1,2,3,4])line('light',[points[i][1][0],L[1],-1.4],points[i][1])
line('light',[-4.01,L[1],L[2]],[-4.01,L[1],dining[1]],[dining[0],L[1],dining[1]],points[5][1])
line('light',[-3.57,L[1],-1.4],[-3.57,L[1],-2.88],[-3.88,L[1],-2.88],[-3.88,2.57,-2.88],points[6][1])
line('light',[-4.01,L[1],dining[1]],[-4.01,L[1],2.4],[-4.21,L[1],2.4],points[7][1])
line('power',[-4.64,P[1],-1.51],[-4.39,P[1],-1.51],P,[-4.39,P[1],2.77])
for(const i of [8,9]){
 const [,end]=points[i]
 line('power',[-4.39,P[1],end[2]],[-4.39,end[1],end[2]],end)
}
line('power',P,[1.42,P[1],P[2]],[3.96,P[1],P[2]])
for(const i of [10,11]){
 const [,end]=points[i]
 line('power',[end[0],P[1],P[2]],[end[0],P[1],-2.88],[end[0],end[1],-2.88],end)
}
line('data',[-4.64,3.15,-1.86],[1.66,3.15,-1.86],[1.66,3.15,-2.88],[1.66,.37,-2.88],points[12][1])
export {routes}
