import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calculate } from './rental-yield.ts'

test('published hypothetical example matches the gross and net arithmetic', () => {
  const r = calculate(1000000, 1500, 10000, 5, 8)!
  assert.equal(r.annualGross, 78000)
  assert.equal(r.grossYield, 7.8)
  assert.equal(r.annualNet, 58172)
  assert.equal(r.netYield.toFixed(2), '5.82')
  assert.equal(r.annualMgmtFee, 5928)
})
test('zero fee and vacancy preserve rent while owner costs may produce a negative net yield', () => {
  const r = calculate(1000000, 1000, 60000, 0, 0)!
  assert.equal(r.annualNet, -8000)
  assert.equal(r.netYield, -0.8)
  assert.equal(r.weeklyBreakEven, 60000 / 52)
})
test('break-even rent produces no model net income within rounding tolerance', () => {
  const r = calculate(1000000, 1000, 10000, 10, 8)!
  assert.ok(Math.abs(calculate(1000000, r.weeklyBreakEven, 10000, 10, 8)!.annualNet) < 1e-9)
})
test('invalid values, impossible percentages and numeric overflow return no result', () => {
  for (const args of [[0, 1000, 0, 5, 8], [1e6, 0, 0, 5, 8], [1e6, 1000, -1, 5, 8], [1e6, 1000, 0, 100, 8], [1e6, 1000, 0, 5, 100], [NaN, 1000, 0, 5, 8], [1e6, Infinity, 0, 5, 8], [Number.MIN_VALUE, Number.MAX_VALUE, 0, 0, 0]]) {
    assert.equal(calculate(...args as [number, number, number, number, number]), null)
  }
})
