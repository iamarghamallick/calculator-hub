import {check,type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
check(a<=b);const n=Math.max(0,Math.ceil((b+c)*d/100-a));return {values:{Required:n},note:n>c?'Target exceeds available marks':'Within reach'}
}
