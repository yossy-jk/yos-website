import { withPageSeo } from '@/lib/page-seo'
import type { Metadata } from 'next'

export const metadata: Metadata = withPageSeo({
  robots: { index: true, follow: true },
  title: 'Commercial Stamp Duty Calculator NSW & Australia | Your Office Space',
  description: 'Calculate stamp duty on commercial property purchases across NSW, VIC, QLD, WA and SA. 2026-27 general-rate estimates, official sources and state-specific assumptions.',
  alternates: { canonical: 'https://www.yourofficespace.au/resources/stamp-duty-calculator' },
  openGraph: {
    title: 'Commercial Stamp Duty Calculator NSW & Australia | Your Office Space',
    description: 'Calculate stamp duty on commercial property purchases across NSW, VIC, QLD, WA and SA. 2026-27 general-rate estimates, official sources and state-specific assumptions.',
    url: 'https://www.yourofficespace.au/resources/stamp-duty-calculator',
    siteName: 'Your Office Space',
    locale: 'en_AU',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Commercial Stamp Duty Calculator NSW & Australia | Your Office Space', description: 'Calculate stamp duty on commercial property purchases across NSW, VIC, QLD, WA and SA. 2026-27 general-rate estimates, official sources and state-specific assumptions.' },
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
