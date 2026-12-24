// Exact decimal arithmetic: values are integers scaled by 1 000 000.
const SCALE=1000000n;
export function dec(value){
 const s=typeof value==='number'?value.toFixed(6):value;
 if(typeof s!=='string'||!/^\d{1,12}(\.\d{1,6})?$/.test(s))throw Error('INVALID_NUMBER');
 const [a,b='']=s.split('.');return BigInt(a)*SCALE+BigInt(b.padEnd(6,'0'));
}
const divide=(a,b)=>(a+b/2n)/b;           // half up, non-negative operands
export const mul=(a,b)=>divide(a*b,SCALE);
export const div=(a,b)=>divide(a*SCALE,b);
export const ceilTo=(a,step)=>step>0n?(a+step-1n)/step*step:a;
export const ONE=SCALE;
export const cents=a=>Number(divide(a,SCALE/100n));   // scaled EUR -> integer eurocents
export const fromCents=c=>BigInt(c)*(SCALE/100n);
