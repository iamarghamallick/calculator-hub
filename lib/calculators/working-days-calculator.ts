import {check,type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
check(b>=a&&b-a<100000,'Choose a later end within 100000 days');let n=0;for(let i=a;i<=b;i++){const w=new Date(i*86400000).getUTCDay();if(w&&w<=5+d)n++}check(c<=n,'Too many holidays');return {values:{Workdays:n-c}}
}
