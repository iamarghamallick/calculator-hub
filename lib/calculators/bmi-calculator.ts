import {type Output} from '../core.ts'
export default function run([a,b]:number[]):Output{
const x=a/(b/100)**2;return {values:{BMI:x},note:x<18.5?'Underweight':x<25?'Healthy range':x<30?'Overweight':'Obesity range'}
}
