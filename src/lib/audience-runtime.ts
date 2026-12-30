'use client'
import { currentAdvertisingChoices, subscribeAdvertisingConsent } from './advertising-preferences'
import { analyticsAllowed, productionMeasurementOrigin, publicAnalyticsPath } from './analytics'
import { ensureGoogleRuntime } from '@/components/GoogleAnalytics'
import { audienceEntrySource, AUDIENCE_VISIT_KEY, readAudienceVisit, type AudienceSource, type AudienceVisit } from './audience-policy'

const ADS_ID = 'AW-17900242122'
const MEMBERSHIP_DESTINATION = 'AW-17900242122/oTTjCI-bhtgdEMqJwNdC'
const META_ID = '2106158563431119'
const ENQUIRY_KEY = 'yos_furniture_enquiry_received_v1'
type Pixel = ((...args: unknown[]) => void) & { queue: unknown[][]; callMethod?: (...args: unknown[]) => void; push?: Pixel; loaded?: boolean; version?: string }
type PixelWindow = Window & { fbq?: Pixel; _fbq?: Pixel }
let visitMemory: AudienceVisit | null = null
let googleStarted = false
let metaStarted = false
let configuredGoogle = false
let acceptedEnquiry = false

function pixel() { return (window as PixelWindow).fbq }
function readVisit() {
  try { return readAudienceVisit(sessionStorage.getItem(AUDIENCE_VISIT_KEY)) } catch { return visitMemory && readAudienceVisit(JSON.stringify(visitMemory)) }
}
function saveVisit(visit: AudienceVisit | null) {
  visitMemory = visit
  try { if (visit) sessionStorage.setItem(AUDIENCE_VISIT_KEY, JSON.stringify(visit)); else sessionStorage.removeItem(AUDIENCE_VISIT_KEY) } catch { /* In-memory, current page only. */ }
}
function knownEnquiry() {
  try { return acceptedEnquiry || localStorage.getItem(ENQUIRY_KEY) === '1' } catch { return acceptedEnquiry }
}
function safeContext(source: AudienceSource) {
  if (!productionMeasurementOrigin() || !publicAnalyticsPath(location.pathname)) return false
  // Native pixel metadata can contain the current URL. Only fixed campaign fields and opaque
  // click IDs can qualify; never load an advertising SDK on a free-text or contact query.
  if (location.search || location.hash) {
    if (audienceEntrySource(location.href) !== source) return false
  }
  if (source === 'meta' && document.referrer) {
    try { const referrer = new URL(document.referrer); if (referrer.search || referrer.hash) return false } catch { return false }
  }
  return true
}
function startMeta() {
  if (metaStarted) return
  metaStarted = true
  const target = window as PixelWindow
  if (!target.fbq) {
    const fbq = function (...args: unknown[]) { if (fbq.callMethod) fbq.callMethod(...args); else fbq.queue.push(args) } as Pixel
    fbq.queue = []; fbq.push = fbq; fbq.loaded = true; fbq.version = '2.0'
    target.fbq = fbq; target._fbq = fbq
  }
  // This SDK is created only after explicit Meta permission. A queued revoke would
  // pause native queue processing before its later grant can be reached.
  pixel()?.('consent', 'grant')
  pixel()?.('set', 'autoConfig', false, META_ID)
  pixel()?.('init', META_ID)
  const script = document.createElement('script')
  script.async = true; script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  script.onload = () => {
    // Recheck permission after download before releasing the native consent lock.
    pixel()?.('consent', currentAdvertisingChoices().meta && safeContext('meta') && !knownEnquiry() ? 'grant' : 'revoke')
  }
  document.head.appendChild(script)
}

export function syncAudienceMembership() {
  if (!productionMeasurementOrigin()) return
  const choices = currentAdvertisingChoices()
  const privatePage = !publicAnalyticsPath(location.pathname)
  if (privatePage || (googleStarted && !choices.google) || (metaStarted && !choices.meta)) {
    if (googleStarted) window.gtag?.('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
    if (metaStarted) pixel()?.('consent', 'revoke')
    saveVisit(null)
    if (googleStarted || metaStarted) location.reload()
    return
  }
  let visit = readVisit()
  const entry = audienceEntrySource(location.href)
  if (visit && entry && entry !== visit.source) visit = null
  const source = entry || visit?.source
  if (!source || !choices[source] || knownEnquiry()) {
    if (visit && (!choices[visit.source] || knownEnquiry())) saveVisit(null)
    return
  }
  if (!safeContext(source)) return
  if (!visit) { visit = { version: 1, source, at: Date.now(), sent: false }; saveVisit(visit) }
  if (visit.sent) return
  if (source === 'google') {
    ensureGoogleRuntime(analyticsAllowed() ? 'granted' : 'denied')
    googleStarted = true
    window.gtag?.('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' })
    const page = location.origin + location.pathname
    if (!configuredGoogle) {
      configuredGoogle = true
      window.gtag?.('config', ADS_ID, { send_page_view: false, page_location: page, page_referrer: '', allow_enhanced_conversions: false })
    }
    window.gtag?.('event', 'conversion', { send_to: MEMBERSHIP_DESTINATION, aw_remarketing_only: true, page_location: page, page_referrer: '' })
  } else {
    startMeta()
    pixel()?.('trackSingle', META_ID, 'PageView')
  }
  saveVisit({ ...visit, sent: true })
}

export function markAcceptedFurnitureEnquiry() {
  if (!productionMeasurementOrigin()) return
  acceptedEnquiry = true
  try { localStorage.setItem(ENQUIRY_KEY, '1') } catch { /* Still suppress this page. */ }
  saveVisit(null)
  // This is local suppression only, not a fabricated advertising conversion or customer upload.
}

export function subscribeAudienceMembership() {
  syncAudienceMembership()
  const unsubscribe = subscribeAdvertisingConsent(syncAudienceMembership)
  const timer = window.setInterval(syncAudienceMembership, 5000)
  return () => { unsubscribe(); window.clearInterval(timer) }
}
