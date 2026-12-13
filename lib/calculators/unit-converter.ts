import {check,type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
if(b<5&&c<5){const s=[1,1000,.3048,.0254,1609.344];check(b>=0&&c>=0&&b<s.length&&c<s.length,'Select valid units');return {values:{Converted:a*s[b]/s[c]}}}
if(b>=5&&b<9&&c>=5&&c<9){b-=5;c-=5;const s=[1,.001,.45359237,.028349523125];check(b>=0&&c>=0&&b<s.length&&c<s.length,'Select valid units');return {values:{Converted:a*s[b]/s[c]}}}
if(b>=9&&b<12&&c>=9&&c<12){b-=9;c-=9;const s=[1,3.6,1.609344];check(b>=0&&c>=0&&b<s.length&&c<s.length,'Select valid units');return {values:{Converted:a*s[b]/s[c]}}}
check(b>=12&&c>=12,'Choose units of the same kind');b-=12;c-=12;const x=b===0?a:b===1?(a-32)*5/9:a-273.15;check(x>=-273.15,'Below absolute zero');return {values:{Converted:c===0?x:c===1?x*9/5+32:x+273.15}}
}
