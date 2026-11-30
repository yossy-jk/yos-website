'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { GA_MEASUREMENT_ID, flushQueuedConversions, productionMeasurementOrigin, trackPageView } from '@/lib/analytics'

let started = false

function startGoogleAnalytics() {
  if (started || !productionMeasurementOrigin()) return
  started = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag.js reads the arguments object itself, so it must be pushed as-is.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())
  // Page views are sent by trackPageView on every route change, with private query data removed.
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(script)
  flushQueuedConversions()
}

export default function GoogleAnalytics() {
  const pathname = usePathname()
  useEffect(() => { startGoogleAnalytics() }, [])
  useEffect(() => { trackPageView() }, [pathname])
  return null
}
