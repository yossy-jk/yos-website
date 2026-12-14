import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ContentBreadcrumbs from '@/components/ContentBreadcrumbs'
import { COMPANY_FACTS as facts } from '@/lib/company-facts'
import { ORGANIZATION_SCHEMA } from '@/lib/site-schema'
import { withPageSeo } from '@/lib/page-seo'
import { TENANT_OFFER } from '@/lib/tenant-offer'

export const metadata = withPageSeo({ title: 'Your Office Space Business Facts | Newcastle & NSW', description: 'The legal entity, service areas, team responsibilities, insurance, quality status and contact details for Your Office Space, established in 2025.', alternates: { canonical: 'https://www.yourofficespace.au/about/facts' } })

const rows = [
  ['Legal entity', facts.legalName], ['ABN', facts.abn], ['Established', facts.founded],
  ['Base', `${facts.address}. Visits by appointment. Supplier showrooms are independently operated; YOS does not represent them as its own.`],
  ['Find It', 'Tenant representation and commercial buyers agency in NSW, including Newcastle and the Hunter. Commercial buying is particularly suited to businesses moving from leasing to buying.'],
  ['Fit It Out', 'Client-side fitout project management from a Newcastle base, with Australia-wide projects subject to confirmation. Appointed appropriately licensed contractors undertake construction and trade work. YOS is not the principal builder or head contractor.'],
  ['Furnish It', 'Furniture planning, selection, supply and installation coordination. Your Office Furniture is our online store. Australia-wide project delivery and installation are subject to project confirmation, access, availability and agreed scope.'],
  ['Flourish It', 'Commercial cleaning by the Flourish Team in Newcastle CBD and Lake Macquarie, with monthly quality assurance. Other after-move-in services include plant hire and coordinated test and tag, fire and first aid support, subject to address and provider scope.'],
  ['Team responsibilities', 'Joe Kelley, Director, Commercial Property & Workplace Strategy. Sarah Kelley, Director, Flourish Team Cleaning. Frank Smith, Head of Furniture. Mary Jenkins, Head of AI and Systems.'],
  ['Experience', 'Joe brings more than ten years of furniture and fitout experience. This is his personal career experience; Your Office Space was established in 2025.'],
  ['Licence', TENANT_OFFER.licence], ['Insurance', facts.publicLiability], ['Quality status', facts.qualityStatus],
  ['Fees and payment arrangements', facts.feeDisclosure], ['Contact', `${facts.phone} | ${facts.email}`],
] as const

export default function FactsPage() {
  return <><Nav /><main id="main-content" tabIndex={-1}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [ORGANIZATION_SCHEMA, { '@type': 'AboutPage', name: 'Your Office Space business facts', url: 'https://www.yourofficespace.au/about/facts', about: { '@id': ORGANIZATION_SCHEMA['@id'] }, dateModified: facts.reviewed }] }) }} />
    <section className="bg-near-black text-white" style={{ padding: 'clamp(9rem,14vw,12rem) 1.25rem 4rem' }}><div style={{ maxWidth: 1000, margin: 'auto' }}><ContentBreadcrumbs section="About" sectionPath="/about" title="Business facts" path="/about/facts" /><h1 style={{ fontSize: 'clamp(2.25rem,5vw,4rem)', lineHeight: 1.15 }}>Your Office Space: business facts.</h1><p className="mt-6 leading-relaxed">Who we are, where we work and how our services are delivered.</p></div></section>
    <section className="bg-white text-near-black" style={{ padding: '4rem 1.25rem' }}><div style={{ maxWidth: 1000, margin: 'auto' }}><p>Last reviewed: <time dateTime={facts.reviewed}>14 December 2026</time>. These details were confirmed by Joe Kelley.</p><dl className="company-facts-list">{rows.map(([label,value])=><div key={label} style={{ display:'contents' }}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p className="mt-8 leading-relaxed">Choose a service, or discuss the business outcome you need. We confirm the appropriate scope before any engagement.</p><div className="flex flex-wrap gap-4 mt-6"><Link className="home-button home-button-dark" href="/contact#contact-enquiry">Ask the YOS team</Link><Link className="home-button home-button-outline" href="/about">Meet the team</Link></div></div></section>
  </main><Footer /></>
}
