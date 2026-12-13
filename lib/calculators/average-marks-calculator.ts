import {type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
return {values:{'Mean':(a+b+c)/3,'Total':a+b+c}}
}
