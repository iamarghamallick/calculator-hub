import {type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
return {values:{'Corpus ₹':a*b*(c?(1+c/100)*Math.expm1(b*Math.log1p(c/100))/(b*c/100):1)}}
}
