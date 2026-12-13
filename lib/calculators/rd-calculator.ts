import {type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
const i=(1+c/400)**(1/3)-1;return {values:{'Maturity ₹':i?a*(1+i)*Math.expm1(b*Math.log1p(i))/i:a*b}}
}
