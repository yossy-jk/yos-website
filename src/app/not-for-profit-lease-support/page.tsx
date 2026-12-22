import { markdownAddress } from '@/lib/markdown-address'
import { connection } from 'next/server'
import { nfpApplicationsOpen, NFP_OFFER_CLOSES_AT } from '@/lib/nfp-offer'
import Image from 'next/image'
import Link from 'next/link'
import PublicEmailLink from '@/components/PublicEmailLink'
import ContentBreadcrumbs from '@/components/ContentBreadcrumbs'
import NotForProfitForm from '@/components/NotForProfitForm'
import ServiceFaq from '@/components/ServiceFaq'
import { ORGANIZATION_SCHEMA, ORGANIZATION_ID } from '@/lib/site-schema'
import { withPageSeo } from '@/lib/page-seo'
import { CONTACT, DISCOVERY_BOOKING_URL } from '@/lib/constants'
import { TENANT_OFFER } from '@/lib/tenant-offer'
import styles from './property-support.module.css'

export const metadata = withPageSeo({
  title: 'Not-for-Profit Property Support Newcastle 2027 | YOS',
  description: 'Property strategy and tenant representation for Newcastle and Hunter not-for-profits. Apply by 23 December for pro bono support in 2027, valued at $5,000 to $10,000 ex GST.',
  alternates: { canonical: 'https://www.yourofficespace.au/not-for-profit-lease-support' , types: { 'text/markdown': markdownAddress('https://www.yourofficespace.au/not-for-profit-lease-support') } },
})

const benefits = [
  { title: 'Give your team its time back', text: 'Let YOS coordinate agent conversations, shortlisting, inspections and follow-ups within the agreed scope. Your leaders can spend less time chasing premises and more time supporting clients and delivering your purpose.' },
  { title: 'Stay ahead of compliance questions', text: 'Bring lease obligations, premises requirements, key dates and outstanding checks into one coordinated process. We help involve your solicitor and appropriate specialists so important questions are addressed before you commit.' },
  { title: 'Work towards the strongest suitable deal', text: 'Have someone on your side comparing total occupancy costs and negotiating rent, incentives, landlord works and lease options against your brief. The aim is the best available fit for your needs and budget, rather than simply accepting the headline rent.' },
]

const stages = [
  { title: 'Property strategy', text: 'Start with the people you serve, your team, funding outlook and plans for 2027. Turn those needs into a premises brief, priorities and a decision timeline.' },
  { title: 'Understand the current lease', text: 'Bring together key dates, occupancy costs and commercial questions. Identify matters to put to your solicitor, accountant and other appointed advisers before you commit.' },
  { title: 'Stay, renew or relocate', text: 'Compare the practical options against the brief, including access for clients, location, room requirements, whole-of-occupancy costs and the disruption of moving.' },
  { title: 'Tenant representation', text: 'Where a search or renewal is needed, coordinate agent conversations, shortlisting and inspections, then negotiate commercial terms on your organisation’s behalf.' },
  { title: 'Support the decision', text: 'Keep proposals, assumptions, open questions and responsibilities organised so your authorised decision-makers can consider the options with the right professional advice.' },
  { title: 'Plan the next steps', text: 'Connect agreed property decisions with a practical sequence for approvals, any landlord works and the move. Further fitout, furniture or workplace services are separately scoped.' },
]
const faqs = [
  { question: 'What is a fractional property team?', answer: 'It means access to an outsourced property team for an agreed scope, rather than hiring a full-time internal property role. YOS can help connect property strategy, lease decisions and tenant representation while your organisation retains authority over its decisions.' },
  { question: 'Who is the 2027 offer for?', answer: 'The offer is for a not-for-profit organisation operating in Newcastle or the Hunter that needs help with its commercial premises strategy, a lease renewal or a property search for 2027. Tell us about your organisation, location, property needs and key dates. YOS will confirm eligibility and the appropriate scope with applicants.' },
  { question: 'What is the value of the pro bono support?', answer: 'YOS is offering one selected organisation tenant representation and property strategy support typically valued at $5,000 to $10,000 excluding GST, depending on the agreed scope. No YOS professional fee is charged for the accepted pro bono scope. This is a professional service offer, not a cash grant.' },
  { question: 'Does the offer cover rent, legal fees or fitout costs?', answer: 'No. Rent, outgoings, legal advice, specialist reports, statutory charges, fitout, furniture and other third-party costs are outside the pro bono YOS professional fee unless expressly included in the written scope. Any additional services and costs require agreement before proceeding.' },
  { question: 'Can YOS ensure our premises and lease are compliant?', answer: 'YOS helps identify commercial questions, coordinate checks and keep actions and responsibilities visible. Your solicitor advises on lease wording and legal obligations, and appropriately qualified specialists advise on planning, building, accessibility and other technical requirements. Your organisation and its authorised decision-makers retain their responsibilities. Compliance or a particular negotiated outcome is not guaranteed.' },
  { question: 'What does YOS ask in return?', answer: 'We ask the selected organisation to consider sharing the project as a case study. Any client name, photos, project details or quotes would be published only with your permission and approval, with confidential information protected. After the work, you are welcome to leave an honest Google review reflecting your experience. A review is entirely optional, no positive rating is expected, and the pro bono support is not conditional on a review.' },
  { question: 'When do applications close and what happens next?', answer: 'Applications close on 23 December 2026 for support in 2027. YOS reviews applications and contacts relevant applicants to discuss their needs, timing and fit with the available support. One organisation will be selected and the scope confirmed in writing. Applying does not guarantee selection or appoint YOS as your agent.' },
]

export default async function NotForProfitPage() {
  await connection()
  const applicationsOpen = nfpApplicationsOpen()
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [ORGANIZATION_SCHEMA, { '@type': 'Service', name: 'Not-for-profit property strategy and tenant representation', description: 'Outsourced property strategy and tenant representation for not-for-profits in Newcastle and the Hunter, with one pro bono professional service offer for 2027.', provider: { '@id': ORGANIZATION_ID }, areaServed: [{ '@type': 'City', name: 'Newcastle' }, { '@type': 'Place', name: 'Hunter Region' }], url: 'https://www.yourofficespace.au/not-for-profit-lease-support' }] }).replace(/</g, '\\u003c') }} />
    <section className={styles.hero}>
      <div className={styles.wrap}>
        <ContentBreadcrumbs title="Not-for-profit property support" path="/not-for-profit-lease-support" />
        <p className={styles.eyebrow}>Newcastle and the Hunter | 2027 pro bono offer</p>
        {!applicationsOpen && <p className={styles.closed}>Applications for this round closed on 23 December 2026. You can contact YOS about other property support.</p>}
        <h1>Your property team.<br /><span>More time for your purpose.</span></h1>
        <p className={styles.intro}>Property strategy and tenant representation for not-for-profits. We help you work through the premises decisions, so your people can stay focused on the clients and communities you support.</p>
        <div className={styles.actions}><a className={styles.primary} href="#apply">{applicationsOpen ? 'Apply for 2027 support' : 'View application status'}</a><a className={styles.lightLink} href="#property-team">Explore the property team</a></div>
        <p className={styles.deadline}>Applications close <time dateTime="2026-12-23">23 December 2026</time>.</p>
      </div>
    </section>

    <section className={styles.offer} aria-labelledby="offer-heading"><div className={styles.wrap}>
      <p className={styles.eyebrow}>One local organisation. An agreed property brief.</p>
      <h2 id="offer-heading">Put property expertise behind your 2027 plans.</h2>
      <div className={styles.offerGrid}><div><p className={styles.value}>$5,000 to $10,000 <span>excluding GST</span></p><p>Typical value of the proposed tenant representation and property strategy support, depending on the agreed scope.</p></div><div><h3>No YOS professional fee for the selected organisation.</h3><p>We are offering one Newcastle or Hunter not-for-profit an agreed pro bono scope for 2027. Tell us where your property decisions are taking time, creating uncertainty or holding up your plans.</p><p>This covers YOS’s agreed professional service. It is not a cash grant or payment towards rent. Legal advice and other third-party costs remain separate.</p></div></div>
      <a className={styles.darkButton} href="#apply">Tell us what your organisation needs</a>
    </div></section>

    <section className={styles.softSection} aria-labelledby="apply-heading"><div className={`${styles.wrap} ${styles.applicationGrid}`}>
      <div><p className={styles.eyebrow}>Applications close 23 December 2026</p><h2 id="apply-heading">Apply for free property support.</h2><p>Start with your name, organisation, email and a few words about your property needs. You can add more detail if you have it. We will talk through the rest with you.</p><p>Your application goes to the YOS team. We may contact you to clarify the brief and eligibility. Applying does not subscribe you to marketing.</p><figure className={styles.adviser}><Image src="/team/joe-kelley.jpg" alt="Joe Kelley, Director of Your Office Space" width={800} height={800} sizes="(max-width: 900px) 180px, 220px" /><figcaption>Joe Kelley, Director. Your first property conversation starts here.</figcaption></figure><p><strong>Prefer to talk first?</strong><br /><a className={styles.textLink} href={`tel:${CONTACT.phone.replace(/\D/g,'')}`}>{CONTACT.phone}</a><br /><PublicEmailLink email={CONTACT.email} className={styles.textLink} /></p><a className={styles.textLink} href={DISCOVERY_BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a Clarity Call<span className="sr-only"> (opens in a new tab)</span></a></div>
      <div className={styles.formCard} id="apply" data-application-closes-at={NFP_OFFER_CLOSES_AT} tabIndex={-1} aria-label="2027 not-for-profit property support application">{applicationsOpen ? <NotForProfitForm /> : <div role="status"><h3>Applications have closed.</h3><p>The 2027 pro bono application period ended on 23 December 2026. Contact YOS to discuss other property support; any new scope and fees will be agreed separately.</p><Link className={styles.textLink} href="/contact#contact-enquiry">Contact the team</Link></div>}</div>
    </div></section>


    <section className={styles.section} aria-labelledby="benefits-heading"><div className={styles.wrap}>
      <p className={styles.eyebrow}>What your organisation gets</p><h2 id="benefits-heading">More time for clients. Clearer checks. Someone negotiating for you.</h2>
      <div className={styles.grid}>{benefits.map(benefit=><article className={styles.card} key={benefit.title}><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}</div>
      <p className={styles.afterGrid}>Our role is to reduce the property workload, coordinate the right advice and represent your commercial interests. Time savings depend on the brief. Your appointed advisers confirm compliance matters, and no particular lease outcome or saving is guaranteed.</p>
      <a className={styles.darkButton} href="#apply">Put your organisation forward</a>
    </div></section>

    <section className={styles.section} aria-labelledby="experience-heading"><div className={`${styles.wrap} ${styles.proofGrid}`}>
      <div><Image src="/images/relationships/recovery-station.jpg" alt="Recovery Station logo" width={294} height={165} className={styles.logo} /><p className={styles.eyebrow}>Client case study | Recovery Station</p><h2 id="experience-heading">From six months searching to a suitable clinical space.</h2>
        <p>Recovery Station had spent six months looking for clinical and office premises around Maitland. Suitable opportunities were moving quickly, and the business kept missing out.</p>
        <p>Engaged in March 2026, YOS assessed five potential properties and worked with its agent network. When a larger tenancy could be split, Recovery Station received the first opportunity to consider the smaller space before it went to market.</p>
        <ul className={styles.outcomes}><li><strong>A space that fitted the brief:</strong> approximately 100 square metres in an established East Maitland medical centre, with two existing clinical rooms, reception access straight off the car park and shared amenities.</li><li><strong>Negotiated commercial value:</strong> a successful rent-free period and agreed landlord works before execution.</li><li><strong>Consistent follow-up:</strong> regular communication with the agent kept negotiations moving while the building owner was overseas.</li><li><strong>A lease signed in August 2026:</strong> Recovery Station completed the final lease review and retained control of its decision.</li></ul>
        <p>The practical value was a coordinated search, a suitable tenancy and commercial terms negotiated on the client’s behalf. This is an example of tenant representation, not a promised result or a previous recipient of this pro bono offer.</p>
        <Link className={styles.textLink} href="/case-studies/recovery-station-east-maitland-tenant-representation">Read the full Recovery Station case study</Link>
      </div>
      <figure className={styles.quote}><p className={styles.eyebrow}>In the client’s words</p><blockquote>
        <p>“I cannot recommend Joe from Your Office Space highly enough.</p>
        <p>We had never used a tenant representative before, but after working with Joe, I can honestly say it was absolutely worth it. He was there every step of the way, from helping us find the right property, through to supporting us with the lease process and making sure we were clear on our rights, interests and options before signing.</p>
        <p>Joe knows commercial leasing inside out. He picked up things we may not have noticed, explained them clearly, and helped us feel informed and confident in our decisions.</p>
        <p>His support also went well beyond finding the premises. He connected us with people for the fit-out, office furniture, cleaners and other practical things that made the transition so much easier.</p>
        <p>For us, it meant we could stay focused on our core business while knowing the property side was being properly managed.</p>
        <p>A genuine thank you to Joe for excellent service. We are very grateful and would happily recommend Your Office Space to any business looking for the right premises.”</p>
      </blockquote><figcaption>Beth Gwalter, Founding Director, Recovery Station</figcaption><a className={styles.textLink} href="https://share.google/0lpk1QW50JwpUsbRu" target="_blank" rel="noopener noreferrer">Read the original Google review<span className="sr-only"> (opens in a new tab)</span></a></figure>
    </div></section>

    <section className={styles.softSection} aria-labelledby="sharing-heading"><div className={styles.wrap}>
      <p className={styles.eyebrow}>What we ask</p><h2 id="sharing-heading">Help us show what good property support can make possible.</h2>
      <p className={styles.lead}>We would love the opportunity to share the project as a case study, so other organisations can see what the process involves and what it achieved.</p>
      <p>We will agree any case study with you first. Your organisation’s name, photos, project details and quotes will only be published with your permission and approval. Confidential information stays private.</p>
      <p>Once the work is complete, you are welcome to leave an honest Google review about your experience. This is entirely optional. No positive rating is expected, and receiving the pro bono support does not depend on leaving a review.</p>
    </div></section>

    <div className={styles.photoBreak}><figure className={styles.wrap}><Image src="/images/nfp/workplace.webp" alt="A compact office with a desk, storage and visitor seating" width={1400} height={933} sizes="(max-width: 1200px) 100vw, 1100px" /><figcaption>Space to support your organisation’s work. Illustrative stock image by <a href="https://unsplash.com/photos/an-empty-office-with-a-desk-and-chairs-GGWYYHbfi2s">Alex Tyson / Unsplash</a>, not a YOS client site.</figcaption></figure></div>

    <section className={styles.section} id="property-team"><div className={styles.wrap}>
      <p className={styles.eyebrow}>Your fractional property team</p><h2>From the first property question to a clear next step.</h2>
      <p className={styles.lead}>You do not need to build an internal property department to have someone working on your side. We bring the property work into an agreed brief, coordinate the commercial process and keep the decisions with your organisation.</p>
      <div className={styles.grid}>{stages.map((stage,index)=><article className={styles.card} key={stage.title}><p className={styles.number}>{String(index+1).padStart(2,'0')}</p><h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div>
      <p className={styles.afterGrid}>The pro bono appointment will specify which activities are included. It does not provide unlimited ongoing property management or automatically include every YOS service.</p>
      <Link className={styles.textLink} href="/tenant-rep">Explore how tenant representation works</Link>
    </div></section>

    <div className={styles.photoBreak}><figure className={styles.wrap}><Image src="/images/nfp/meeting-room.webp" alt="Shared office desks with task chairs and natural light" width={1400} height={2100} sizes="(max-width: 1200px) 100vw, 1100px" /><figcaption>Compare how a space could work for your team. Illustrative stock image by <a href="https://unsplash.com/photos/an-empty-office-with-a-long-table-and-chairs-DeDWCcLUHSs">nrd / Unsplash</a>, not a YOS client site.</figcaption></figure></div>

    <section className={styles.darkSection}><div className={styles.wrap}>
      <p className={styles.eyebrow}>Understand what you are committing to</p><h2>More clarity before a property decision becomes a commitment.</h2>
      <p className={styles.lead}>A headline rent is only one part of a premises decision. Your organisation also needs to understand the proposed terms, the cost of making the space work and the questions that require specialist advice.</p>
      <div className={styles.twoCol}><div><h3>Commercial interests represented</h3><p>In a tenant representation appointment, YOS acts for the occupying organisation. We help compare the options and negotiate commercial terms. The landlord’s leasing agent represents the property owner.</p><ul><li>Keep rent, incentives, outgoings and other occupancy assumptions together.</li><li>Track lease dates, proposed landlord works and unresolved questions.</li><li>Record the instructions and decisions that move negotiations forward.</li></ul></div><div><h3>Compliance questions coordinated</h3><p>We help organise the checks and people needed for the decision. Your solicitor interprets the lease and advises on legal obligations. Appropriate specialists assess the premises and technical requirements.</p><p>YOS does not certify legal, planning or building compliance. Your board and authorised decision-makers remain in control of approvals and commitments.</p></div></div>
      <a className={styles.primary} href="#apply">Discuss your property priorities</a>
    </div></section>


    <section className={styles.softSection}><div className={styles.wrap}><p className={styles.eyebrow}>How the application works</p><h2>A conversation first. A written scope before the work.</h2><div className={styles.grid}>{[
      {title:'Apply by 23 December',text:'Tell us about your organisation, where you operate and the property decisions you face in 2027. No lease upload or private client information is needed.'},
      {title:'Clarify the brief',text:'YOS reviews applications and contacts relevant applicants to discuss timing, needs and the fit with the available support.'},
      {title:'Agree the appointment',text:'One organisation will be selected. Eligibility, the pro bono scope, responsibilities and any external costs are confirmed in writing before engagement.'},
    ].map(step=><article key={step.title} className={styles.card}><h3>{step.title}</h3><p>{step.text}</p></article>)}</div><p className={styles.afterGrid}>Application is not acceptance. No agency agreement is signed through this form, and no lease outcome or saving is guaranteed.</p></div></section>

    <ServiceFaq heading="Questions about the 2027 offer." items={faqs} />


    <section className={styles.section}><div className={styles.wrap}><h2>Ready to put your organisation forward?</h2><a className={styles.darkButton} href="#apply">Go to the short application form</a><h3 className={styles.afterGrid}>Useful while your team considers its next step.</h3><ul className={styles.resources}><li><Link href="/lease-health-check">Lease Health Check</Link></li><li><Link href="/resources/lease-comparison">Compare commercial lease options</Link></li><li><Link href="/resources/fitout-estimator">Fit Out Estimator</Link></li><li><a href="https://www.smallbusiness.nsw.gov.au/help/common-questions/before-you-sign-the-lease">NSW guidance before signing a lease</a></li><li><a href="https://www.acnc.gov.au/for-charities/manage-your-charity/governance-hub/governance-toolkit">ACNC governance resources for charities</a></li></ul><p className={styles.small}>General information only. Advice and requirements depend on your organisation, premises and lease. Retail leasing guidance does not automatically apply to every office or industrial tenancy.</p><p className={styles.small}>{TENANT_OFFER.licence}</p></div></section>
  </>
}
