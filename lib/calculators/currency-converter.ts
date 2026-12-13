import {type Output} from '../core.ts'
import {rates} from '../../config/rates.ts'
export default function run([a,b,c]:number[]):Output{
return {values:{Converted:a*rates.fx[b]/rates.fx[c]},note:'Indicative sample only. INR per currency unit '+rates.fx.join(', ')+' · '+rates.asOf}
}
