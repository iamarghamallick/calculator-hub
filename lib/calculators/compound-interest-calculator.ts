import {type Output} from '../core.ts'
export default function run([a,b,c,d,e]:number[]):Output{
const x=a*(1+b/(100*d))**(c*d);return {values:{'Maturity ₹':x,'Real value ₹':x/(1+e/100)**c,'Interest ₹':x-a}}
}
