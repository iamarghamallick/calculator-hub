import {test,expect} from 'vitest'
import {tools} from '../config/registry.ts'
import {calculate} from '../lib/core.ts'
import {expected} from './expected.ts'
import {edges} from './edge.ts'
tools.forEach((t,i)=>test(t.title,()=>{
 const result=calculate(t,t.fields.map(f=>f.initial))
 expect(Math.abs(Object.values(result.values)[0]-expected[i])).toBeLessThan(.01)
}))
test('Boundaries, schedules, dates, conversions and invalid inputs',edges)
