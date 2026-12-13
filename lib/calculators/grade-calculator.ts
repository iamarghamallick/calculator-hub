import {check,type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
check(a<=b,'Score exceeds maximum');const p=100*a/b;return {values:{'Score %':p},note:p<c?'F · Fail':'Pass · '+(p>=90?'A+':p>=80?'A':p>=70?'B':p>=60?'C':'D')}
}
