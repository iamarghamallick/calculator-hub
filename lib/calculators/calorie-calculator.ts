import {check,type Output} from '../core.ts'
export default function run([a,b,c,d,e]:number[]):Output{
const x=10*a+6.25*b-5*c+(d?-161:5);check(x>0);return {values:{'TDEE kcal/day':x*e,'BMR kcal/day':x}}
}
