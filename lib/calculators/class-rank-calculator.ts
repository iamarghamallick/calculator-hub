import {type Output} from '../core.ts'
export default function run([a,b,c,d]:number[]):Output{
return {values:{'Rank':1+[b,c,d].filter(x=>x>a).length}}
}
