import {rates} from '../config/rates.ts'
export type Output={values:Record<string,number>,rows?:number[][],headers?:string[],note?:string}
export type Tool={slug:string,title:string,hi:string,category:string,description:string,keywords:string,seo:string,meta:string,related:string[],faq:string[][],formula:string,example:string,icon:string,weight:number,dateAdded:string,fields:{label:string,initial:string,options:string[],min:number,max:number}[],run:(input:number[])=>Output}
export function check(ok:boolean,msg='Check the input range'){if(!ok)throw Error(msg)}
export function tax(g:number,modern:boolean){
 const rule=modern?rates.modern:rates.old
 const income=Math.max(0,g-rule.deduction)
 check(income<=5e6,'Salary model covers taxable income up to ₹50 lakh')
 if(income<=rule.rebate)return 0
 let prev=0,total=0
 for(const [limit,rate] of rule.bands){total+=Math.max(0,Math.min(limit,income)-prev)*rate/100;prev=limit}
 return (modern?Math.min(total,income-rule.rebate):total)*(1+rates.cess/100)
}
export function loan(p:number,r:number,n:number,extra=0,once=0,month=1){
 const i=r/1200,emi=i?p*i/-Math.expm1(-n*Math.log1p(i)):p/n, rows:number[][]=[]
 let due=p,total=0
 for(let m=1;m<=n&&due>1e-7;m++){
 const interest=due*i,principal=m===n?due:Math.min(due,emi+extra+(m===month?once:0)-interest)
 due-=principal;total+=interest;rows.push([m,principal,interest,due])}
 return {emi,total,rows}
}
export function calculate(tool:Tool,raw:string[]){
 const nums=tool.fields.map(({label,min,max,options},i)=>{
 const v=raw[i]||''
 if(label.includes('Date'))check(/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().startsWith(v), 'Choose a valid calendar date')
 if(label.includes('Time'))check(/^([01]\d|2[0-3]):[0-5]\d$/.test(v),'Choose a valid time')
 const x=label.includes('Date')?Date.parse(v)/86400000:label.includes('Time')?Number(v.split(':')[0])*60+Number(v.split(':')[1]):Number(v)
 check(!!v.trim()&&Number.isFinite(x)&&x>=min&&x<=max&&(!(options.length||label.endsWith('*'))||Number.isInteger(x)),label+' must be between '+min+' and '+max)
 return x})
 const result=tool.run(nums)
 check(Object.values(result.values).every(Number.isFinite)&&!result.rows?.some(row=>row.some(x=>!Number.isFinite(x))),'Try smaller numbers or check the divisor')
 return result
}
