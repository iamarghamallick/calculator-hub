import {check,type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
check(a<=b,'Attended cannot exceed held');return {values:{'Attendance %':100*a/b,'Classes needed':Math.max(0,Math.ceil((c*b-100*a)/(100-c)-1e-10)),'Can miss':Math.max(0,Math.floor(100*a/c-b))}}
}
