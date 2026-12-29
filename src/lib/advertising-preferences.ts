'use client'
import { ADVERTISING_CONSENT_EVENT, ADVERTISING_STORAGE_KEY, parseAdvertisingChoices, serialiseAdvertisingChoices, type AdvertisingChoices, type AdvertisingProvider } from './advertising-consent'

let memoryRecord = ''
export function advertisingGpcEnabled(): boolean {
  return typeof navigator !== 'undefined' && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true
}
export function advertisingConsentSnapshot(): string {
  if (typeof window === 'undefined') return ''
  try { return window.localStorage.getItem(ADVERTISING_STORAGE_KEY) || '' } catch { return memoryRecord }
}
export function currentAdvertisingChoices(): AdvertisingChoices {
  return parseAdvertisingChoices(advertisingConsentSnapshot(), Date.now(), advertisingGpcEnabled())
}
export function subscribeAdvertisingConsent(onChange: () => void) {
  window.addEventListener(ADVERTISING_CONSENT_EVENT, onChange)
  const onStorage = () => { applyAdvertisingWithdrawals(currentAdvertisingChoices()); onChange() }
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(ADVERTISING_CONSENT_EVENT, onChange)
    window.removeEventListener('storage', onStorage)
  }
}
function clearAdvertisingCookies(provider: AdvertisingProvider) {
  const names = document.cookie.split(';').map(cookie => cookie.split('=')[0]?.trim()).filter((name): name is string => Boolean(name)).filter(name => provider === 'google' ? /^(?:_gcl_|_gac_)/.test(name) : name === '_fbp' || name === '_fbc')
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.yourofficespace.au; SameSite=Lax`
  }
}
export function saveAdvertisingChoices(choices: AdvertisingChoices) {
  const effective = advertisingGpcEnabled() ? { google: false, meta: false } : choices
  const record = serialiseAdvertisingChoices(effective)
  memoryRecord = record
  try { window.localStorage.setItem(ADVERTISING_STORAGE_KEY, record) } catch { /* In-memory choice lasts for this page. */ }
  applyAdvertisingWithdrawals(effective)
  window.dispatchEvent(new Event(ADVERTISING_CONSENT_EVENT))
}

function applyAdvertisingWithdrawals(choices: AdvertisingChoices) {
  // Withdrawal is applied immediately. Grants never activate a provider in this preparation phase.
  if (!choices.google) {
    window.gtag?.('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
    clearAdvertisingCookies('google')
  }
  if (!choices.meta) {
    const pixel = (window as Window & { fbq?: (...args: unknown[]) => void }).fbq
    pixel?.('consent', 'revoke')
    clearAdvertisingCookies('meta')
  }
}
