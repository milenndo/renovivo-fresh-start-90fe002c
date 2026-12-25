// „Преместете лампата“: the same smooth paint on a wavy and on a flat wall.
// Brightness follows the slope of the surface times the cotangent of the light
// angle, which is why a lamp close to the wall reveals what a frontal one hides.
const lamp=document.getElementById('lamp'),W=480,H=340
const bump=(x,c,w)=>Math.exp(-((x-c)**2)/(2*w*w))
const row=(f,n)=>Float32Array.from({length:n+2},(_,i)=>f(i-1))
const seams=row(x=>1.5*bump(x,150,26)+1.25*bump(x,352,24),W),hollowX=row(x=>1.7*bump(x,246,46),W),hollowY=row(y=>bump(y,190,70),H)
// Height in arbitrary units: two filled board joints, a hollow and a slow wave.
const wavy=(x,y)=>seams[x+1]-hollowX[x+1]*hollowY[y+1]+.55*Math.sin(x/61+y/97)+.38*Math.sin(y/43-x/190)
const grain=(x,y)=>.0009*(((x*7919+y*104729)%31)/15-1)
const prepare=()=>[...document.querySelectorAll('[data-wall]')].map(canvas=>{
 const context=canvas.getContext('2d'),image=context.createImageData(W,H),slope=new Float32Array(W*H),f=canvas.dataset.wall==='wavy'?wavy:()=>0
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)slope[y*W+x]=.8*(f(x+1,y)-f(x-1,y))/2+.6*(f(x,y+1)-f(x,y-1))/2+grain(x,y)
 return {context,image,slope}
})
let walls=[],queued=0
function draw(){
 queued=0
 const t=lamp.value/100,angle=(78-74*t)*Math.PI/180,k=1/Math.tan(angle)
 for(const {context,image,slope} of walls){
  const d=image.data
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
   // The lamp sits top left; its light fades across the wall as it gets closer to it.
   const fall=1-.34*t*((x/W+y/H)/2),v=Math.max(.2,Math.min(1.12,(1-slope[i]*k*.72)*fall))
   d[i*4]=238*v;d[i*4+1]=230*v;d[i*4+2]=216*v;d[i*4+3]=255
  }
  context.putImageData(image,0,0)
 }
 lamp.setAttribute('aria-valuetext',t<.34?'срещу стената':t<.67?'под ъгъл':'покрай стената')
}
lamp.addEventListener('input',()=>{if(walls.length&&!queued)queued=requestAnimationFrame(draw)})
// The surfaces are worked out only when the section comes near, so they never slow the first screen.
new IntersectionObserver((entries,observer)=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();walls=prepare();draw()}},{rootMargin:'600px'}).observe(lamp)
