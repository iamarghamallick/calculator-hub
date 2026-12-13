import {type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
const p=a*(1-b/100)*(1-c/100),q=a*(1-d/100)
return {values:{'A price ₹':p,'B price ₹':q,'A savings ₹':a-p,'Difference ₹':Math.abs(p-q)},note:p===q?'Same price':p<q?'Choose A':'Choose B'}
}
