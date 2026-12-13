import assert from 'node:assert/strict'
import {tools} from '../config/registry.ts'
import {calculate,loan,tax} from '../lib/core.ts'
function run(slug:string,...args:(string|number)[]){
 const t=tools.find(t=>t.slug===slug+'-calculator'||t.slug===slug)!
 return calculate(t,t.fields.map((f,i)=>String(args[i]??f.initial)))
}
export function edges(){
 for(const tool of tools){
 const a=tool.fields.map(f=>f.initial)
 assert.throws(()=>calculate(tool,['',...a.slice(1)]))
 assert.throws(()=>calculate(tool,['1e300',...a.slice(1)]))
 assert.equal(tool.faq.length>=5,true)
 assert.ok(tool.related.every(x=>tools.some(u=>u.slug===x)))
 }
 assert.equal(new Set(tools.map(t=>t.slug)).size,61)
 assert.equal(loan(12000,0,12).emi,1000)
 assert.equal(loan(12000,0,12,1000).rows.length,6)
 assert.ok(Math.abs(loan(100000,12,12).emi-8884.8789)<.001)
 for(const rate of [0,.001,9.5,45]){
 const x=loan(100000,rate,120,200,3000,6)
 assert.ok(Math.abs(x.rows.reduce((s,r)=>s+r[1],0)-100000)<1e-5)
 assert.equal(x.rows.at(-1)?.[3],0)
 }
 assert.equal(tax(1275000,true),0)
 assert.equal(tax(1350000,true),74100)
 assert.equal(tax(550000,false),0)
 assert.equal(run('age','2000-02-29','2024-02-29').values.Years,24)
 assert.equal(run('days-between-dates','1900-02-28','1900-03-01').values.Days,1)
 assert.equal(run('working-days','2024-03-02','2024-03-03').values.Workdays,0)
 assert.equal(run('hours-between-two-times','23:30','01:00',0).values.Hours,1.5)
 assert.throws(()=>run('emi',-1))
 assert.throws(()=>run('attendance',100,0))
 assert.equal(run('attendance-shortage',70,100,80).values['Classes needed'],50)
 assert.equal(run('percentage',12.5,80).values.Portion,10)
 assert.equal(run('percentage',-10,500).values.Portion,-50)
 assert.equal(run('percentage',20,1e12).values.Portion,2e11)
 assert.equal(run('gst',1180,18,1,1).values['IGST ₹'],180)
 assert.equal(run('bmi',120,200).note,'Obesity range')
 assert.equal(run('bmi',100,200).note,'Overweight')
 assert.equal(run('bmi',70,200).note,'Underweight')
 assert.equal(run('temperature-converter',32,1,0).values.Converted,0)
 assert.equal(run('weight-converter',1,2,0).values.Converted,.45359237)
 assert.equal(run('length-converter',1,4,0).values.Converted,1609.344)
 assert.equal(run('speed-converter',1,1,0).values.Converted,3.6)
 assert.throws(()=>run('unit-converter',1,0,6))
 assert.ok(Math.abs(run('sip',1000,0,2,10).values['Corpus ₹']-25200)<1e-6)
 assert.equal(run('split-bill',1,900,300,0,2,1,1).note,'C pays A ₹300.00')
 for(const k of [1,2,4,12]){
 let value=10000
 for(let i=0;i<2*k;i++)value+=value*.07/k
 assert.ok(Math.abs(run('compound-interest',10000,7,2,k).values['Maturity ₹']-value)<.0001)
 }
 let p=0
 for(let i=0;i<15;i++)p=(p+10000)*1.071
 assert.ok(Math.abs(run('ppf').values['Corpus ₹']-p)<.001)
 let rd=0
 for(let i=1;i<=12;i++)rd+=1000*1.02**(i/3)
 assert.ok(Math.abs(run('rd').values['Maturity ₹']-rd)<.001)
}
