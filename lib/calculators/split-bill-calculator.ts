import {check,type Output} from '../core.ts'
export default function run([a,b,c,d,e,f,g]:number[]):Output{
const sum=Math.round(100*b)+Math.round(100*c)+Math.round(100*d),w=a?[e,f,g]:[1,1,1],s=w.reduce((n,x)=>n+x,0);check(s>0,'Enter positive shares')
const shares=w.map(x=>Math.floor(sum*x/s));shares[w.indexOf(Math.max(...w))]+=sum-shares.reduce((n,x)=>n+x,0)
const bal=[b,c,d].map((x,i)=>Math.round(100*x)-shares[i]),notes:string[]=[]
bal.forEach((v,i)=>bal.forEach((u,j)=>{const n=Math.min(-bal[i],bal[j]);if(n>0){bal[i]+=n;bal[j]-=n;notes.push('ABC'[i]+' pays '+'ABC'[j]+' ₹'+(n/100).toFixed(2))}}))
return {values:{'Total ₹':sum/100,'A owes share ₹':shares[0]/100,'B share ₹':shares[1]/100,'C share ₹':shares[2]/100},note:notes.join(' · ')||'Settled'}
}
