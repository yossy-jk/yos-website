'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import AdvertisingPrivacyChoices from '@/components/AdvertisingPrivacyChoices'
import PrivacyEntryNotice from '@/components/PrivacyEntryNotice'
import AdvertisingAudiences from '@/components/AdvertisingAudiences'
import { saveAdvertisingChoices } from '@/lib/advertising-preferences'

import { type Consent, STORAGE_KEY, CONSENT_EVENT, getAnalyticsConsent as getConsentSnapshot, setMemoryConsent } from '@/lib/analytics-consent'
import { analyticsAllowed, discardQueuedConversions, publicAnalyticsPath } from '@/lib/analytics'
import PhoneClickTracking from '@/components/PhoneClickTracking'
import FurnitureStoreTracking from '@/components/FurnitureStoreTracking'
import ServiceChoiceTracking from '@/components/ServiceChoiceTracking'

function subscribeToNothing() { return () => {} }

function subscribeToConsent(onStoreChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onStoreChange)
  window.addEventListener('storage', onStoreChange)
  return () => {
    window.removeEventListener(CONSENT_EVENT, onStoreChange)
    window.removeEventListener('storage', onStoreChange)
  }
}

function clearAnalyticsCookies() {
  const knownNames = ['_ga', '_gid', '_gat', 'hubspotutk', '__hstc', '__hssc', '__hssrc']
  const currentNames = document.cookie
    .split(';')
    .map((cookie) => cookie.split('=')[0]?.trim())
    .filter((name): name is string => Boolean(name))
    .filter((name) => name.startsWith('_ga_') || name.startsWith('__hs'))

  for (const name of new Set([...knownNames, ...currentNames])) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.yourofficespace.au; SameSite=Lax`
  }
}

function OptionalAnalytics() {
  return (
    <>
      <GoogleAnalytics />
      <PhoneClickTracking />
      <FurnitureStoreTracking />
      <ServiceChoiceTracking />

    </>
  )
}

export default function AnalyticsConsent() {
  const pathname = usePathname()
  // Private pages (payments, unsubscribe, briefs, dashboard, API) never load analytics.
  const paymentReceipt = pathname === '/tenant-rep/payment' || pathname === '/checklist-unsubscribe' || !publicAnalyticsPath(pathname || '/')
  const consent = useSyncExternalStore(subscribeToConsent, getConsentSnapshot, () => null)
  const [preferencesOpen, setPreferencesOpen] = useState(false)
  // False on the server and during hydration, so both render the same markup.
  const hydrated = useSyncExternalStore(subscribeToNothing, () => true, () => false)
  const measurementPermitted = hydrated && consent !== 'declined' && analyticsAllowed()
  useEffect(() => {
    const open = () => setPreferencesOpen(true)
    window.addEventListener('yos-open-privacy-choices', open)
    return () => window.removeEventListener('yos-open-privacy-choices', open)
  }, [])

  function saveConsent(next: Consent) {
    const withdrawing = consent !== 'declined' && next === 'declined'
    window.gtag?.('consent', 'update', { analytics_storage: next === 'accepted' ? 'granted' : 'denied' })
    setMemoryConsent(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Keep the in-memory choice for this page when storage is unavailable.
    }
    if (next === 'declined') { discardQueuedConversions(); clearAnalyticsCookies() }
    window.dispatchEvent(new Event(CONSENT_EVENT))
    setPreferencesOpen(false)
    if (withdrawing) window.location.reload()
  }

  const showPanel = preferencesOpen

  return (
    <>
      {hydrated && <AdvertisingAudiences />}
      {/* Analytics is on by default (opt-out). It stays off when declined or when the browser sends Global Privacy Control. */}
      {consent !== 'declined' && measurementPermitted && !paymentReceipt && <OptionalAnalytics />}

      {hydrated && !paymentReceipt && !showPanel && <PrivacyEntryNotice
        onAcceptAll={() => { saveAdvertisingChoices({ google: true, meta: true }); saveConsent('accepted') }}
        onRejectOptional={() => { saveAdvertisingChoices({ google: false, meta: false }); saveConsent('declined') }}
        onManage={() => setPreferencesOpen(true)}
      />}

      {showPanel ? (
        <section
          role="region"
          aria-label="Privacy choices"
          className="analytics-consent-panel fixed inset-x-4 z-[100] mx-auto overflow-y-auto rounded-lg bg-near-black text-white shadow-2xl"
          style={{ maxWidth: '46rem', maxHeight: 'calc(100dvh - 2rem)', border: '1px solid rgba(255,255,255,0.16)', padding: 'clamp(1.25rem,4vw,2rem)' }}
        >
          <h2 className="font-bold mb-2" style={{ fontSize: '1.1rem' }}>Your privacy choices</h2>
          <p className="text-white/65 font-light mb-5" style={{ fontSize: '0.86rem', lineHeight: 1.7 }}>
            We use Google Analytics to see which pages help people, so we can keep improving the site. It counts pages viewed, device type and approximate location. Advertising choices are separate, and we never sell your data. Analytics stays off automatically if your browser sends a Global Privacy Control signal.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <button
              type="button"
              onClick={() => saveConsent('accepted')}
              className="bg-teal text-white font-bold rounded-sm hover:bg-dark-teal transition-colors"
              style={{ padding: '0.8rem 1.1rem', fontSize: '0.82rem' }}
            >
              Keep analytics on
            </button>
            <button
              type="button"
              onClick={() => saveConsent('declined')}
              className="border border-white/25 text-white font-semibold rounded-sm hover:border-white/50 transition-colors"
              style={{ padding: '0.8rem 1.1rem', fontSize: '0.82rem' }}
            >
              Turn analytics off
            </button>
            <Link href="/privacy" className="text-teal hover:underline sm:ml-auto" style={{ fontSize: '0.8rem' }}>
              Read our privacy policy
            </Link>
          </div>
          <AdvertisingPrivacyChoices />
          <button type="button" className="mt-5 underline text-sm font-semibold" onClick={() => setPreferencesOpen(false)}>Close privacy choices</button>
        </section>
      ) : null}
    </>
  )
}
