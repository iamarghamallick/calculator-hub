import {tax,type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
const base=a/12-b-c,x=tax(a-d,false),y=tax(a,true)
return {values:{'New monthly ₹':base-y/12,'Old monthly ₹':base-x/12,'New yearly tax ₹':y,'Old yearly tax ₹':x},note:'Resident under 60, ordinary salary only. Enter eligible old deductions including PF once. No HRA calculation or surcharge.'}
}
