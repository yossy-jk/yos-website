import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { BUSINESS_FACTS } from '@/lib/business-facts'
import { COMPANY_POSITIONING } from '@/lib/company-record'

export const metadata = {
  title: 'Business Key Facts, Review Draft | Your Office Space',
  description: 'Review draft of Your Office Space business identity and service responsibilities.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.yourofficespace.au/about/key-facts' },
}
export default function KeyFacts() {
  return <><Nav /><main id="main-content" tabIndex={-1} className="max-w-4xl mx-auto px-6 pt-40 pb-20">
    <p>Review draft. Not indexed.</p><h1 className="text-4xl font-bold mb-6">Your Office Space key facts</h1>
    <p>{COMPANY_POSITIONING}</p><p>Last updated: 22 December 2026.</p>
    <h2 className="text-2xl font-bold mt-8">Business identity</h2>
    <dl><dt>Legal name</dt><dd>{BUSINESS_FACTS.legalName}</dd><dt>ABN</dt><dd>{BUSINESS_FACTS.abn}</dd><dt>Established</dt><dd>{BUSINESS_FACTS.established}</dd><dt>Base</dt><dd>Newcastle NSW.</dd><dt>Contact</dt><dd><a href="tel:+61240920733">(02) 4092 0733</a>, <a href="mailto:hello@yourofficespace.au">hello@yourofficespace.au</a></dd></dl>
    <h2 className="text-2xl font-bold mt-8">People and services</h2>
    <p>Joe Kelley is Director. His more than ten years of furniture and fitout experience is personal career experience. Sarah Kelley leads the Flourish Team cleaning service.</p>
    <p>Tenant representation is delivered in NSW. YOS provides client-side fitout project management. Appointed appropriately licensed contractors perform construction and trade work under their own agreements.</p>
    <p>Furniture planning, selection, supply and delivery and installation coordination are confirmed for each project. Australia-wide project coverage is subject to the address, products, access and installation scope, including specific confirmation for the Northern Territory and Tasmania.</p>
    <p>Regular commercial cleaning covers Newcastle CBD and Lake Macquarie, with a documented scope and monthly quality assurance.</p>
    <h2 className="text-2xl font-bold mt-8">Fees and procurement</h2>
    <p>{BUSINESS_FACTS.fees}</p><p>Deliverables, exclusions and responsibilities are confirmed in the written proposal. See the published <Link href="/tenant-rep">tenant representation packages and terms</Link> for that service.</p>
    <p>Public liability cover is $20 million. Ask for a current certificate for procurement checks. YOS is working towards ISO 9001:2015 and ISO 45001:2018, not certified.</p>
    <p><Link href="/about/how-we-work">Check our published business facts and project evidence</Link>. Licence supervision wording remains in its existing published locations pending consistency review.</p>
  </main><Footer /></>
}
