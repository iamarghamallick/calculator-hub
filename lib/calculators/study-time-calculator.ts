import {type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
return {values:{'Minutes per day':a*b*(1+d/100)/c}}
}
