export type AudienceSource = 'google' | 'meta'
export const AUDIENCE_LANDING = '/furniture/newcastle-maitland'
export const AUDIENCE_VISIT_KEY = 'yos_consented_ad_visit_v1'
export const AUDIENCE_VISIT_MS = 30 * 60 * 1000
export type AudienceVisit = { version: 1; source: AudienceSource; at: number; sent: boolean }

// Acquisition context, not proof of advertising attribution. Never retain click IDs or raw URLs.
export function audienceEntrySource(href: string): AudienceSource | null {
  try {
    const url = new URL(href)
    if (!['https://www.yourofficespace.au', 'https://yourofficespace.au'].includes(url.origin) || url.pathname !== AUDIENCE_LANDING || url.hash) return null
    const params = url.searchParams
    const keys = [...params.keys()]
    if (new Set(keys).size !== keys.length || keys.some(key => !['gclid', 'gbraid', 'wbraid', 'gad_source', 'gad_campaignid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign'].includes(key))) return null
    // Google appends these aggregate identifiers to otherwise valid ad URLs.
    // Accept only bounded numeric values; never persist them in the visit marker.
    const aggregateKeys = ['gad_source', 'gad_campaignid']
    if (aggregateKeys.some(key => params.has(key) && !/^[0-9]{1,20}$/.test(params.get(key) || ''))) return null
    const click = (key: string) => /^[A-Za-z0-9_-]{10,512}$/.test(params.get(key) || '')
    const campaign = params.get('utm_campaign')
    if (campaign && campaign !== 'furniture_2027') return null
    if (params.get('utm_source') === 'meta' && params.get('utm_medium') === 'paid_social' && campaign === 'furniture_2027' && !keys.some(key => ['gclid', 'gbraid', 'wbraid', ...aggregateKeys].includes(key)) && (!params.has('fbclid') || click('fbclid'))) return 'meta'
    if (!params.has('fbclid') && (!params.has('utm_source') || params.get('utm_source') === 'google') && (!params.has('utm_medium') || params.get('utm_medium') === 'cpc') && (click('gclid') || click('gbraid') || click('wbraid'))) return 'google'
  } catch { /* Invalid or non-public URLs cannot qualify. */ }
  return null
}

export function readAudienceVisit(raw: string | null, now = Date.now()): AudienceVisit | null {
  try {
    const value = JSON.parse(raw || '')
    if (value.version !== 1 || !['google', 'meta'].includes(value.source) || !Number.isFinite(value.at) || value.at > now || now - value.at >= AUDIENCE_VISIT_MS || typeof value.sent !== 'boolean') return null
    return { version: 1, source: value.source, at: value.at, sent: value.sent }
  } catch { return null }
}
