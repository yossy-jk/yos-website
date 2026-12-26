// General commercial transfer-duty planning models, checked 26 December 2026.
// Each band uses the revenue office's published base, not a sum of marginal bands.
export type DutyState = 'NSW' | 'VIC' | 'QLD' | 'WA' | 'SA' | 'TAS' | 'ACT' | 'NT'
export interface DutyResult {
  duty: number; effectiveRate: number; totalCost: number
  breakdown: Array<{ range: string; taxable: number; rate: number; tax: number }>
  note?: string
}
export const DUTY_SOURCES: Record<DutyState, string> = {
  NSW: 'https://www.revenue.nsw.gov.au/taxes-duties-levies-royalties/transfer-duty/understanding-transfer-duty/calculate-transfer-duty',
  VIC: 'https://www.sro.vic.gov.au/rates-taxes-duties-and-levies/general-land-transfer-duty-property-current-rates',
  QLD: 'https://qro.qld.gov.au/duties/transfer-duty/calculate/rates/',
  WA: 'https://www.wa.gov.au/organisation/department-of-treasury-and-finance/transfer-duty-assessment',
  SA: 'https://www.revenuesa.sa.gov.au/stampduty/rate-of-stamp-duty',
  TAS: 'https://www.sro.tas.gov.au/property-transfer-duties/rates-of-duty',
  ACT: 'https://www.revenue.act.gov.au/rates-and-property-charges/conveyance-duty-stamp-duty/conveyance-duty-for-commercial-property',
  NT: 'https://treasury.nt.gov.au/pms/tro/information/I-SD-002.pdf',
}
// [ceiling, lower threshold, published base dollars, dollars per $100 excess]
type Band = readonly [number, number, number, number]
const BANDS: Partial<Record<DutyState, readonly Band[]>> = {
  NSW: [[18000,0,0,1.25],[38000,18000,225,1.5],[103000,38000,525,1.75],[387000,103000,1662,3.5],[1290000,387000,11602,4.5],[Infinity,1290000,52237,5.5]],
  VIC: [[25000,0,0,1.4],[130000,25000,350,2.4],[960000,130000,2870,6],[2000000,0,0,5.5],[Infinity,2000000,110000,6.5]],
  QLD: [[5000,0,0,0],[75000,5000,0,1.5],[540000,75000,1050,3.5],[1000000,540000,17325,4.5],[Infinity,1000000,38025,5.75]],
  WA: [[120000,0,0,1.9],[150000,120000,2280,2.85],[360000,150000,3135,3.8],[725000,360000,11115,4.75],[Infinity,725000,28453,5.15]],
  SA: [[12000,0,0,1],[30000,12000,120,2],[50000,30000,480,3],[100000,50000,1080,3.5],[200000,100000,2830,4],[250000,200000,6830,4.25],[300000,250000,8955,4.75],[500000,300000,11330,5],[Infinity,500000,21330,5.5]],
  TAS: [[3000,0,50,0],[25000,3000,50,1.75],[75000,25000,435,2.25],[200000,75000,1560,3.5],[375000,200000,5935,4],[725000,375000,12935,4.25],[Infinity,725000,27810,4.5]],
}
export function calculateStampDuty(state: DutyState, value: number, confirmedExempt = false): DutyResult {
  if (!Number.isFinite(value) || value <= 0 || value > 1e12) throw new Error('Enter a positive dutiable value up to $1 trillion.')
  let duty = 0
  let range = ''
  let note = 'General-rate estimate only. Exemptions, concessions, special transactions and other acquisition costs are excluded.'
  if ((state === 'VIC' || state === 'SA') && confirmedExempt) {
    range = 'Exemption confirmed by your adviser'
    note = state === 'VIC' ? 'Assumes the subsequent transaction qualifies for a CIPT duty exemption. Annual CIPT is not calculated.' : 'Assumes qualifying land exemption applies. Residential and primary production land are not automatically exempt.'
  } else if (state === 'ACT') {
    duty = value <= 2100000 ? 0 : value * 0.05
    range = value <= 2100000 ? 'Commercial value up to $2.1 million: nil' : '5% of the entire commercial value, not just the excess'
  } else if (state === 'NT') {
    const v = value / 1000
    duty = value <= 525000 ? 0.06571441 * v * v + 15 * v : value < 3000000 ? value * 0.0495 : value < 5000000 ? value * 0.0575 : value * 0.0595
    range = value <= 525000 ? 'NT formula: 0.06571441 x V squared + 15 x V, where V = value / 1,000' : `${value < 3000000 ? 4.95 : value < 5000000 ? 5.75 : 5.95}% of the entire value`
  } else {
    const band = BANDS[state]?.find(b => value <= b[0])
    if (!band) throw new Error('Unsupported jurisdiction')
    const [, lower, base, per100] = band
    const units = ['QLD','WA','SA','TAS'].includes(state) ? Math.ceil((value - lower) / 100) : (value - lower) / 100
    duty = base + units * per100
    if (state === 'NSW') duty = Math.max(20, duty)
    range = `$${base.toLocaleString('en-AU')} base + $${per100} per $100 above $${lower.toLocaleString('en-AU')}${['QLD','WA','SA','TAS'].includes(state) ? ', rounding each part $100 up' : ''}${state === 'NSW' ? ', minimum $20' : ''}`
  }
  duty = Math.round(duty * 100) / 100
  return { duty, effectiveRate: duty / value * 100, totalCost: value + duty, breakdown: [{range, taxable: value, rate: duty/value, tax: duty}], note }
}
