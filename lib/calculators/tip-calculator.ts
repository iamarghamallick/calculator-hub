import {type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
return {values:{'Each ₹':a*(1+b/100)/c,'Tip ₹':a*b/100,'Total ₹':a*(1+b/100)}}
}
