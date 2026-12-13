import {check,type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
const m=(b-a+1440)%1440;check(c<=m,'Break exceeds shift');return {values:{Hours:(m-c)/60}}
}
