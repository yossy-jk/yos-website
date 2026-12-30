'use client'
import { useSyncExternalStore } from 'react'
import styles from './AdvertisingPrivacyChoices.module.css'
import { parseAdvertisingChoices } from '@/lib/advertising-consent'
import { advertisingConsentSnapshot, advertisingGpcEnabled, saveAdvertisingChoices, subscribeAdvertisingConsent } from '@/lib/advertising-preferences'

export default function AdvertisingPrivacyChoices() {
  const snapshot = useSyncExternalStore(subscribeAdvertisingConsent, advertisingConsentSnapshot, () => '')
  const gpc = advertisingGpcEnabled()
  const choices = parseAdvertisingChoices(snapshot, undefined, gpc)
  return <section aria-labelledby="advertising-choices-heading" className={styles.section}>
    <h3 id="advertising-choices-heading" className="font-bold mb-2">Optional advertising choices</h3>
    <p className="text-sm leading-relaxed mb-4">Choose Google and Meta separately. Both choices start off. An enquiry does not give advertising permission, and these choices do not subscribe you to email.</p>
    {gpc && <p role="status" className="text-sm mb-4">Your browser sends Global Privacy Control, so both advertising choices stay off.</p>}
    <div className={styles.options}>
      <label className={styles.option}><input className="mt-1 h-5 w-5 shrink-0 accent-teal" type="checkbox" checked={choices.google} disabled={gpc} onChange={event => saveAdvertisingChoices({ ...choices, google: event.target.checked })} /><span><strong>Google advertising</strong><span className={styles.description}>Allow Google advertising cookies and ad-visit information to help measure YOS campaigns and show relevant YOS ads on Google services. This is separate from website analytics.</span></span></label>
      <label className={styles.option}><input className="mt-1 h-5 w-5 shrink-0 accent-teal" type="checkbox" checked={choices.meta} disabled={gpc} onChange={event => saveAdvertisingChoices({ ...choices, meta: event.target.checked })} /><span><strong>Meta advertising</strong><span className={styles.description}>Allow Meta advertising cookies and ad-visit information to help measure YOS campaigns and show relevant YOS ads on Facebook and Instagram.</span></span></label>
    </div>
    <p className={styles.note}>Choices save when you change them. Turn either choice off here at any time. Your choices are stored in this browser for up to 180 days. An eligible YOS campaign visit is collected only after you allow that advertising provider.</p>
    <button type="button" onClick={() => saveAdvertisingChoices({ google: false, meta: false })} className="border border-white/50 rounded-sm px-4 py-3 mt-3 font-semibold text-sm">Keep both advertising choices off</button>
  </section>
}
