import {type Output} from '../core.ts'
export default function run([a,b]:number[]):Output{
return {values:{'New ₹':a*(1+b/100),'Monthly change ₹':a*b/1200}}
}
