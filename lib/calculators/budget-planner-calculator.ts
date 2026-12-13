import {check,type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
check(b+c<=100,'Combined allocation exceeds 100%');return {values:{'Savings ₹':a*(100-b-c)/100,'Needs ₹':a*b/100,'Wants ₹':a*c/100}}
}
