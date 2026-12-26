import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateStampDuty as calc } from './stamp-duty.ts'

test('NSW published worked examples and indexed base amounts', () => {
  assert.equal(calc('NSW', 1350000).duty, 55537)
  assert.equal(calc('NSW', 450000).duty, 14437)
  assert.equal(calc('NSW', 2000000).duty, 91287)
  assert.equal(calc('NSW', 1).duty, 20)
  assert.equal(calc('NSW', 103000).duty, 1662.5)
  assert.equal(calc('NSW', 103100).duty, 1665.5)
})
test('Victoria uses a whole-value rate at $960,000 and premium general rate above $2m', () => {
  assert.equal(calc('VIC',960000).duty,52670)
  assert.equal(calc('VIC',1000000).duty,55000)
  assert.equal(calc('VIC',2000000).duty,110000)
  assert.equal(calc('VIC',3000000).duty,175000)
  assert.equal(calc('VIC',2000000,true).duty,0)
})
test('Queensland official example and part-$100 treatment', () => {
  assert.equal(calc('QLD',850000).duty,31275)
  assert.equal(calc('QLD',2000000).duty,95525)
  assert.equal(calc('QLD',75000.01).duty,1053.5)
})
test('WA published rounded base, SA classification and Tasmania minimum', () => {
  assert.equal(calc('WA',2000000).duty,94115.5)
  assert.equal(calc('SA',2000000,true).duty,0)
  assert.equal(calc('SA',2000000).duty,103830)
  assert.equal(calc('TAS',1).duty,50)
  assert.equal(calc('TAS',3000.01).duty,51.75)
  assert.equal(calc('TAS',2000000).duty,85185)
})
test('ACT commercial threshold applies to whole value, not residential bands', () => {
  assert.equal(calc('ACT',2100000).duty,0)
  assert.equal(calc('ACT',2100001).duty,105000.05)
})
test('NT formula is in dollars, with both higher-value thresholds', () => {
  assert.equal(calc('NT',100000).duty,2157.14)
  assert.equal(calc('NT',525000).duty,25987.53)
  assert.equal(calc('NT',1000000).duty,49500)
  assert.equal(calc('NT',3000000).duty,172500)
  assert.equal(calc('NT',5000000).duty,297500)
})
test('invalid input is rejected and no invented legal fee enters the total', () => {
  for (const value of [0,-1,NaN,Infinity,1e13]) assert.throws(()=>calc('NSW',value))
  assert.equal(calc('QLD',850000).totalCost,881275)
})
