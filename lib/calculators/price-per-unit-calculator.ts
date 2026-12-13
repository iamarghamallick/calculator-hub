import {type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
return {values:{'Price ₹':a*c/b}}
}
