import {type Output} from '../core.ts'
export default function run([a,b]:number[]):Output{
return {values:{'Original ₹':a/(1-b/100)}}
}
