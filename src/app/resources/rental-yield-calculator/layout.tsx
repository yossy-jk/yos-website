import { markdownAddress } from '@/lib/markdown-address'
import { withPageSeo } from '@/lib/page-seo'
import type { Metadata } from 'next'

export const metadata: Metadata = withPageSeo({
  robots: { index: true, follow: true },
  title: 'Commercial Rental Yield Calculator | Your Office Space',
  description: 'Estimate commercial rental yield from your purchase price, weekly rent, vacancy, owner-paid outgoings and management fee assumptions. Not a valuation.',
  alternates: { canonical: 'https://www.yourofficespace.au/resources/rental-yield-calculator' , types: { 'text/markdown': markdownAddress('https://www.yourofficespace.au/resources/rental-yield-calculator') } },
  openGraph: {
    title: 'Commercial Rental Yield Calculator | Your Office Space',
    description: 'Estimate commercial rental yield from your purchase price, weekly rent, vacancy, owner-paid outgoings and management fee assumptions. Not a valuation.',
    url: 'https://www.yourofficespace.au/resources/rental-yield-calculator',
    siteName: 'Your Office Space',
    locale: 'en_AU',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Commercial Rental Yield Calculator | Your Office Space', description: 'Estimate commercial rental yield from your purchase price, weekly rent, vacancy, owner-paid outgoings and management fee assumptions. Not a valuation.' },
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
