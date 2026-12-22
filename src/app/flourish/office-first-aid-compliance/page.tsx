import { markdownAddress } from '@/lib/markdown-address'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FlourishServicePage from '@/components/FlourishServicePage'
import { FLOURISH_SERVICES } from '@/lib/flourish-content'
import { withPageSeo } from '@/lib/page-seo'

const service = FLOURISH_SERVICES[3]
export const metadata = withPageSeo({
  title: service.metaTitle,
  description: service.description,
  alternates: { canonical: 'https://www.yourofficespace.au/flourish/office-first-aid-compliance' , types: { 'text/markdown': markdownAddress('https://www.yourofficespace.au/flourish/office-first-aid-compliance') } },
  openGraph: { images: [{ url: service.image, alt: service.imageAlt }] },
})

export default function Page() {
  return <><Nav /><main id="main-content" tabIndex={-1} className="flourish-page"><FlourishServicePage service={service} /></main><Footer /></>
}
