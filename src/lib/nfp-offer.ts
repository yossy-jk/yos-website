// Applications include the whole of 23 December in Newcastle's summer time zone.
export const NFP_OFFER_CLOSES_AT = '2026-12-24T00:00:00+11:00'
export function nfpApplicationsOpen(now: number = Date.now()): boolean {
  return Number.isFinite(now) && now < Date.parse(NFP_OFFER_CLOSES_AT)
}
