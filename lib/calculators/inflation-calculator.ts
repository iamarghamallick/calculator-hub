import {type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
return {values:{'Future ₹':a*(1+b/100)**c,'Real ₹':a/(1+b/100)**c}}
}
