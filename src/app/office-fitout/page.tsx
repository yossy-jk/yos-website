import ServiceDecisionGuide from '@/components/ServiceDecisionGuide'
import { markdownAddress } from '@/lib/markdown-address'
import Link from 'next/link'
import { CLIENT_REVIEWS } from '@/lib/client-reviews'
import ServiceEnquiry from '@/components/ServiceEnquiry'
import FitoutDeliveryOptions from '@/components/FitoutDeliveryOptions'
import FitoutPlanningJourney from '@/components/FitoutPlanningJourney'
import { getCaseStudyBySlug } from '@/lib/case-studies'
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
import Image from 'next/image'
import ServiceFaq from '@/components/ServiceFaq'

export const metadata: Metadata = withPageSeo({
  title: 'Commercial Office Fitouts | Client-side Project Management',
  description: 'Commercial office fitout and design coordination from a Newcastle base. Client-side project management for the brief, budget, appointed contractors and handover.',
  alternates: { canonical: 'https://www.yourofficespace.au/office-fitout' , types: { 'text/markdown': markdownAddress('https://www.yourofficespace.au/office-fitout') } },
  openGraph: {
    title: 'Commercial Office Fitouts | Client-side Project Management',
    description: 'Client-side project management connecting the workplace brief, budget, design, procurement, delivery and handover.',
    url: 'https://www.yourofficespace.au/office-fitout',
    siteName: 'Your Office Space', locale: 'en_AU', type: 'website',
    images: [{ url: '/og/og-office-fitout.png', width: 1200, height: 630, alt: 'Commercial office FitOut project management' }],
  },
  twitter: { card: 'summary_large_image', title: 'Commercial Office FitOut Project Management', description: 'Client-side project management from brief to handover.', images: ['/og/og-office-fitout.png'] },
})

const WRAP = 'max-w-screen-xl mx-auto'
const PAD = { paddingLeft: 'clamp(1.25rem,3vw,2rem)', paddingRight: 'clamp(1.25rem,3vw,2rem)' }
const SEC = { paddingTop: 'clamp(4rem,8vw,8rem)', paddingBottom: 'clamp(4rem,8vw,8rem)' }
const PROCESS = [
  ['Discovery & brief', 'We define headcount, growth, ways of working, brand, landlord requirements, budget and timing. You receive a written brief for approval.', 'List the essentials separately from preferences, and gather a floor plan and site photos if available.'],
  ['Concept planning', 'Where required, we test the space with concept layouts so the brief is tested before design progresses.', 'Test headcount, meeting needs, circulation and storage before choosing finishes.'],
  ['Preliminary budget', 'We establish an order-of-cost range, allowances and contingency before major commitments are made.', 'Check what the allowance includes: works, consultants, furniture, moving costs and contingency should be visible.'],
  ['Design & documentation', 'We coordinate the design team, finishes, building services, landlord requirements and approvals pathway on your behalf.', 'Name the owner of each landlord, consultant and approval decision, with the date it is needed.'],
  ['Procurement', 'We compare properly scoped proposals, expose exclusions and support you to appoint the appropriate licensed contractors and suppliers.', 'Compare access assumptions, allowances, exclusions and responsibilities alongside the headline price.'],
  ['Delivery & handover', 'We manage the programme, decisions, risks, defects and handover as your client-side project manager.', 'Agree who closes defects, receives documentation and coordinates IT, furniture and operational readiness.'],
] as const

const FAQS = [
  { question: 'Can YOS help with an office refurbishment in Newcastle?', answer: 'Yes. We can coordinate the client-side brief, scope, budget, consultant inputs and appointed contractors for a Newcastle office refurbishment. If the business remains operating, include staged access, disruption limits and IT changeovers in the plan. The actual scope and programme are agreed for your premises.' },
  { question: 'What does a client-side FitOut project manager do?', answer: 'A client-side project manager represents the client across the brief, budget, design, procurement, programme, decisions, risks, defects and handover. YOS coordinates the project team but does not act as the builder or head contractor.' },
  { question: 'When should we appoint a FitOut project manager?', answer: 'The strongest time to start is before committing to a space or design pathway. Early involvement helps test the workplace brief, likely cost, programme and landlord requirements before major commitments are made.' },
  { question: 'Can YOS provide a preliminary FitOut budget?', answer: 'Yes. YOS can coordinate an order-of-cost range with clearly stated assumptions, allowances and contingency. It is an indicative planning tool, not a fixed construction quote.' },
  { question: 'Who performs the construction work?', answer: 'Trade and construction work is performed by appropriately appointed and licensed contractors. YOS supports scope comparison and procurement, then manages delivery from the client side.' },
  { question: 'How long does a commercial FitOut take?', answer: 'Timing depends on the size, approvals, design complexity, procurement and site conditions. We establish a realistic programme early and keep dependencies, decisions and risks visible.' },
  { question: 'Can you help before we sign a lease?', answer: 'Yes. Early involvement lets us test the brief, likely FitOut cost, programme, building constraints and landlord responsibilities before you commit.' },
  { question: 'How are contractor quotes compared?', answer: 'We align scopes, allowances, exclusions and responsibilities so proposals can be compared on the same basis, then support you to appoint the appropriate licensed contractors.' },
  { question: 'What happens at handover?', answer: 'We coordinate completion, defects, required documentation and outstanding actions so ownership is clear and the workplace is ready for use.' },
] as const

const FITOUT_REVIEW = CLIENT_REVIEWS.find(review => review.name === 'Nathan Franks')!

export default function OfficeFitoutPage() {
  const fitoutCase = getCaseStudyBySlug('dbt-boardroom-refresh')
  return <><Nav /><main id="main-content" tabIndex={-1}>
      <ServiceSchema name="Commercial FitOut Project Management" path="/office-fitout" description="Client-side FitOut project management, coordinating the workplace brief, planning, procurement and handover." area="Australia" />
    <section className="hero-static relative min-h-[82vh] flex items-center overflow-hidden"><Image src="/images/furniture/space-cogc-wide.jpg" alt="Illustrative commercial workplace with meeting and work areas" fill preload sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-near-black/75" /><div className={`relative z-10 ${WRAP}`} style={{ ...PAD, ...SEC, paddingTop: 'clamp(8rem,12vw,11rem)' }}>
      <ContentBreadcrumbs title="Office fit out" path="/office-fitout" /><FadeIn><SectionLabel>Commercial FitOut &amp; project management</SectionLabel></FadeIn>
      <FadeIn delay={80}><h1 className="text-white leading-[0.98] mt-3 mb-7 max-w-4xl" style={{ fontSize: 'clamp(2.5rem,6vw,6rem)' }}>Commercial office fitouts. Managed on your behalf.</h1></FadeIn>
      <FadeIn delay={160}><p className="text-white/80 leading-relaxed max-w-2xl mb-9" style={{ fontSize: 'clamp(1.05rem,2vw,1.3rem)' }}>Your Office Space provides client-side office fitout project management for Newcastle and Hunter businesses, with projects supported Australia-wide. We coordinate the brief, budget, appointed specialists and delivery decisions. Appointed builders and trades carry out construction. Our management scope and professional fees are agreed for your project.</p></FadeIn>
      <FadeIn delay={220}><div className="flex flex-col sm:flex-row gap-4"><Button href="#fitout-enquiry" variant="primary" size="lg">Discuss your FitOut project</Button><Button href="/resources/fitout-estimator" variant="outline-light" size="lg">Explore an indicative budget</Button></div><p className="service-next-step">Start with your location, timing and workplace priorities. We will review the brief and confirm what information is needed next.</p></FadeIn>
    </div></section>
      <ServiceDecisionGuide id="office-fitout-decision-guide" title="Before you appoint your fitout team" facts={[["Scope", "Client-side project management: connect the workplace brief, budget, design decisions, procurement and delivery."], ["Where we work", "Newcastle and Hunter businesses, with Australia-wide project support confirmed for the site and brief."], ["How pricing works", "Professional fees and the management scope are agreed for your project. The Fit Out Estimator is an indicative planning aid, not a construction quote."], ["Responsibilities", "You approve the decisions. Appointed designers, consultants, builders and trades retain their professional and construction responsibilities. YOS is not the principal contractor."]]} evidence={{"href": "/case-studies/dbt-boardroom-refresh", "label": "Read the DBT boardroom refurbishment case study", "note": "A 2025 boardroom refurbishment at Warners Bay, with a confirmed scope of table, chairs and joinery. Read the project details and client feedback."}} />

    <nav aria-label="FitOut page sections" className="bg-warm-grey border-b border-black/10"><div className={`${WRAP} flex flex-wrap gap-x-8 gap-y-3`} style={{ ...PAD, paddingTop: 24, paddingBottom: 24 }}>{[['#fitout-delivery-options', 'Compare delivery approaches'], ['#newcastle-planning-pack', 'Guides by project stage'], ['#fitout-process', 'Project stages'], ['#fitout-responsibilities', 'Who does what'], ['#fitout-team', 'Team and client experience']].map(([href, label]) => <a key={href} href={href} className="text-dark-teal font-semibold underline underline-offset-4">{label}</a>)}</div></nav>
    <section className="bg-white" style={SEC} aria-labelledby="fitout-design"><div className={WRAP} style={PAD}><h2 id="fitout-design" className="text-near-black text-3xl mb-6">Office fitout project management and design coordination</h2><p className="text-charcoal leading-relaxed max-w-3xl">For a commercial fit out in Newcastle or an Australia-wide project, start with the workplace brief, measured premises and funding envelope. YOS coordinates the client decisions across space planning, appointed design advisers, procurement and delivery. Building design, approvals and construction remain with the appropriately appointed professionals and contractors.</p><p className="text-charcoal leading-relaxed max-w-3xl mt-5">Compare layout options against attendance, private work, meetings, storage, services and accessibility requirements before selecting finishes. Record what can be retained, who signs off each design revision, what is included in the budget and which decisions affect the programme.</p><p className="mt-5"><Link href="/blog/office-fitout-design-brief-newcastle" className="text-dark-teal underline font-semibold">Prepare an office fitout design brief</Link>, or plan <Link href="/blog/office-refurbishment-newcastle-stay-open" className="text-dark-teal underline font-semibold">staged work while the business stays open</Link>.</p></div></section>
    <FitoutDeliveryOptions />
    <section className="bg-warm-grey" style={SEC}><div className={WRAP} style={PAD}><SectionLabel onLight>Office fit out planning in Newcastle and the Hunter</SectionLabel><h2 className="text-near-black leading-tight max-w-3xl" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 20, marginBottom: 24, scrollMarginTop: 136 }}>Resolve the premises and programme before ordering the works.</h2><p className="text-charcoal leading-relaxed max-w-3xl" style={{ marginBottom: 20 }}>For a Newcastle or Hunter office fit out, begin with the site address, usable area, proposed headcount, existing condition and target opening date. Landlord requirements, consultant inputs and approval responsibilities should be identified alongside the preliminary budget.</p><p className="text-charcoal leading-relaxed max-w-3xl">YOS manages the client workstream: connect the workplace brief, design decisions, procurement, appointed contractors and handover. If the business must remain operating, include staged access and disruption limits in the brief from the start.</p></div></section>

    <FitoutPlanningJourney />
    <section className="bg-white" style={SEC}><div className={WRAP} style={PAD}>
      <FadeIn><SectionLabel onLight>The YOS FitOut process</SectionLabel><h2 id="fitout-process" className="text-near-black mt-3 mb-12 max-w-3xl leading-tight" style={{ scrollMarginTop: 136, fontSize: 'clamp(2rem,4vw,3.5rem)' }}>Six clear stages from first brief to handover.</h2></FadeIn>
      <ol className="fitout-process-flow">{PROCESS.map(([title, body, tip], index) => <li key={title}><details><summary><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><i aria-hidden="true">+</i></summary><p>{body}</p><p><strong>Helpful check:</strong> {tip}</p></details></li>)}</ol>
    </div></section>
    <section className="bg-near-black" style={SEC}><div className={`${WRAP} grid grid-cols-1 lg:grid-cols-2 gap-12`} style={PAD}>
      <FadeIn><SectionLabel>What stays visible</SectionLabel><h2 className="text-white mt-3 leading-tight" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>Scope, budget, programme and responsibility.</h2></FadeIn>
      <FadeIn delay={100}><ul className="space-y-4 text-white/80 text-lg">{['A brief the project team can work from', 'A budget that records assumptions, allowances and contingency', 'Comparable contractor and supplier scopes', 'A decision register and programme with clear owners', 'Defects, completion and handover tracked to close'].map(item => <li key={item} className="border-l-2 border-teal pl-5">{item}</li>)}</ul></FadeIn>
    </div></section>
    <section className="bg-warm-grey" style={SEC}><div className={`${WRAP} bg-white rounded-3xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row gap-8 items-start lg:items-center`}><div className="flex-1"><SectionLabel>Furniture comes next</SectionLabel><h2 className="text-near-black mt-3 mb-3 text-3xl">Need the space furnished as well?</h2><p className="text-charcoal leading-relaxed">Our commercial furniture service handles product specification, samples, quoting, delivery and installation as a separate, clearly defined workstream.</p></div><Button href="/furniture" variant="outline" size="lg">Explore furniture</Button></div></section>
    <section className="bg-light-teal" style={SEC}><div className={WRAP} style={PAD}><SectionLabel>Beyond the office fit out</SectionLabel><h2 className="text-near-black text-3xl" style={{ marginTop: 16, marginBottom: 20 }}>Need client-side commercial construction support?</h2><p className="text-charcoal max-w-2xl leading-relaxed" style={{ marginBottom: 24 }}>For a broader commercial construction brief, YOS helps coordinate the client’s requirements, consultants, appointed contractors and project decisions. Contractor responsibilities and YOS’s management scope are agreed before work begins.</p><Button href="/commercial-construction" variant="primary">Explore construction project management</Button></div></section>
    <section className="refurbishment-planning" aria-labelledby="refurbishment-heading"><div>
      <SectionLabel onLight>Office refurbishment Newcastle</SectionLabel>
      <h2 id="refurbishment-heading">Refresh the workplace with a plan for keeping the business running.</h2>
      <p>Refurbishing an existing office can involve layout changes, finishes, furniture and building services. Start by separating what can be reused from what needs changing, then confirm the scope with the relevant consultants and appointed contractors.</p>
      <ul><li><strong>Define the work:</strong> record the spaces, services and furniture affected, with photos and a floor plan if available.</li><li><strong>Plan around operations:</strong> identify occupied areas, access limits, noisy work and IT changeovers before agreeing a programme.</li><li><strong>Check responsibilities:</strong> confirm landlord requirements, relevant approvals and who owns each decision before work begins.</li></ul>
      <p>YOS coordinates the client-side project. Appointed contractors carry out the building and trade work.</p>
      <Button href="#fitout-enquiry" variant="dark">Discuss your refurbishment</Button>
    </div></section>
    <section className="bg-white" style={SEC} aria-labelledby="fitout-responsibilities"><div className={WRAP} style={PAD}>
      <SectionLabel onLight>Office fitout Newcastle: clear appointments</SectionLabel><h2 id="fitout-responsibilities" className="text-near-black leading-tight scroll-mt-24" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 20, marginBottom: 24, scrollMarginTop: 136 }}>Know which role you are engaging.</h2><div className="grid md:grid-cols-3 gap-8">{[
        ['You, the client', 'Approve the business brief, budget, appointments and significant changes. Keep an authorised decision maker connected to the programme.'],
        ['YOS, client-side project manager', 'Coordinate the agreed brief, budget, consultant inputs, procurement decisions, programme and handover on your behalf. We do not act as builder or head contractor.'],
        ['Appointed contractors and advisers', 'Carry out construction, design, specialist assessment, testing and certification within their respective appointments and responsibilities.'],
      ].map(([title, body]) => <article key={title} className="bg-warm-grey" style={{ padding: 24 }}><h3 className="text-near-black text-xl" style={{ marginBottom: 16 }}>{title}</h3><p className="text-charcoal leading-relaxed">{body}</p></article>)}</div><p className="text-charcoal leading-relaxed" style={{ marginTop: 24 }}>Compare appointments against their actual scope. Read our <Link href="/blog/commercial-construction-project-manager-vs-builder-newcastle" className="text-dark-teal font-semibold underline">project manager and builder guide</Link>, then use the <Link href="/blog/office-fitout-timeline-newcastle" className="text-dark-teal font-semibold underline">Newcastle fitout timeline and decision register</Link> to identify prerequisites before relying on an opening date.</p><p className="text-charcoal leading-relaxed" style={{ marginTop: 20 }}>Planning ahead? Use our <Link href="/blog/office-fitout-newcastle-2027-planning-guide" className="text-dark-teal font-semibold underline">2027 office fitout planning guide for Newcastle and Hunter businesses</Link> to compare workplace needs, complete budgets and project responsibilities.</p><p style={{ marginTop: 20 }}><Link href="/videos/office-fitout-project-management" className="text-dark-teal font-semibold underline underline-offset-4">Watch: Who owns the next fitout decision?</Link></p>
    </div></section>
    <section className="bg-light-teal" style={SEC} aria-labelledby="fitout-team"><div className={`${WRAP} grid lg:grid-cols-2 gap-12`} style={PAD}>
      <div><SectionLabel onLight>The people behind the process</SectionLabel><h2 id="fitout-team" className="text-near-black leading-tight scroll-mt-24" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 20, marginBottom: 24, scrollMarginTop: 136 }}>Connect the property decision with the workplace plan.</h2><p className="text-charcoal leading-relaxed">Joe Kelley supports commercial property, FitOut and workplace strategy as part of the YOS team. Start with your project stage and the business outcome so we can discuss the appropriate client-side management scope and the next decisions.</p><Link href="/about" className="text-dark-teal font-semibold underline underline-offset-4" style={{ display: 'inline-block', marginTop: 20 }}>Meet Joe and the YOS team</Link></div>
      <figure className="bg-white rounded-2xl" style={{ padding: 28 }}><p className="text-dark-teal font-semibold" style={{ marginBottom: 20 }}>Existing YOS client feedback</p><blockquote className="text-near-black text-xl leading-relaxed">“{FITOUT_REVIEW.quote}”</blockquote><figcaption className="text-charcoal" style={{ marginTop: 24 }}><strong>{FITOUT_REVIEW.name}</strong><br />{FITOUT_REVIEW.organisation}<br /><a href={FITOUT_REVIEW.source} target="_blank" rel="noopener noreferrer" className="text-dark-teal font-semibold underline underline-offset-4" style={{ display: 'inline-block', marginTop: 16 }}>Read the original Google review<span className="sr-only"> (opens in a new tab)</span></a></figcaption></figure>
    </div></section>
    {fitoutCase && <section className="bg-white" style={SEC} aria-labelledby="fitout-related-case"><div className={WRAP} style={PAD}>
      <SectionLabel onLight>Client project: boardroom refurbishment</SectionLabel>
      <h2 id="fitout-related-case" className="text-near-black leading-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 20, marginBottom: 24 }}>A boardroom refurbishment in Warners Bay.</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center' }}>
        {fitoutCase.logo && <Image src={fitoutCase.logo} alt="Dynamic Business Technologies" width={180} height={100} style={{ objectFit: 'contain', maxWidth: '100%', height: 'auto' }} />}
        <div style={{ flex: '1 1 300px', minWidth: 0, maxWidth: 820 }}><h3 className="text-near-black text-2xl" style={{ marginBottom: 20 }}>{fitoutCase.title}</h3>
          <p className="text-charcoal leading-relaxed" style={{ marginBottom: 20 }}>The 2025 project at Dynamic Business Technologies’ headquarters covered the table, chairs and joinery.</p>
          <p className="text-charcoal leading-relaxed" style={{ marginBottom: 24 }}>Read the confirmed project scope and Nathan Franks’ feedback on the practical advice, attention to detail and end result.</p>
          <Button href={`/case-studies/${fitoutCase.slug}`} variant="outline">Read the DBT boardroom case study</Button>
        </div>
      </div>
    </div></section>}
    <section className="bg-light-teal" style={{ padding: 'clamp(3rem,7vw,6rem) clamp(1.25rem,4vw,3rem)' }}><div style={{ maxWidth: 1200, margin: '0 auto' }}><h2 style={{ fontSize: 'clamp(1.9rem,4vw,3rem)', marginBottom: 24 }}>Plan the connection before move-in.</h2><p className="text-charcoal leading-relaxed" style={{ maxWidth: 760, marginBottom: 28 }}>Include internet availability, phone numbers, equipment and provider lead times in the workplace brief. YOS coordinates business NBN, fibre, phone system and mobile enquiries through the telecommunications provider, with the service and installation scope confirmed for your address.</p><Button href="/business-communications-newcastle" variant="primary">Business NBN, fibre and phones</Button></div></section>
    <PlanningResources kind="project" />
    <section className="bg-light-teal" style={SEC}><div className={WRAP} style={PAD}><h2 className="text-near-black text-3xl mb-6">Planning a Central Coast workplace?</h2><p className="text-charcoal leading-relaxed mb-5">Explore our regional service guide for project scope, quote preparation and site-specific delivery questions.</p><Link className="text-dark-teal font-semibold underline underline-offset-4" href="/office-fitout-central-coast">Central Coast office and commercial fitout planning</Link></div></section>
    <ServiceFaq items={FAQS} />
    <section className="bg-light-teal" style={SEC}><div className={WRAP} style={PAD}><SectionLabel onLight>Connect the property and workplace decisions</SectionLabel><h2 className="text-near-black text-3xl mt-4 mb-6">Still deciding which premises to commit to?</h2><p className="text-charcoal leading-relaxed max-w-3xl mb-6">Bring the workplace brief into the property decision early. If you are considering a lease, explore <Link className="text-action-teal underline font-semibold" href="/tenant-rep">tenant representation</Link>. If you are looking to purchase premises, see our <Link className="text-action-teal underline font-semibold" href="/buyers-agency">commercial buyers agent service</Link>. For a furniture-only project, start with <Link className="text-action-teal underline font-semibold" href="/furniture">office furniture planning</Link>.</p></div></section>
    <section className="bg-light-teal" style={SEC}><div className={WRAP} style={PAD}><h2 className="text-near-black text-3xl mb-5">Have not engaged a builder yet?</h2><p className="text-charcoal leading-relaxed mb-6">Request a free space plan to start the workplace brief. Suitability and scope are confirmed for your business before planning proceeds.</p><Button href="/free-space-plan" variant="primary">Request a free space plan</Button></div></section>
    <ServiceEnquiry id="fitout-enquiry" service="FitOut" entryPage="/office-fitout" title="Tell us where the project stands." description="We’ll review your project stage and discuss the scope, next decisions and whether YOS’s client-side project management suits your brief." prompts={['Site suburb and whether you have secured the premises.', 'What needs changing and whether the business must remain operating.', 'Your target opening date and any budget expectations.']} placeholder="Site suburb, project stage, what needs changing and target opening date, if known..." nextSteps={[
      { title: 'Share your project stage.', description: 'Tell us whether you are considering premises, planning work or preparing for delivery. You do not need finished drawings to enquire.' },
      { title: 'Discuss the priorities and responsibilities.', description: 'We review the brief, timing, information gaps and the client-side support that may suit your project. Appointed builders and specialist advisers retain their respective roles.' },
      { title: 'Review an agreed scope.', description: 'Any proposed YOS engagement sets out the scope and fees for your review before work starts. Construction work is undertaken by appointed licensed contractors.' },
    ]} evidence={[
      { title: 'DBT boardroom refurbishment, Warners Bay', href: '/case-studies/dbt-boardroom-refresh', description: 'The confirmed 2025 project covered a table, chairs and joinery. Read the scope and client feedback as an example of a defined refurbishment, rather than a claim of a complete construction fitout.' },
    ]} />
      </main><Footer /></>
}
