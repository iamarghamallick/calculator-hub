import {type Output} from '../core.ts'
export default function run([a,b,c,d,e,f]:number[]):Output{
let factor=0,paid=0
for(let i=0;i<c*12;i++){const x=(1+d/100)**Math.floor(i/12);paid+=x;factor=(factor+x)*(1+b/1200)}
return {values:{'Corpus ₹':factor*a,'Invested ₹':paid*a,'Real value ₹':factor*a/(1+e/100)**c,'Monthly start for goal ₹':f/factor}}
}
