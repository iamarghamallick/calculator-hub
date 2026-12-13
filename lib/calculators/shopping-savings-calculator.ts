import {type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
return {values:{'Saved ₹':(a-b)*c+d}}
}
