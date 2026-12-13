import {type Output} from '../core.ts'
export default function run([a,b]:number[]):Output{
return {values:{'Litres':a*b/1000}}
}
