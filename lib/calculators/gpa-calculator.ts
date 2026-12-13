import {check,type Output} from '../core.ts'
export default function run([a,b,c,d,e]:number[]):Output{
check(a<=e&&c<=e&&b+d>0,'Check grade scale and credits');return {values:{GPA:(a*b+c*d)/(b+d)}}
}
