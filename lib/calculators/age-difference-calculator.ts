import {type Output} from '../core.ts'
export default function run([a,b]:number[]):Output{
const x=new Date(Math.min(a,b)*86400000),y=new Date(Math.max(a,b)*86400000)
 return {values:{Years:y.getUTCFullYear()-x.getUTCFullYear()-Number(y.getUTCMonth()*32+y.getUTCDate()<x.getUTCMonth()*32+x.getUTCDate()),Days:Math.abs(a-b)}}
}
