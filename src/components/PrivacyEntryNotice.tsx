'use client'
import { useSyncExternalStore } from 'react'
import { PRIVACY_NOTICE_EVENT, PRIVACY_NOTICE_STORAGE_KEY, serialisePrivacyNoticeAcknowledgement, validPrivacyNoticeAcknowledgement } from '@/lib/privacy-notice'
import { advertisingGpcEnabled } from '@/lib/advertising-preferences'
import styles from './PrivacyEntryNotice.module.css'
let memoryAcknowledgement = ''
function snapshot() {
  try { return window.localStorage.getItem(PRIVACY_NOTICE_STORAGE_KEY) || '' } catch { return memoryAcknowledgement }
}
function subscribe(onChange: () => void) {
  window.addEventListener(PRIVACY_NOTICE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => { window.removeEventListener(PRIVACY_NOTICE_EVENT, onChange); window.removeEventListener('storage', onChange) }
}
export default function PrivacyEntryNotice({ onAcceptAll, onRejectOptional, onManage }: { onAcceptAll: () => void; onRejectOptional: () => void; onManage: () => void }) {
  const raw = useSyncExternalStore(subscribe, snapshot, () => '')
  const gpc = advertisingGpcEnabled()
  if (validPrivacyNoticeAcknowledgement(raw)) return null
  function acknowledge() {
    const record = serialisePrivacyNoticeAcknowledgement()
    memoryAcknowledgement = record
    try { window.localStorage.setItem(PRIVACY_NOTICE_STORAGE_KEY, record) } catch { /* Current page only when storage is blocked. */ }
    window.dispatchEvent(new Event(PRIVACY_NOTICE_EVENT))
  }
  return <section role="region" aria-labelledby="privacy-entry-heading" className={styles.notice}>
    <button type="button" className={styles.close} aria-label="Close privacy notice without allowing advertising" onClick={acknowledge}>×</button>
    <h2 id="privacy-entry-heading">Your privacy choices</h2>
    <p>We use analytics to improve the site. Choose optional Google and Meta advertising, or manage each separately.</p>
    {gpc && <p>Your browser sends Global Privacy Control, so optional tracking stays off.</p>}
    <div className={styles.actions}>
      <button type="button" disabled={gpc} onClick={() => { acknowledge(); onAcceptAll() }}>Accept all</button>
      <button type="button" onClick={() => { acknowledge(); onRejectOptional() }}>Reject optional</button>
      <button type="button" onClick={() => { acknowledge(); onManage() }}>Manage choices</button>
    </div>
    <p className={styles.note}>Closing does not allow advertising. <a href="/privacy">Privacy policy</a></p>
  </section>
}
