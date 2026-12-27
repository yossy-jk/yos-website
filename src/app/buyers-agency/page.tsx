import { markdownAddress } from '@/lib/markdown-address'
import Link from 'next/link'
import ServiceEnquiry from '@/components/ServiceEnquiry'
import WorkplaceGuides from '@/components/WorkplaceGuides'
import ContentBreadcrumbs from '@/components/ContentBreadcrumbs'
import PlanningResources from '@/components/PlanningResources'
import ServiceSchema from '@/components/ServiceSchema'
import { withPageSeo } from '@/lib/page-seo'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FadeIn from '@/components/FadeIn'
import SectionLabel from '@/components/SectionLabel'
import Button from '@/components/Button'
import ServiceFaq from '@/components/ServiceFaq'

export const metadata: Metadata = withPageSeo({
  title: 'Commercial Buyers Agent Newcastle & NSW | YOS',
  description: 'Commercial buyers agent in Newcastle and NSW. Buyer-side property search, due diligence coordination and negotiation for your business premises or commercial brief.',
  alternates: { canonical: 'https://www.yourofficespace.au/buyers-agency' , types: { 'text/markdown': markdownAddress('https://www.yourofficespace.au/buyers-agency') } },
  openGraph: {
    title: 'Commercial Buyers Agent Newcastle & NSW | YOS',
    description: 'Commercial property buying support in NSW, from the brief and search through due diligence coordination, negotiation and handover.',
    url: 'https://www.yourofficespace.au/buyers-agency',
    siteName: 'Your Office Space', locale: 'en_AU', type: 'website',
    images: [{ url: '/og/og-buyers-agency.png', width: 1200, height: 630, alt: 'Commercial buyers agent services in New South Wales' }],
  },
  twitter: { card: 'summary_large_image', title: 'Commercial Buyers Agent NSW', description: 'Commercial property buying support from brief to handover.', images: ['/og/og-buyers-agency.png'] },
})

const WRAP = 'max-w-screen-xl mx-auto'
const PAD = { paddingLeft: 'clamp(1.25rem,3vw,2rem)', paddingRight: 'clamp(1.25rem,3vw,2rem)' }
const SEC = { paddingTop: 'clamp(4rem,8vw,8rem)', paddingBottom: 'clamp(4rem,8vw,8rem)' }

const FAQS = [
  { question: 'What does a commercial buyers agent do?', answer: 'A commercial buyers agent represents the purchaser. YOS helps define the property brief, assess opportunities, coordinate commercial due diligence inputs, support negotiation and keep the decision pathway organised.' },
  { question: 'Where does YOS provide commercial buyers agent services?', answer: 'YOS provides commercial buyers agent services in New South Wales through Joseph Kelley, Class 2 licensed real estate agent No. 20565455.' },
  { question: 'Can YOS help with an SMSF property purchase?', answer: 'YOS can coordinate the commercial property workstream and help connect the purchaser with appropriately qualified advisers. YOS does not provide legal, tax, financial, credit or investment advice.' },
  { question: 'What does Structure Ready and Finance Ready mean?', answer: 'It means identifying the legal, ownership, tax, borrowing, valuation and approval questions early, so the purchaser and their appointed professional advisers can prepare before the right property is found.' },
  { question: 'When should I engage a commercial buyers agent?', answer: 'Ideally before you begin inspecting properties. An early brief helps align the business need, budget, ownership pathway, finance preparation and due diligence responsibilities before an opportunity creates time pressure.' },
  { question: 'Can YOS find off-market commercial property?', answer: 'We assess advertised opportunities and use relevant market relationships where appropriate. We never promise off-market access; every option is tested against the same documented brief and commercial criteria.' },
  { question: 'Who completes the legal and building due diligence?', answer: 'You appoint the qualified solicitor, accountant, finance broker, valuer, building consultant and other specialists you need. YOS coordinates the commercial property workstream and keeps their inputs connected to the decision.' },
  { question: 'Can YOS help after the property is purchased?', answer: 'Yes. If required, our client-side FitOut project management and commercial furniture services can carry the workplace brief through planning, procurement and handover under separately agreed scopes.' },
] as const

export default function BuyersAgencyPage() {
  return <><Nav /><main id="main-content" tabIndex={-1}>
      <ServiceSchema name="Commercial Buyers Agent" path="/buyers-agency" description="Buyer-side commercial property support in NSW, from brief and search through due diligence coordination, negotiation and handover." area="NSW" />
    <section className="bg-near-black min-h-[78vh] flex items-center" style={SEC}><div className={WRAP} style={{ ...PAD, paddingTop: 'clamp(5rem,10vw,9rem)' }}>
      <ContentBreadcrumbs title="Commercial buyers agent" path="/buyers-agency" /><FadeIn><SectionLabel>Commercial Buyers Agent · NSW</SectionLabel></FadeIn>
      <FadeIn delay={80}><h1 className="text-white leading-[0.98] mt-3 mb-7 max-w-4xl" style={{ fontSize: 'clamp(2.5rem,6vw,6rem)' }}>Commercial buyers agent Newcastle & NSW.</h1></FadeIn>
      <FadeIn delay={160}><p className="text-white/80 leading-relaxed max-w-2xl mb-9" style={{ fontSize: 'clamp(1.05rem,2vw,1.3rem)' }}>Best suited to businesses moving from leasing to buying, we represent commercial buyers across Newcastle, the Hunter and NSW, turning the business objective into a clear property brief and coordinating the search, evidence, professional advice and negotiation before you commit.</p></FadeIn>
      <FadeIn delay={220}><Button href="#buyer-enquiry" variant="primary" size="lg">Discuss your property brief</Button><p className="service-next-step">Tell us what the property needs to do for your business. We will review your brief and confirm the next conversation.</p></FadeIn>
    </div></section>

    <section className="bg-warm-grey" style={SEC}><div className={WRAP} style={PAD}><SectionLabel>Buying commercial property in Newcastle and NSW</SectionLabel><h2 className="text-near-black leading-tight max-w-3xl" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 20, marginBottom: 24 }}>Test the property against the business you want to run.</h2><p className="text-charcoal leading-relaxed max-w-3xl" style={{ marginBottom: 20 }}>For a Newcastle or Hunter owner-occupier brief, define the proposed use, preferred locations, access, parking, approximate floor area and timing before comparing listings. Set out the purchase budget with your appointed finance and professional advisers.</p><p className="text-charcoal leading-relaxed max-w-3xl">A commercial buyers agent helps organise the search and negotiation. Your solicitor, accountant, valuer and building specialists advise within their own scopes. We coordinate their inputs so key questions are resolved before the purchasing decision.</p></div></section>

    <section className="bg-white" style={SEC}><div className={WRAP} style={PAD}>
      <p className="text-charcoal leading-relaxed max-w-3xl mb-10">Preparing the acquisition budget? Use the <Link className="text-action-teal font-semibold underline" href="/resources/stamp-duty-calculator">commercial property stamp duty calculator</Link> for a planning estimate, then read the <Link className="text-action-teal font-semibold underline" href="/blog/commercial-property-stamp-duty-australia-guide">guide to commercial property transfer duty</Link> for the assumptions and exclusions. Your solicitor confirms dutiable value, eligibility and the payable assessment. Allow separately for finance, professional advice, fitout, furniture and moving costs.</p>
      <FadeIn><SectionLabel onLight>The buying pathway</SectionLabel><h2 className="text-near-black mt-3 mb-12 max-w-3xl leading-tight" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>A commercial decision, tested from every side.</h2></FadeIn>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{[
        ['Brief & decision criteria', 'Define the intended use, location, property requirements, budget, timing, stakeholders and non-negotiables.'],
        ['Search & opportunity assessment', 'Assess advertised and introduced opportunities against the same brief, without letting a listing dictate the strategy.'],
        ['Due diligence coordination', 'Keep legal, finance, tax, valuation, building and environmental workstreams connected, with each adviser responsible for their discipline.'],
        ['Negotiation & handover', 'Support the commercial negotiation, document the decision points and coordinate the agreed path through exchange, settlement and workplace planning.'],
      ].map(([title, body], index) => <FadeIn key={title} delay={index * 60}><article className="h-full bg-warm-grey rounded-2xl p-8"><p className="text-teal font-bold text-sm mb-5">0{index + 1}</p><h3 className="text-near-black text-xl mb-3">{title}</h3><p className="text-charcoal leading-relaxed">{body}</p></article></FadeIn>)}</div>
    </div></section>

    <section className="bg-light-teal" style={SEC}><div className={`${WRAP} grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20`} style={PAD}>
      <FadeIn><SectionLabel onLight>Structure Ready, Finance Ready</SectionLabel><h2 className="text-near-black mt-3 leading-tight" style={{ fontSize: 'clamp(2rem,4vw,4rem)' }}>The property search should not outrun the professional advice.</h2></FadeIn>
      <FadeIn delay={100}><div className="space-y-5 text-charcoal leading-relaxed text-lg"><p>Before the search becomes a transaction, we help define the questions your solicitor, accountant, finance broker, valuer and other advisers need to resolve.</p><p>You choose and appoint your professional team. YOS coordinates the commercial property workstream and keeps assumptions, dependencies and decisions visible.</p><p className="font-semibold text-near-black">YOS does not provide legal, tax, financial, credit or investment advice.</p></div></FadeIn>
    </div></section>

    <section className="bg-near-black" style={SEC}><div className={WRAP} style={PAD}><FadeIn><SectionLabel>Considering an SMSF purchase?</SectionLabel><h2 className="text-white mt-3 mb-6 max-w-3xl leading-tight" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>Get specialist advice before the property decision.</h2><p className="text-white/75 text-lg leading-relaxed max-w-3xl">Purchasing commercial property through a self-managed super fund can involve strict legal, tax, borrowing, related-party and use requirements. Information on this site is general only. Obtain advice from appropriately qualified and licensed legal, tax, financial and credit professionals before acting.</p></FadeIn></div></section>

    <PlanningResources kind="buyer" />
    <WorkplaceGuides kind="buyer" />
    <ServiceFaq items={FAQS} />

    <section className="bg-light-teal" style={SEC}><div className={WRAP} style={PAD}><SectionLabel onLight>Plan beyond the purchase</SectionLabel><h2 className="text-near-black text-3xl mt-4 mb-6">What will the business need before moving in?</h2><p className="text-charcoal leading-relaxed max-w-3xl">Connect the property brief with any <Link className="text-action-teal font-semibold underline" href="/office-fitout">office fit out</Link>, <Link className="text-action-teal font-semibold underline" href="/commercial-construction">client-side construction project management</Link> and <Link className="text-action-teal font-semibold underline" href="/furniture">furniture requirements</Link>. If leasing is also an option you are considering, explore our <Link className="text-action-teal font-semibold underline" href="/tenant-rep">tenant representation service</Link>.</p></div></section>
    <ServiceEnquiry id="buyer-enquiry" service="Buying" entryPage="/buyers-agency" title="Start with the business objective." description="Tell us what the premises need to do for your business. We’ll discuss your requirements, current stage and the next steps in defining a commercial property buying brief." prompts={['Preferred suburbs and how the business will use the premises.', 'Approximate space, access and operational requirements.', 'Your timing and whether you have identified a property.']} placeholder="Preferred location, intended use, space requirements and buying timeline..." />
</main><Footer /></>
}
