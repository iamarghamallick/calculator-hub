import {type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
return {values:{'Total seconds':3600*a+60*b+c,'Decimal hours':a+b/60+c/3600}}
}
