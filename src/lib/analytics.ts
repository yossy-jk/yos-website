'use client'
import { getAnalyticsConsent } from './analytics-consent'

type ConversionParameters = Record<string, string | number | boolean | undefined>
type PendingEvent = { name: string; parameters: ConversionParameters }
let pendingEvents: PendingEvent[] = []

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

// GA4 web stream for yourofficespace.au (property 533947829). The Vercel variable wins when set.
const ENV_GA_ID = process.env.NEXT_PUBLIC_GA_ID
export const GA_MEASUREMENT_ID = ENV_GA_ID && /^G-[A-Z0-9]+$/.test(ENV_GA_ID) ? ENV_GA_ID : 'G-XMS2HEWJRH'

// Campaign labels are kept so Google can attribute visits; every other query value is dropped.
const CAMPAIGN_PARAMETER = /^(?:utm_[a-z_]+|gclid|gbraid|wbraid|msclkid|fbclid)$/

export function publicAnalyticsPath(path: string): string | undefined {
  if (path.split(/[?#]/)[0] === '/checklist-unsubscribe') return undefined
  const cleanPath = path.split(/[?#]/)[0] || '/'
  if (/^\/(?:api|dashboard)(?:\/|$)/.test(cleanPath) || /^\/tenant-rep\/(?:brief|payment)(?:\/|$)/.test(cleanPath)) return undefined
  return cleanPath
}

export function productionMeasurementOrigin() {
  return typeof window !== 'undefined' && ['https://www.yourofficespace.au', 'https://yourofficespace.au'].includes(window.location.origin)
}

function globalPrivacyControl() {
  return typeof window !== 'undefined' && (window as { navigator?: { globalPrivacyControl?: boolean } }).navigator?.globalPrivacyControl === true
}

/** Analytics is on unless the visitor turned it off or their browser sends Global Privacy Control. */
export function analyticsAllowed() {
  return typeof window !== 'undefined' && getAnalyticsConsent() !== 'declined' && !globalPrivacyControl()
}

export function measuredPageLocation(): string | undefined {
  const path = publicAnalyticsPath(window.location.pathname)
  if (!path) return undefined
  const kept = new URLSearchParams()
  new URLSearchParams(window.location.search || '').forEach((value, key) => {
    if (CAMPAIGN_PARAMETER.test(key)) kept.set(key, value.slice(0, 100))
  })
  const query = kept.toString()
  return `${window.location.origin}${path}${query ? `?${query}` : ''}`
}

export function trackPageView() {
  if (!productionMeasurementOrigin() || !analyticsAllowed() || !window.gtag) return
  const pageLocation = measuredPageLocation()
  if (!pageLocation) return
  window.gtag('event', 'page_view', {
    page_location: pageLocation,
    page_path: publicAnalyticsPath(window.location.pathname),
    page_title: document.title,
    send_to: GA_MEASUREMENT_ID,
  })
}

export function discardQueuedConversions() { pendingEvents = [] }

export function flushQueuedConversions() {
  if (!productionMeasurementOrigin() || !analyticsAllowed()) { discardQueuedConversions(); return }
  if (!window.gtag) return
  const events = pendingEvents
  pendingEvents = []
  for (const event of events) window.gtag('event', event.name, event.parameters)
}

/** Conversion measurement; never includes form contact details. */
export function trackConversion(eventName: string, parameters: ConversionParameters = {}) {
  if (!productionMeasurementOrigin() || !analyticsAllowed()) return
  const pagePath = publicAnalyticsPath(window.location.pathname)
  if (!pagePath) return
  const eventParameters = { ...parameters, page_path: pagePath, page_location: `${window.location.origin}${pagePath}` }
  if (window.gtag) {
    flushQueuedConversions()
    window.gtag('event', eventName, eventParameters)
  } else {
    // A click can happen before GA has started; keep the event until it does.
    pendingEvents = [...pendingEvents.slice(-19), { name: eventName, parameters: eventParameters }]
  }
}
