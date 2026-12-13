import {type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
return {values:{'Interest ₹':a*b*c/100,'Total ₹':a*(1+b*c/100)}}
}
