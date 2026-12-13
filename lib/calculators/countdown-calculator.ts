import {type Output} from '../core.ts'
export default function run([a,b]:number[]):Output{
return {values:{'Days left':Math.max(0,b-a),Hours:Math.max(0,b-a)*24}}
}
