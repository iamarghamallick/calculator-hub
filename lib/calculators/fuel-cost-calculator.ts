import {type Output} from '../core.ts'
export default function run([a,b,c,d,e]:number[]):Output{
return {values:{'Total ₹':a/b*c*d,'Litres':a/b*d,'Each ₹':a/b*c*d/e}}
}
