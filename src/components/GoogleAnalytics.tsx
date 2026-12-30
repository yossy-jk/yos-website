'use client'
import { useEffect } from 'react'
import { GA_MEASUREMENT_ID, flushQueuedConversions, productionMeasurementOrigin, trackPageView } from '@/lib/analytics'

const GOOGLE_TAG_ID = 'GTM-TQQ9MD23'
let started = false
let runtimeStarted = false

export function ensureGoogleRuntime(analyticsStorage: 'granted' | 'denied') {
  if (runtimeStarted || !productionMeasurementOrigin()) return
  runtimeStarted = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag.js reads the arguments object itself, so it must be pushed as-is.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('consent', 'default', {
    analytics_storage: analyticsStorage,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`
  document.head.appendChild(script)
}

function startGoogleAnalytics() {
  if (started || !productionMeasurementOrigin()) return
  started = true
  ensureGoogleRuntime('granted')
  // The first page view is sent by trackPageView with private query data removed. Later in-app
  // navigation is counted by GA4 enhanced measurement (browser history events), so it is not sent again here.
  window.gtag?.('config', GA_MEASUREMENT_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })
  // One Google loader shares the existing data layer and GA4 destination.
  // Keep consent defaults and configuration queued before the asynchronous runtime loads.
  trackPageView()
  flushQueuedConversions()
}

export default function GoogleAnalytics() {
  useEffect(() => { startGoogleAnalytics() }, [])
  return null
}
