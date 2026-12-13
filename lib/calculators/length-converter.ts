import {check,type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
const s=[1,1000,.3048,.0254,1609.344];check(b>=0&&c>=0&&b<s.length&&c<s.length,'Select valid units');return {values:{Converted:a*s[b]/s[c]}}
}
