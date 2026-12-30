'use client'

import DiscoveryBooking from './DiscoveryBooking'
import { DISCOVERY_BOOKING_URL } from '@/lib/constants'
import { trackConversion } from '@/lib/analytics'

export default function FurnitureConversationBooking({ entryPage = '/furniture/newcastle-maitland', compact = false }: { entryPage?: string; compact?: boolean } = {}) {
  return <div onClick={event => {
    const target = event.target
    if (!(target instanceof Element)) return
    const link = target.closest('a')
    if (link?.href !== DISCOVERY_BOOKING_URL) return
    // Opening the calendar is intent, never evidence of a booked or held meeting.
    trackConversion('booking_open', { service: 'Furniture', entry_page: entryPage, form_name: 'furniture_conversation' })
  }}><DiscoveryBooking label="Book a project discovery session" compact={compact} /></div>
}
