import {check,type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
const x=b===0?a:b===1?(a-32)*5/9:a-273.15;check(x>=-273.15,'Below absolute zero');return {values:{Converted:c===0?x:c===1?x*9/5+32:x+273.15}}
}
