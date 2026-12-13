import {type Output} from '../core.ts'
export default function run([a,b,c,d,e,f]:number[]):Output{
const x=a*(1-b/100)+c,y=d*(1-e/100)+f;return {values:{'Lowest ₹':Math.min(x,y),'A ₹':x,'B ₹':y},note:x===y?'Tie':x<y?'A wins':'B wins'}
}
