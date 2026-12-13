import {type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
const base=d?a/(1+b/100):a,t=base*b/100
return {values:{'Gross ₹':base+t,'Base ₹':base,'GST ₹':t,'CGST ₹':c?0:t/2,'SGST ₹':c?0:t/2,'IGST ₹':c?t:0}}
}
