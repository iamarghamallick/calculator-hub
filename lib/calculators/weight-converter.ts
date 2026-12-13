import {check,type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
const s=[1,.001,.45359237,.028349523125];check(b>=0&&c>=0&&b<s.length&&c<s.length,'Select valid units');return {values:{Converted:a*s[b]/s[c]}}
}
