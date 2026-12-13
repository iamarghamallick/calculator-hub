import {type Output} from '../core.ts'
export default function run([a,b]:number[]):Output{
return {values:{'Total ₹':a*Math.ceil(b/2),'Savings ₹':a*Math.floor(b/2),'Each ₹':a*Math.ceil(b/2)/b}}
}
