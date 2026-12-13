import {type Output} from '../core.ts'
export default function run([a,b,c]:number[]):Output{
const s=[250,1,5,15];return {values:{Volume:a*s[b]/s[c]}}
}
