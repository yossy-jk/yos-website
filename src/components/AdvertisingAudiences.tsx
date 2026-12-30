'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { subscribeAudienceMembership } from '@/lib/audience-runtime'

export default function AdvertisingAudiences() {
  const pathname = usePathname()
  useEffect(() => subscribeAudienceMembership(), [pathname])
  return null
}
