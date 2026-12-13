import {type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
const x=(100*c-a*(100-b))/b;return {values:{'Needed %':Math.max(0,x)},note:x>100?'Above 100% required':'Assumes weighted average'}
}
