export const PRIVACY_NOTICE_STORAGE_KEY = 'yos_privacy_notice_v1'
export const PRIVACY_NOTICE_EVENT = 'yos-privacy-notice-changed'
export const PRIVACY_NOTICE_LIFETIME_MS = 180 * 24 * 60 * 60 * 1000
export function validPrivacyNoticeAcknowledgement(raw: string | null, now = Date.now()): boolean {
  if (!raw) return false
  try {
    const record = JSON.parse(raw)
    return record.version === 1 && typeof record.seenAt === 'number' && Number.isFinite(record.seenAt) && record.seenAt <= now && now - record.seenAt < PRIVACY_NOTICE_LIFETIME_MS
  } catch { return false }
}
// This only remembers that the notice was seen, never consent to analytics or advertising.
export function serialisePrivacyNoticeAcknowledgement(now = Date.now()): string {
  return JSON.stringify({ version: 1, seenAt: now })
}
