import {type Output} from '../core.ts'
export default function run([a,b]:number[]):Output{
return {values:{'Change %':100*(b-a)/a,'Difference':b-a}}
}
