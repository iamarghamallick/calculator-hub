import {check,type Output} from '../core.ts'
export default function run([a,b,c,d,e,f,g]:number[]):Output{
check(c>=b,'Second limit below first');return {values:{'Bill ₹':Math.min(a,b)*d+Math.max(0,Math.min(a,c)-b)*e+Math.max(0,a-c)*f+g}}
}
