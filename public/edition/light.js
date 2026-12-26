// „Преместете лампата“: the same smooth paint on a wavy and on a flat wall.
// Brightness follows the slope of the surface times the cotangent of the light
// angle, which is why a lamp close to the wall reveals what a frontal one hides.
const lamp=document.getElementById('lamp'),W=480,H=340
const bump=(x,c,w)=>Math.exp(-((x-c)**2)/(2*w*w))
// Smooth plaster on masonry. Each local deviation varies along both axes.
const patches=[[70,96,44,33,.52],[109,178,35,42,-.49],[211,126,56,35,.58],
 [241,225,47,51,-.66],[312,185,34,29,.41],[398,105,42,45,-.58],
 [392,257,58,39,.63],[76,298,54,30,.32],[283,31,37,44,-.38]]
const relief=new Float32Array(W*H)
for(const [cx,cy,rx,ry,h] of patches){
 const col=Float32Array.from({length:W},(_,x)=>bump(x,cx,rx))
 for(let y=0;y<H;y++){
  const scale=h*bump(y,cy,ry)
  for(let x=0;x<W;x++)relief[y*W+x]+=scale*col[x]
 }
}
const wavy=(x,y)=>relief[Math.max(0,Math.min(H-1,y))*W+Math.max(0,Math.min(W-1,x))]
const grain=(x,y)=>.00012*(((Math.imul(x+41,y+17)*2654435761>>>0)%255)/127-1)
const prepare=()=>[...document.querySelectorAll('[data-wall]')].map(canvas=>{
 const context=canvas.getContext('2d'),image=context.createImageData(W,H),slope=new Float32Array(W*H),f=canvas.dataset.wall==='wavy'?wavy:(x,y)=>.095*wavy(x,y)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)slope[y*W+x]=.8*(f(x+1,y)-f(x-1,y))/2+.6*(f(x,y+1)-f(x,y-1))/2+grain(x,y)
 return {context,image,slope}
})
let walls=[],queued=0
function draw(){
 queued=0
 const t=lamp.value/100,angle=(85-82*t)*Math.PI/180,k=1/Math.tan(angle)
 for(const {context,image,slope} of walls){
  const d=image.data
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
   // The lamp sits top left; its light fades across the wall as it gets closer to it.
   const fall=1-.15*t*((x/W+y/H)/2),v=Math.max(.2,Math.min(1.12,(1-slope[i]*k*.53)*fall))
   d[i*4]=238*v;d[i*4+1]=230*v;d[i*4+2]=216*v;d[i*4+3]=255
  }
  context.putImageData(image,0,0)
 }
 lamp.setAttribute('aria-valuetext',t<.34?'срещу стената':t<.67?'под ъгъл':'покрай стената')
}
lamp.addEventListener('input',()=>{if(walls.length&&!queued)queued=requestAnimationFrame(draw)})
// The surfaces are worked out only when the section comes near, so they never slow the first screen.
new IntersectionObserver((entries,observer)=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();walls=prepare();draw()}},{rootMargin:'600px'}).observe(lamp)
