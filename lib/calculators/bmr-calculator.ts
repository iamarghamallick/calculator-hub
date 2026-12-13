import {check,type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
const x=10*a+6.25*b-5*c+(d?-161:5);check(x>0);return {values:{'BMR kcal/day':x}}
}
