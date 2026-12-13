import {type Output} from '../core.ts'
export default function run([a,b]:number[]):Output{
return {values:{'Offset days':b},note:new Date((a+b)*86400000).toISOString().slice(0,10)}
}
