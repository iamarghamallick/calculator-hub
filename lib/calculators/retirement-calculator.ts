import {type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
return {values:{'Goal ₹':12*a*(1+c/100)**b*100/d}}
}
