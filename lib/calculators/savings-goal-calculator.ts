import {type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
const i=d/1200;return {values:{'Monthly ₹':Math.max(0,(a-b*(1+i)**c)/(i?Math.expm1(c*Math.log1p(i))/i:c))}}
}
