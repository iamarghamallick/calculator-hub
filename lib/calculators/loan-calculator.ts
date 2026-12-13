import {loan,type Output} from '../core.ts'
export default function run([a,b,c,d,e,f,g,h]:number[]):Output{
const x=loan(a,b,c,d,e,f),y=loan(a,g,h),saved=loan(a,b,c).total-x.total
return {values:{'Total repayment ₹':a+x.total,'EMI ₹':x.emi,'Interest ₹':x.total,'Months paid':x.rows.length,'Interest saved ₹':saved,'B EMI ₹':y.emi,'B interest ₹':y.total,'Savings with 10% extra ₹':loan(a,b,c).total-loan(a,b,c,x.emi/10).total},rows:x.rows,headers:['Month','Principal','Interest','Balance'],note:'Extra payments reduce tenure. Check foreclosure charges separately.'}
}
