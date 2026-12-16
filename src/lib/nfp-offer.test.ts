import test from 'node:test'
import assert from 'node:assert/strict'
import { nfpApplicationsOpen } from './nfp-offer.ts'

test('Newcastle applications remain open through 23 December and close at local midnight', () => {
  assert.equal(nfpApplicationsOpen(Date.parse('2026-12-23T23:59:59+11:00')), true)
  assert.equal(nfpApplicationsOpen(Date.parse('2026-12-24T00:00:00+11:00')), false)
  assert.equal(nfpApplicationsOpen(Date.parse('2026-12-23T12:59:59Z')), true)
  assert.equal(nfpApplicationsOpen(Date.parse('2026-12-23T13:00:00Z')), false)
  assert.equal(nfpApplicationsOpen(Date.parse('2027-01-01T00:00:00Z')), false)
  assert.equal(nfpApplicationsOpen(NaN), false)
})
