import {check,type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
check(b+c<=a);return {values:{'Fixed gross monthly ₹':(a-b-c)/12}}
}
