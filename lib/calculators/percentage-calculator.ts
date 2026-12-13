import {type Output} from '../core.ts'
export default function run([a,b]:number[]):Output{
return {values:{'Portion':a*b/100,'After adding':b*(1+a/100),'After subtracting':b*(1-a/100)}}
}
