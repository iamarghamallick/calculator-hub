import {check,type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
check(b>=a);return {values:{'km/L':(b-a)/c}}
}
