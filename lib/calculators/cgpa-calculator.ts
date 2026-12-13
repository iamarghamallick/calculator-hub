import {check,type Output} from '../core.ts'
export default function run([a,b,c,d,e,f,g]:number[]):Output{
check(b+d+f>0,'Enter at least one credit');const x=(a*b+c*d+e*f)/(b+d+f);return {values:{CGPA:x,'Estimated %':x*g}}
}
