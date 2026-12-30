// Provider consent is distinct from analytics. No advertising integrations are activated here.
export const ADVERTISING_STORAGE_KEY = 'yos_advertising_choices_v1'
export const ADVERTISING_CONSENT_EVENT = 'yos-advertising-consent-changed'
export const ADVERTISING_POLICY_VERSION = 1
export const ADVERTISING_CHOICE_LIFETIME_MS = 180 * 24 * 60 * 60 * 1000
export type AdvertisingProvider = 'google' | 'meta'
export type AdvertisingChoices = { google: boolean; meta: boolean }
export const DENIED_ADVERTISING: AdvertisingChoices = { google: false, meta: false }

export function parseAdvertisingChoices(raw: string | null, now = Date.now(), globalPrivacyControl = false): AdvertisingChoices {
  if (!raw || globalPrivacyControl) return { ...DENIED_ADVERTISING }
  try {
    const record = JSON.parse(raw)
    if (record.version !== ADVERTISING_POLICY_VERSION || typeof record.savedAt !== 'number' || !Number.isFinite(record.savedAt) || record.savedAt > now || now - record.savedAt >= ADVERTISING_CHOICE_LIFETIME_MS || typeof record.google !== 'boolean' || typeof record.meta !== 'boolean') return { ...DENIED_ADVERTISING }
    return { google: record.google, meta: record.meta }
  } catch { return { ...DENIED_ADVERTISING } }
}

export function serialiseAdvertisingChoices(choices: AdvertisingChoices, now = Date.now()): string {
  return JSON.stringify({ version: ADVERTISING_POLICY_VERSION, savedAt: now, google: choices.google === true, meta: choices.meta === true })
}

// Deliberately inactive until the provider accounts, GTM consent template and tags are reviewed.
export const ADVERTISING_INTEGRATIONS_ACTIVE = { google: false, meta: false } as const
