import ServiceDecisionGuide from '@/components/ServiceDecisionGuide'
import { markdownAddress } from '@/lib/markdown-address'
import Link from 'next/link'
import { CLIENT_REVIEWS } from '@/lib/client-reviews'
import { getCaseStudyBySlug } from '@/lib/case-studies'
import ServiceEnquiry from '@/components/ServiceEnquiry'
import ContentBreadcrumbs from '@/components/ContentBreadcrumbs'
import PlanningResources from '@/components/PlanningResources'
import CatalogueCards from '@/components/CatalogueCards'
import { FURNITURE_STORE_URL } from '@/lib/constants'
import FurniturePlanningGuides from '@/components/FurniturePlanningGuides'
import FurnitureAcoustics from '@/components/FurnitureAcoustics'
import HunterFurnitureJourney from '@/components/HunterFurnitureJourney'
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
import BlogTopicGuides from '@/components/BlogTopicGuides'

export const metadata: Metadata = withPageSeo({
  title: 'Office & Commercial Furniture Newcastle | YOS',
  description: 'Office furniture Newcastle and Hunter: desks, seating, storage and acoustic panels, with product selection and site-specific supply and installation coordination.',
  alternates: { canonical: 'https://www.yourofficespace.au/furniture' , types: { 'text/markdown': markdownAddress('https://www.yourofficespace.au/furniture') } },
  openGraph: {
    title: 'Office & Commercial Furniture Newcastle | YOS',
    description: 'Commercial furniture specified, quoted, delivered and installed around your people, space, budget and programme.',
    url: 'https://www.yourofficespace.au/furniture',
    siteName: 'Your Office Space', locale: 'en_AU', type: 'website',
    images: [{ url: '/og/og-furniture.png', width: 1200, height: 630, alt: 'Commercial office furniture supplied and installed' }],
  },
  twitter: { card: 'summary_large_image', title: 'Office & Commercial Furniture Newcastle | YOS', description: 'Furniture specified, quoted, delivered and installed for commercial workplaces.', images: ['/og/og-furniture.png'] },
})

const WRAP = 'max-w-screen-xl mx-auto'
const PAD = { paddingLeft: 'clamp(1.25rem,3vw,2rem)', paddingRight: 'clamp(1.25rem,3vw,2rem)' }
const SEC = { paddingTop: 'clamp(4rem,8vw,8rem)', paddingBottom: 'clamp(4rem,8vw,8rem)' }
const CATEGORIES = [
  ['Desks & workstations', 'Fixed-height, sit-stand and workstation systems selected for the team, floorplate and technology.', 'List the desks used on your busiest day, screen sizes and any existing workstations you want to retain.', '/blog/office-desks-newcastle', 'Compare office desks and use the buying checklist', 'workstations'],
  ['Task & executive seating', 'Commercial seating assessed for ergonomics, durability, adjustability and daily use.', 'Record who uses each chair, typical daily use and the adjustments or sample checks you want to discuss.', '/blog/office-chairs-newcastle', 'Compare office chairs and use the buying checklist', 'seating'],
  ['Meeting & boardroom', 'Tables, seating, power and presentation requirements resolved as one setting.', 'Include usual and maximum meeting numbers, room dimensions, screen positions and any power or cable requirements.', '/blog/boardroom-office-furniture-newcastle', 'Plan the complete meeting room', 'meeting-rooms'],
  ['Storage & lockers', 'Personal, team and document storage planned around what genuinely needs a home.', 'Measure what you need to store and identify usable cabinets before adding new storage to the furniture schedule.', '/blog/office-furniture-reuse-audit-newcastle', 'Audit what you can retain or reuse', 'storage'],
  ['Breakout & collaboration', 'Flexible settings for informal meetings, focused work, waiting and reset time.', 'Describe the activities and expected group sizes, and note any shared space that needs to serve more than one purpose.', '/resources/workspace-builder', 'Build a workplace furniture brief', 'breakout-collaborative'],
  ['Reception & front of house', 'A practical first impression that fits the brand and the way visitors arrive.', 'Share visitor numbers, reception tasks, the available floor plan and delivery access before shortlisting larger furniture.', '/blog/office-furniture-installation-checklist-newcastle', 'Prepare the delivery and installation brief', 'reception'],
] as const

const FAQS = [
  { question: 'Can YOS help with workplace acoustics as well as office furniture?', answer: 'Yes. Your furniture brief can include acoustic wall panels, workstation screens and hanging ceiling panels. We confirm product selection, supply and installation scope for the project, with specialist acoustic assessment separately arranged where needed. Absorptive panels do not automatically soundproof rooms or guarantee speech privacy.' },
  { question: 'Can YOS help with office furniture in the Hunter Valley?', answer: 'Yes. Discuss furniture planning and supply for Maitland, East Maitland, Beresfield, Cessnock and the wider Hunter with YOS. Product availability, delivery and installation are confirmed for the actual order and address.' },
  { question: 'Can we order furniture for a growing Maitland team in stages?', answer: 'Yes. Separate your current furniture requirements from future positions and identify the items you want to retain. Each stage needs confirmed product specifications, availability, delivery access and the agreed installation scope.' },

  { question: 'Can I buy office furniture online?', answer: 'Yes. Visit our Your Office Furniture store at www.yourofficefurniture.com.au to browse and purchase online. For layout planning, bulk orders or a complete workplace furniture project, request a tailored quote from YOS.' },
  { question: 'Can YOS supply furniture without managing a fit out?', answer: 'Yes. Furniture can be delivered as a standalone service for a single room, an existing workplace refresh, a relocation or a complete new office.' },
  { question: 'What commercial furniture can you source?', answer: 'YOS can source workstations, desks, task and executive seating, meeting and boardroom settings, storage, lockers, breakout furniture and reception settings across established commercial ranges.' },
  { question: 'Do you coordinate delivery and installation?', answer: 'Yes. We coordinate furniture delivery and installation through trusted contractors and team members in Newcastle and the Hunter, major Australian capital cities and regional hubs. Each project, including Darwin and Hobart enquiries, needs confirmed freight, access, scope, availability and timing. Project quotes are separate from standard online checkout delivery.' },
  { question: 'Can furniture be customised for our workplace?', answer: 'Made-to-order sizes, finishes and configurations may be available depending on the product, quantity, lead time and manufacturer. These requirements are confirmed during specification and quoting.' },
  { question: 'Can we see samples before ordering?', answer: 'Where suppliers offer samples, finish swatches or showroom access, we coordinate these so key selections can be checked before approval.' },
  { question: 'Do you supply ergonomic furniture?', answer: 'Yes. We can source adjustable task seating, sit-stand workstations and other ergonomic products suited to the people, work patterns and budget.' },
  { question: 'What lead times should we allow?', answer: 'Lead times vary by product, quantity, finish and manufacturer. We confirm availability during quoting and coordinate ordering against the workplace programme.' },
  { question: 'Can you remove or reuse existing furniture?', answer: 'We can review what should be retained, relocated, repurposed or separately removed, then reflect those decisions in the furniture plan and delivery sequence.' },
] as const

const FURNITURE_REVIEW = CLIENT_REVIEWS.find(review => review.name === 'Nathan Franks')!

export default function FurniturePage() {
  const boardroomCase = getCaseStudyBySlug('dbt-boardroom-refresh')
  const customWorkstationCase = getCaseStudyBySlug('custom-workstation-broadmeadow-newcastle')
  return <><Nav /><main id="main-content" tabIndex={-1}>
      <ServiceSchema name="Office and Commercial Furniture" path="/furniture" description="Commercial furniture selection, supply and installation for workplace briefs across Australia." area="Australia" />
    <section className="hero-static relative min-h-[82vh] flex items-center overflow-hidden"><Image src="/images/furniture/space-liverpool-a.jpg" alt="Commercial workplace furnished with workstations and collaborative settings" fill preload sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-near-black/75" /><div className={`relative z-10 ${WRAP}`} style={{ ...PAD, ...SEC, paddingTop: 'clamp(8rem,12vw,11rem)' }}>
      <ContentBreadcrumbs title="Office furniture" path="/furniture" /><FadeIn><SectionLabel>Office &amp; Commercial Furniture</SectionLabel></FadeIn>
      <FadeIn delay={80}><h1 className="text-white leading-[0.98] mt-3 mb-7 max-w-4xl" style={{ fontSize: 'clamp(2.5rem,6vw,6rem)' }}>Office furniture Newcastle. Planned around your people.</h1></FadeIn>
      <FadeIn delay={160}><p className="text-white/80 leading-relaxed max-w-2xl mb-9" style={{ fontSize: 'clamp(1.05rem,2vw,1.3rem)' }}>Based in Newcastle, we specify, quote, supply and coordinate installation of office furniture for Newcastle, Lake Macquarie and Hunter workplaces, with projects supported Australia-wide. You can engage us for furniture only or as part of a wider workplace project. Ask us about acoustic wall panels, desk screens and hanging panels alongside your furniture brief.</p></FadeIn>
      <FadeIn delay={220}><div className="flex flex-col sm:flex-row gap-4"><Button href="https://www.yourofficefurniture.com.au/pages/office-furniture-newcastle-hunter" variant="primary" size="lg">Shop Newcastle office furniture</Button><Button href="#furniture-enquiry" variant="outline-light" size="lg">Request a furniture quote</Button></div><p className="mt-6"><Link href="/free-space-plan" className="text-white font-semibold underline underline-offset-4">Not sure what will fit? Request a free initial space plan</Link></p><p className="service-next-step">Buy individual items in the store, or send a brief for help with quantities, specifications and project delivery.</p></FadeIn>
    </div></section>
      <ServiceDecisionGuide id="furniture-decision-guide" title="Before you order office furniture" facts={[["Scope", "Furniture planning, selection, supply and agreed delivery and installation. Furniture-only projects are welcome."], ["Where we work", "Newcastle and the Hunter, with Australia-wide projects assessed by delivery address, access and installation requirements."], ["How pricing works", "Buy individual items through Your Office Furniture, or request an itemised project quote. Confirm freight, installation and exclusions before ordering."], ["Your next step", "Send a measured plan, quantities, retained furniture, delivery address and target date. We confirm specifications and availability before you commit."]]} evidence={{"href": "/case-studies/cardiff-reception-makeover-office-furniture-newcastle", "label": "See the completed Cardiff reception furniture project", "note": "Reception furniture supplied and installed for Total Fitouts Newcastle. The wider desk and workstation stage is separate."}} />


    <section className="bg-light-teal" style={SEC} aria-labelledby="furniture-space-plan"><div className={WRAP} style={PAD}><h2 id="furniture-space-plan" className="text-near-black text-3xl mb-6">Picture your workplace before you choose the furniture.</h2><p className="text-charcoal leading-relaxed max-w-3xl mb-6">See how workstations, meeting areas and storage could fit together. Our free initial space plan helps Newcastle and Hunter businesses clarify the brief before engaging a builder. Suitability, format and scope are confirmed first.</p><Button href="/free-space-plan" variant="primary" size="lg">Request my free space plan</Button><figure className="max-w-2xl mt-8"><Image src="/images/space-planning/concept-aerial-view.jpg" alt="YOS aerial concept render showing workstations, meeting rooms and shared areas" width={1600} height={1132} sizes="(min-width: 768px) 672px, 100vw" className="w-full h-auto" /><figcaption className="text-charcoal text-sm mt-3">Example YOS concept render, not a completed fitout. Final layout and finishes are subject to confirmation; the initial planning scope is agreed for your brief.</figcaption></figure><p className="text-charcoal text-sm mt-5">Planning furniture only, including an existing workplace? <a href="https://www.yourofficefurniture.com.au/pages/free-space-planning" className="text-dark-teal underline font-semibold">Explore YOF furniture space planning</a>. Concept layouts are initial planning aids, with detailed design and site checks separately scoped.</p></div></section>

    <section className="bg-white" style={SEC} aria-labelledby="commercial-furniture-summary"><div className={WRAP} style={PAD}><h2 id="commercial-furniture-summary" className="text-near-black text-3xl mb-6">Office and commercial furniture, planned around your workplace</h2><p className="text-charcoal leading-relaxed max-w-3xl">From our Newcastle base, Your Office Space helps businesses plan, select and source workstations, office chairs, meeting tables, storage and workplace acoustic products. Your Office Furniture is our online store. For larger orders, we coordinate the agreed supply, delivery and installation scope through our team and contractor network across Australian capital cities and regional hubs, subject to project confirmation.</p><p className="text-charcoal leading-relaxed max-w-3xl mt-5">Bring a floor plan, quantities, retained furniture, delivery address and target date. Use the <Link href="/blog/office-furniture-installation-checklist-newcastle" className="text-dark-teal underline font-semibold">installation checklist</Link>, <Link href="/blog/commercial-furniture-supplier-guide-australia" className="text-dark-teal underline font-semibold">commercial furniture supplier guide</Link> and <Link href="/blog/office-furniture-budget-newcastle" className="text-dark-teal underline font-semibold">furniture budget guide</Link> to compare the complete project quote.</p></div></section>


    <nav aria-label="Furniture page sections" className="bg-warm-grey border-b border-black/10"><div className={`${WRAP} flex flex-wrap gap-x-8 gap-y-3`} style={{ ...PAD, paddingTop: 24, paddingBottom: 24 }}>{[['#furniture-shopping', 'Shop or plan'], ['#office-desks-newcastle', 'Office desks'], ['#office-chairs-newcastle', 'Office chairs'], ['#hunter-valley-furniture', 'Hunter Valley furniture'], ...(boardroomCase ? [['#furniture-boardroom-case', 'DBT boardroom case']] : []), ['#furniture-ranges', 'Furniture ranges'], ['#workplace-acoustics', 'Workplace acoustics'], ['#furniture-team', 'Your team and feedback'], ['#furniture-buying-pack', 'Buying guide and checklist'], ['#furniture-faq', 'Common questions']].map(([href, label]) => <a key={href} href={href} className="text-dark-teal font-semibold underline underline-offset-4">{label}</a>)}</div></nav>

    <section className="bg-light-teal" aria-labelledby="furniture-shopping" style={SEC}><div className={WRAP} style={PAD}>
      <SectionLabel>Your Office Space + Your Office Furniture</SectionLabel><h2 id="furniture-shopping" className="text-near-black mt-3 mb-6 leading-tight" style={{ scrollMarginTop: 136, fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 20, marginBottom: 24 }}>From a workplace brief to the right furniture.</h2>
      <p className="text-charcoal leading-relaxed max-w-3xl" style={{ marginBottom: 32 }}>Your Office Space helps plan and coordinate your furniture project. Your Office Furniture is our online store, where you can compare products and buy a selected configuration. Choose the starting point that suits your brief.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{[
        ['I know what I need', 'Browse the current range, compare the exact size, finish and inclusions, then confirm the delivery option for your address.', FURNITURE_STORE_URL, 'Shop the YOF furniture range'],
        ['I need several items or installation', 'Build a product list with quantities and site access details. Ask for a quote covering the agreed supply, delivery and optional installation scope.', 'https://www.yourofficefurniture.com.au/pages/project-quote', 'Request a YOF project quote'],
        ['I need help with the layout', 'Share the floor plan, team requirements and furniture you want to retain. We can discuss product selection and a coordinated furniture brief.', '#furniture-enquiry', 'Plan my furniture with YOS'],
      ].map(([title, body, href, label]) => <article key={title} className="bg-white rounded-2xl" style={{ padding: 24 }}><h3 className="text-near-black text-xl font-bold" style={{ marginBottom: 16 }}>{title}</h3><p className="text-charcoal leading-relaxed" style={{ marginBottom: 20 }}>{body}</p><a href={href} className="text-dark-teal font-semibold underline underline-offset-4">{label}</a></article>)}</div>
      <p className="text-charcoal leading-relaxed max-w-3xl" style={{ marginTop: 32 }}>For local ordering and access questions, read the <a href="https://www.yourofficefurniture.com.au/pages/office-furniture-newcastle-hunter" className="text-dark-teal underline font-semibold">YOF Newcastle and Hunter buying guide</a>. Product availability, timing, address eligibility and installation are confirmed for the actual order. Concept plans and renders depend on project suitability and an agreed scope.</p>
    </div></section>

    <section className="bg-light-teal" style={SEC}><div className={WRAP} style={PAD}><h2 className="text-near-black text-3xl mb-6">Planning a Central Coast workplace?</h2><p className="text-charcoal leading-relaxed mb-5">Explore our regional service guide for project scope, quote preparation and site-specific delivery questions.</p><Link className="text-dark-teal font-semibold underline underline-offset-4" href="/office-furniture-central-coast">Central Coast office furniture planning and supply</Link></div></section>
    <section className="bg-warm-grey" style={SEC}><div className={WRAP} style={PAD}><SectionLabel>Planning office furniture in Newcastle</SectionLabel><h2 className="text-near-black leading-tight max-w-3xl" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 20, marginBottom: 24, scrollMarginTop: 136 }}>Start with a usable brief, then compare the installed quote.</h2><p className="text-charcoal leading-relaxed max-w-3xl" style={{ marginBottom: 20 }}>For a Newcastle, Lake Macquarie or Hunter office, send the floor plan, suburb, team size, furniture you want to retain and target move-in date. We can plan workstations, ergonomic seating, meeting rooms and storage around those requirements.</p><p className="text-charcoal leading-relaxed max-w-3xl">Confirm the delivery address, lift or stair access, loading arrangements and any building booking rules early. Compare product specifications, freight, installation, packaging removal and lead times together, so the quote reflects the whole job.</p></div></section>

    <FurnitureAcoustics />
    <HunterFurnitureJourney />

    <section aria-labelledby="furniture-delivery-network" className="bg-white" style={SEC}><div className={`${WRAP} grid lg:grid-cols-2 gap-10 items-center`} style={PAD}>
      <Image src="/images/blog/yos-furniture-delivery-installation-truck.jpg" alt="Your Office Space furniture delivery truck" width={1280} height={1280} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-auto rounded-2xl" />
      <div><SectionLabel>Delivery and installation</SectionLabel><h2 id="furniture-delivery-network" className="text-near-black leading-tight mt-3 mb-6" style={{ fontSize: 'clamp(2rem,4vw,3.25rem)' }}>From Newcastle to your next workplace.</h2><p className="text-charcoal leading-relaxed mb-5">We coordinate office furniture delivery and installation through trusted contractors and team members, locally in Newcastle and the Hunter and across major Australian capital cities and regional hubs.</p><p className="text-charcoal leading-relaxed mb-6">Sydney, Melbourne, Brisbane, Adelaide, Perth, Canberra, Hobart and Darwin project enquiries are assessed individually. Freight, site access, installation scope, availability and timing are confirmed before booking. Project quotes are separate from standard online checkout delivery.</p><div className="flex flex-wrap gap-4"><Link href="#furniture-enquiry" className="inline-flex items-center justify-center rounded-lg bg-action-teal text-white font-semibold text-center focus-visible:outline-2 focus-visible:outline-offset-4" style={{ padding: '1rem 1.5rem', minHeight: 56, maxWidth: '100%', lineHeight: 1.5 }}>Request a project quote</Link><Link href="/blog/office-furniture-delivery-installation-australia" className="text-dark-teal font-semibold underline underline-offset-4 self-center">How our delivery and installation network works</Link></div></div>
    </div></section>

    <section className="bg-white" style={SEC} aria-labelledby="cardiff-reception-case"><div className={`${WRAP} grid lg:grid-cols-2 gap-10 items-center`} style={PAD}>
      <Image src="/images/case-studies/cardiff-reception/reception-overview.webp" alt="Completed Cardiff reception with timber-look counter, visitor seating and a round table supplied and installed by Your Office Furniture" width={720} height={1280} sizes="(min-width: 1024px) 50vw, 100vw" style={{ width: '100%', height: 'auto', maxHeight: 720, objectFit: 'contain', borderRadius: 16 }} />
      <div><SectionLabel onLight>Completed local furniture work</SectionLabel><h2 id="cardiff-reception-case" className="text-near-black font-bold" style={{ fontSize: 'clamp(2rem,4vw,3rem)', lineHeight: 1.2, marginTop: 20, marginBottom: 24 }}>A Cardiff reception, supplied and installed.</h2>
      <p className="text-charcoal leading-relaxed" style={{ marginBottom: 20 }}>Your Office Furniture supplied and installed the reception desk, visitor chairs and round table for Total Fitouts Newcastle at a Cardiff business.</p>
      <dl className="text-charcoal leading-relaxed" style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr)', gap: '12px 20px', marginBottom: 24 }}><dt className="font-semibold">Location</dt><dd>Cardiff, Lake Macquarie</dd><dt className="font-semibold">Our role</dt><dd>Furniture supply and installation</dd><dt className="font-semibold">Completed</dt><dd>Reception stage</dd><dt className="font-semibold">Next stage</dt><dd>Height-adjustable desks and extra workstations for the growing team</dd></dl>
      <p className="text-charcoal leading-relaxed" style={{ marginBottom: 24 }}>The photographs show the completed reception. The wider desk and workstation stage is separate from the completed furniture shown here.</p><Link href="/case-studies/cardiff-reception-makeover-office-furniture-newcastle" className="inline-flex rounded-lg bg-action-teal text-white font-semibold text-center items-center justify-center" style={{ padding: '1rem 1.5rem', minHeight: 48, lineHeight: 1.5 }}>See the Cardiff furniture case study</Link></div>
    </div></section>

    {customWorkstationCase && <section className="bg-warm-grey" style={SEC} aria-labelledby="custom-workstation-case"><div className={`${WRAP} grid lg:grid-cols-2 gap-10 items-center`} style={PAD}>
      <Image src="/images/case-studies/powellect/completed-workstation.webp" alt="Completed custom corner workstation and wall-mounted bookcase at Powellect in Broadmeadow, Newcastle" width={960} height={1280} sizes="(min-width: 1024px) 45vw, 90vw" style={{ width: '100%', height: 'auto', maxHeight: 640, objectFit: 'contain', borderRadius: 16 }} />
      <div><SectionLabel onLight>Custom furniture in Newcastle</SectionLabel><h2 id="custom-workstation-case" className="text-near-black font-bold leading-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 20, marginBottom: 24 }}>A workstation designed around the room.</h2><p className="text-charcoal text-lg leading-relaxed" style={{ marginBottom: 24 }}>{customWorkstationCase.excerpt}</p><Button href={`/case-studies/${customWorkstationCase.slug}`} variant="outline">See the Broadmeadow workstation</Button></div>
    </div></section>}

    {boardroomCase && <section className="bg-white" style={SEC} aria-labelledby="furniture-boardroom-case"><div className={`${WRAP} grid lg:grid-cols-2 gap-12`} style={PAD}>
      <div><SectionLabel onLight>Boardroom furniture in practice</SectionLabel><h2 id="furniture-boardroom-case" className="text-near-black leading-tight" style={{ scrollMarginTop: 136, fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 20, marginBottom: 24 }}>A boardroom refurbishment at DBT’s Warners Bay headquarters.</h2>
        <p className="text-charcoal text-lg leading-relaxed" style={{ marginBottom: 24 }}>{boardroomCase.excerpt}</p>
        <p className="text-charcoal leading-relaxed" style={{ marginBottom: 28 }}>Read the confirmed project scope and the client’s feedback, then bring your measured room plan, retained furniture and requirements to your own boardroom brief.</p>
        <div className="furniture-case-actions flex flex-col sm:items-start gap-4"><Button href={`/case-studies/${boardroomCase.slug}`} variant="outline">Read the DBT case study</Button><Button href="#furniture-enquiry" variant="primary">Discuss boardroom furniture</Button></div>
      </div>
      <figure className="bg-warm-grey rounded-2xl" style={{ padding: 'clamp(1.5rem,3vw,2.5rem)' }}>
        {boardroomCase.logo && <Image src={boardroomCase.logo} alt="Dynamic Business Technologies client logo" width={320} height={160} className="object-contain" style={{ maxWidth: '100%', height: 'auto', marginBottom: 28 }} />}
        {boardroomCase.quote?.approvedForPublication && <><blockquote className="text-near-black text-xl leading-relaxed">“{boardroomCase.quote.text}”</blockquote><figcaption className="text-charcoal leading-relaxed" style={{ marginTop: 24 }}>{boardroomCase.quote.attribution}{boardroomCase.quote.source && <><br /><a href={boardroomCase.quote.source} target="_blank" rel="noopener noreferrer" className="text-action-teal font-semibold underline underline-offset-4" style={{ display: 'inline-block', marginTop: 16 }}>Read the original Google review<span className="sr-only"> (opens in a new tab)</span></a></>}</figcaption></>}
      </figure>
    </div></section>}

    <section className="bg-white" style={SEC}><div className={WRAP} style={PAD}>
      <FadeIn><SectionLabel>What we specify</SectionLabel><h2 id="furniture-ranges" className="text-near-black mt-3 mb-12 max-w-3xl leading-tight" style={{ scrollMarginTop: 136, fontSize: 'clamp(2rem,4vw,3.5rem)' }}>Every setting has a job to do.</h2></FadeIn>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{CATEGORIES.map(([title, body, tip, href, label, collection], index) => <FadeIn key={title} delay={index * 50}><article className="furniture-category-card h-full bg-warm-grey rounded-2xl" style={{ padding: 28 }}><p className="text-action-teal font-bold text-sm" style={{ marginBottom: 20 }}>{String(index + 1).padStart(2, '0')}</p><h3 className="text-near-black text-xl" style={{ marginBottom: 12 }}>{title}</h3><p className="text-charcoal leading-relaxed">{body}</p><p className="text-charcoal leading-relaxed" style={{ marginTop: 20 }}><strong>Helpful brief detail: </strong>{tip}</p><Link href={href} className="text-action-teal font-semibold underline underline-offset-4" style={{ display: 'inline-block', marginTop: 20 }}>{label}</Link><a href={`https://www.yourofficefurniture.com.au/collections/${collection}`} className="text-dark-teal font-semibold underline underline-offset-4" style={{ display: 'block', marginTop: 16 }}>Shop {title.toLowerCase()} at YOF</a></article></FadeIn>)}</div>
    </div></section>

    <section className="bg-light-teal" style={SEC}><div className={`${WRAP} grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`} style={PAD}>
      <FadeIn><div className="relative min-h-[360px] overflow-hidden rounded-3xl"><Image src="/images/furniture/burgtec-room-workstations.jpg" alt="Customisable commercial workstations in a completed office" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div></FadeIn>
      <FadeIn delay={100}><SectionLabel>Made for your space</SectionLabel><h2 className="text-near-black mt-3 leading-tight" style={{ fontSize: 'clamp(2rem,4vw,4rem)' }}>More choice, properly coordinated.</h2><div className="mt-6 space-y-5 text-charcoal leading-relaxed text-lg"><p>We source across established commercial manufacturers and wholesale ranges, with made-to-order sizes, finishes and configurations where the brief calls for them.</p><p>We quote, supply and coordinate installation so product, access, placement and programme are resolved before delivery day.</p></div></FadeIn>
    </div></section>

    <section className="bg-white" style={SEC}><div className={WRAP} style={PAD}><FadeIn><SectionLabel>Workplace inspiration</SectionLabel><h2 className="text-near-black mt-3 mb-12 max-w-3xl leading-tight" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>See how different settings work together.</h2></FadeIn><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{[
      ['/images/furniture/space-wsi-workstations.jpg', 'Workstations arranged for focused individual work'],
      ['/images/furniture/burgtec-room-collaboration.jpg', 'Informal collaboration setting with commercial furniture'],
      ['/images/furniture/dbt-boardroom.jpg', 'Boardroom table, seating and joinery'],
      ['/images/furniture/space-bendigo-detail.jpg', 'Detailed breakout and meeting furniture setting'],
      ['/images/furniture/burgtec-open-plan.jpg', 'Open-plan workplace furniture and storage'],
      ['/images/furniture/space-pillowtalk-b.jpg', 'Commercial lounge and flexible meeting setting'],
    ].map(([src, alt], index) => <FadeIn key={src} delay={index * 50}><figure className="group relative min-h-[20rem] overflow-hidden rounded-2xl"><Image src={src} alt={alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none" /><figcaption className="absolute inset-x-0 bottom-0 bg-near-black/85 p-5 text-sm font-semibold text-white">{alt}</figcaption></figure></FadeIn>)}</div></div></section>

    <section className="bg-near-black" style={SEC}><div className={WRAP} style={PAD}>
      <FadeIn><SectionLabel>How it works</SectionLabel><h2 className="text-white mt-3 mb-12 max-w-3xl leading-tight" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>From product brief to installed workplace.</h2></FadeIn>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">{[
        ['Brief', 'Headcount, layout, use, budget, timing and existing furniture.'],
        ['Specify & sample', 'Suitable products and finishes are shortlisted and samples arranged where available.'],
        ['Quote', 'Products, quantities, finishes, delivery, installation and exclusions are recorded.'],
        ['Deliver & install', 'Site access, delivery sequence, placement and completion are coordinated.'],
      ].map(([title, body], index) => <FadeIn key={title} delay={index * 60}><article className="h-full border border-white/15 rounded-2xl p-7"><p className="text-teal font-bold text-sm mb-5">0{index + 1}</p><h3 className="text-white text-xl mb-3">{title}</h3><p className="text-white/70 leading-relaxed">{body}</p></article></FadeIn>)}</div>
    </div></section>

    <section className="bg-white" style={SEC}><div className={`${WRAP} grid grid-cols-1 lg:grid-cols-2 gap-12`} style={PAD}>
      <FadeIn><SectionLabel>Furnish without a fit out</SectionLabel><h2 className="text-near-black mt-3 leading-tight" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>Staying put can still work better.</h2></FadeIn>
      <FadeIn delay={100}><div><p className="text-charcoal text-lg leading-relaxed mb-7">A furniture brief can refresh an existing workplace without construction. We can help replace worn settings, improve ergonomics, support growth or standardise furniture across multiple locations.</p><p className="text-charcoal leading-relaxed">Trade and bulk requirements are assessed against quantity, specification, delivery location and programme.</p></div></FadeIn>
    </div></section>

    <section className="bg-warm-grey" style={SEC}><div className={WRAP} style={PAD}><div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row gap-8 items-start lg:items-center"><div className="flex-1"><SectionLabel>More than furniture?</SectionLabel><h2 className="text-near-black mt-3 mb-3 text-3xl">Planning building work as well?</h2><p className="text-charcoal leading-relaxed">Our separate fit out service provides client-side project management across brief, budget, design, procurement and delivery.</p></div><Button href="/office-fitout" variant="outline" size="lg">Explore fit out</Button></div></div></section>
    <section className="bg-white" style={SEC} aria-labelledby="furniture-buying-pack"><div className={WRAP} style={PAD}>
      <SectionLabel onLight>Office furniture Newcastle: buying resources</SectionLabel>
      <h2 id="furniture-buying-pack" className="text-near-black text-3xl" style={{ marginTop: 20, marginBottom: 24, scrollMarginTop: 136 }}>A complete order starts with a complete brief.</h2>
      <p className="text-charcoal leading-relaxed max-w-3xl" style={{ marginBottom: 24 }}>Use our Newcastle buying guide and four-page planning pack to list each room, compare what is included in supplier quotes and record delivery checks. Keep retained furniture, optional additions and unconfirmed dates visible.</p>
      <div className="flex flex-col sm:flex-row gap-4"><Button href="/blog/office-furniture-newcastle" variant="primary">Read the Newcastle buying guide</Button><Button href="/guides/furniture-ordering-checklist.pdf" variant="outline">Download the furniture pack (PDF)</Button></div>
      <p className="text-charcoal text-sm" style={{ marginTop: 20 }}>12 checks, a product schedule, quote comparison and delivery record. No email required. Availability, suitability and installation scope are confirmed for your order.</p>
    </div></section>
    <section className="bg-warm-grey" style={SEC} aria-labelledby="office-desks-newcastle"><div className={WRAP} style={PAD}>
      <SectionLabel onLight>Office desks Newcastle</SectionLabel>
      <h2 id="office-desks-newcastle" className="text-near-black text-3xl" style={{ marginTop: 20, marginBottom: 24 }}>Measure the workstation before choosing the desk.</h2>
      <p className="text-charcoal leading-relaxed max-w-3xl" style={{ marginBottom: 20 }}>Compare straight desks, corner returns, sit-stand desks and shared workstations against the tasks, equipment and measured layout. Confirm the exact dimensions, orientation, accessories, delivery route and installation scope before ordering.</p>
      <p className="text-charcoal leading-relaxed max-w-3xl" style={{ marginBottom: 24 }}>For a single desk, browse the current <a href="https://www.yourofficefurniture.com.au/collections/workstations" className="text-action-teal underline font-semibold">YOF workstation range</a>. For a team or mixed layout, send the floor plan, quantities, retained furniture and target date for a project quote. Product availability and suitability are confirmed for the brief.</p>
      <div className="flex flex-col sm:flex-row gap-4"><Button href="/blog/office-desks-newcastle" variant="primary">Read the Newcastle desk guide</Button><Button href="/guides/office-desk-buying-checklist-newcastle.pdf" variant="outline">Download the desk checklist (PDF)</Button></div>
    </div></section>
    <section className="bg-white" style={SEC} aria-labelledby="office-chairs-newcastle"><div className={WRAP} style={PAD}>
      <SectionLabel onLight>Office chairs Newcastle</SectionLabel>
      <h2 id="office-chairs-newcastle" className="text-near-black text-3xl" style={{ marginTop: 20, marginBottom: 24 }}>Compare the chair with the person, task and desk.</h2>
      <p className="text-charcoal leading-relaxed max-w-3xl" style={{ marginBottom: 20 }}>Task seating, meeting chairs and visitor seating serve different purposes. Record adjustment needs, the existing workstation and written product specifications. Ask about demonstration or assessment options where available; trial and return terms must be confirmed for the actual product.</p>
      <p className="text-charcoal leading-relaxed max-w-3xl" style={{ marginBottom: 24 }}>Browse <a href="https://www.yourofficefurniture.com.au/collections/seating" className="text-action-teal underline font-semibold">YOF seating</a> or discuss a coordinated chair order. The buying checklist helps compare model, adjustments, intended use, delivered scope and support. Seek appropriate advice for individual ergonomic or health concerns.</p>
      <div className="flex flex-col sm:flex-row gap-4"><Button href="/blog/office-chairs-newcastle" variant="primary">Read the Newcastle chair guide</Button><Button href="/guides/office-chair-buying-checklist-newcastle.pdf" variant="outline">Download the chair checklist (PDF)</Button></div>
    </div></section>
    <section className="bg-light-teal" style={SEC} aria-labelledby="furniture-team"><div className={`${WRAP} grid lg:grid-cols-2 gap-12`} style={PAD}>
      <div><SectionLabel onLight>Your furniture team</SectionLabel><h2 id="furniture-team" className="text-near-black leading-tight scroll-mt-24" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 20, marginBottom: 24, scrollMarginTop: 136 }}>A clear brief, with people behind it.</h2><p className="text-charcoal leading-relaxed">Frank Smith, Head of Furniture, guides workplace briefs, product selection, schedules and delivery requirements. Bring the floor plan, retained items, budget and target date so the next decisions can be made together.</p><Link href="/about" className="text-dark-teal font-semibold underline underline-offset-4" style={{ display: 'inline-block', marginTop: 20 }}>Meet Frank and the YOS team</Link><p className="text-charcoal leading-relaxed" style={{ marginTop: 24 }}>Review samples and supplier showroom options where available. The actual product, finish, quantity and installation scope are confirmed in your quote; a photograph is inspiration rather than a verified furniture schedule.</p></div>
      <figure className="bg-white rounded-2xl" style={{ padding: 28 }}><p className="text-dark-teal font-semibold" style={{ marginBottom: 20 }}>Existing YOS client feedback</p><blockquote className="text-near-black text-xl leading-relaxed">“{FURNITURE_REVIEW.quote}”</blockquote><figcaption className="text-charcoal" style={{ marginTop: 24 }}><strong>{FURNITURE_REVIEW.name}</strong><br />{FURNITURE_REVIEW.organisation}<br /><a href={FURNITURE_REVIEW.source} target="_blank" rel="noopener noreferrer" className="text-dark-teal font-semibold underline underline-offset-4" style={{ display: 'inline-block', marginTop: 16 }}>Read the original Google review<span className="sr-only"> (opens in a new tab)</span></a></figcaption></figure>
    </div></section>
    <PlanningResources kind="furniture" />
    <CatalogueCards />
    <BlogTopicGuides clusterId="office-furniture-newcastle" />
    <div id="furniture-faq" style={{ scrollMarginTop: 136 }}><ServiceFaq items={FAQS} /></div>
    <ServiceEnquiry id="furniture-enquiry" service="Furniture" entryPage="/furniture" title="Discuss your furniture project." description="From a reception refresh to a complete workplace, tell us what you need. We can help clarify the furniture, layout and delivery brief before preparing a project proposal." prompts={['Your suburb, rooms and approximate quantities.', 'Furniture you want to retain, and any layout or access questions.', 'Your preferred timing and budget, if known.']} placeholder="What does your workplace need? Add a suburb, approximate quantities or target date if you know them." nextSteps={[
      { title: 'Tell us what you need.', description: 'Start with your name and email. A floor plan, product schedule or budget can follow when available.' },
      { title: 'Clarify the furniture brief.', description: 'We discuss the people, space, product requirements and delivery or installation needs with you.' },
      { title: 'Review the proposal.', description: 'Check the proposed items, finishes, pricing, availability and delivery scope before deciding to order.' },
    ]} evidence={[
      { title: 'Cardiff reception: supply and installation', href: '/case-studies/cardiff-reception-makeover-office-furniture-newcastle', description: 'Reception furniture supplied and installed by Your Office Furniture for a Cardiff business, working with Total Fitouts Newcastle. The later workstation stage is separate.' },
      { title: 'DBT boardroom: table, chairs and joinery', href: '/case-studies/dbt-boardroom-refresh', description: 'A 2025 boardroom refurbishment at Dynamic Business Technologies in Warners Bay, with the confirmed furniture scope and client feedback.' },
    ]} />
  <section className="bg-light-teal" style={SEC}><div className={WRAP} style={PAD}><h2 className="text-near-black text-3xl mb-6">Planning furniture for a 2027 design project?</h2><p className="text-charcoal leading-relaxed mb-5">Custom powder coating at no extra cost on all workstation frames and table frames. Made to order, allow 10 to 12 weeks. Colour, finish and the delivery program are confirmed in the project quote.</p><Link href="/designer-furniture" className="text-dark-teal font-semibold underline underline-offset-4">Architects and designers: explore the frame finish offer</Link></div></section>
  <FurniturePlanningGuides />
      </main><Footer /></>
}
