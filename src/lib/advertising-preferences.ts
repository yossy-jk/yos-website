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
  // Withdrawal is applied immediately. The audience runtime applies any eligible grant separately.
  if (!choices.google) {
    // Remove unsent advertising commands if the native runtime has not loaded yet.
    if (window.dataLayer) {
      const kept = window.dataLayer.filter(item => {
        const command = Array.from(item as ArrayLike<unknown>)
        const parameters = command[2] as { send_to?: unknown } | undefined
        return !(command[0] === 'config' && String(command[1]).startsWith('AW-')) && !(command[0] === 'event' && typeof parameters?.send_to === 'string' && parameters.send_to.startsWith('AW-')) && !(command[0] === 'consent' && command[1] === 'update' && (parameters as { ad_storage?: unknown })?.ad_storage === 'granted')
      })
      window.dataLayer.splice(0, window.dataLayer.length, ...kept)
    }
    window.gtag?.('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
    clearAdvertisingCookies('google')
  }
  if (!choices.meta) {
    const pixel = (window as Window & { fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[][] } }).fbq
    if (pixel?.queue && !pixel.callMethod) pixel.queue = pixel.queue.filter(command => command[0] === 'init' || command[0] === 'set')
    pixel?.('consent', 'revoke')
    clearAdvertisingCookies('meta')
  }
}
