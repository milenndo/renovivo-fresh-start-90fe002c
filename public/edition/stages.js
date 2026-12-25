// „От голи стени до дом“: one room, six photographs from the same spot.
// The slider position decides which two are visible and where the edge between them runs.
const range=document.getElementById('stage'),list=[...document.querySelectorAll('[data-stages] li')],shots=[...document.querySelectorAll('.hm-room img')]
let run=0
function draw(){
 const v=Number(range.value),n=Math.min(shots.length-1,Math.round(v))
 shots.forEach((img,i)=>{const part=Math.max(0,Math.min(1,v-i+1));img.style.clipPath=i?`inset(0 ${(100-part*100).toFixed(2)}% 0 0)`:'none'})
 list.forEach((li,i)=>li.classList.toggle('on',i===n))
 range.setAttribute('aria-valuetext',list[n].firstChild.textContent)
}
const stop=()=>{cancelAnimationFrame(run);run=0}
function slide(to,time){
 stop()
 const from=Number(range.value),start=performance.now(),ease=t=>t<.5?2*t*t:1-(2-2*t)**2/2
 const step=now=>{const t=Math.min(1,(now-start)/time);range.value=String(from+(to-from)*ease(t));draw();run=t<1?requestAnimationFrame(step):0}
 run=requestAnimationFrame(step)
}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches
range.addEventListener('input',()=>{stop();draw()})
document.querySelectorAll('[data-stage]').forEach((b,i)=>b.onclick=()=>{if(still){range.value=String(i);draw()}else slide(i,700)})
draw()
// It plays once by itself, slowly, and stops at the first touch.
if(!still)new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();if(range.value==='0')slide(5,9000)}},{threshold:.6}).observe(range.closest('.hm-room'))
