import { markdownAddress } from '@/lib/markdown-address'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Network, PhoneCall, Smartphone, Wifi, ArrowUpRight, Check } from 'lucide-react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Button from '@/components/Button'
import ContactForm from '@/components/ContactForm'
import ContentBreadcrumbs from '@/components/ContentBreadcrumbs'
import ServiceFaq from '@/components/ServiceFaq'
import { withPageSeo } from '@/lib/page-seo'
import { ORGANIZATION_ID, SITE_URL } from '@/lib/site-schema'
import styles from './page.module.css'

const PATH = '/business-communications-newcastle'
export const metadata: Metadata = withPageSeo({
  title: 'Business NBN, Fibre & Phone Systems Newcastle | YOS',
  description: 'Business NBN, fibre, phone systems and mobiles in Newcastle through YOS and the telecommunications provider. Compare requirements, plan your move and request address-specific options.',
  alternates: { canonical: `${SITE_URL}${PATH}` , types: { 'text/markdown': markdownAddress(`${SITE_URL}${PATH}`) } },
})
const services = [
  { id: 'business-nbn', title: 'Business NBN Newcastle', short: 'Internet for the working day', icon: Wifi, copy: 'Start with the services available at your exact premises, then match the plan to your team’s cloud applications, video calls, uploads and everyday work.' },
  { id: 'business-fibre', title: 'Business fibre Newcastle', short: 'When the connection is critical', icon: Network, copy: 'Explore business fibre where available, with the upload capacity, service commitments and delivery requirements checked against your operations.' },
  { id: 'business-phone-systems', title: 'Business phone systems Newcastle', short: 'Make every call easier to manage', icon: PhoneCall, copy: 'Discuss hosted VoIP, desk phones, call routing and working across devices. Build the phone system around how your customers reach your team.' },
  { id: 'business-mobiles', title: 'Business mobiles', short: 'Connect the people on the move', icon: Smartphone, copy: 'Review mobile requirements alongside office internet and voice. Confirm coverage, devices, data, contract terms and any integration before choosing a service.' },
]
const faqs = [
  { question: 'Can YOS help with business NBN in Newcastle?', answer: 'Yes. YOS takes your requirements and coordinates business NBN enquiries through the telecommunications provider. Availability, access technology, suitable plans, equipment and pricing must be confirmed for the exact premises. Sending an enquiry does not place an order or activate a service.' },
  { question: 'Is business fibre the same as NBN FTTP?', answer: 'Not necessarily. FTTP describes fibre to the premises on the NBN access network. Business fibre can refer to a different service or network, with different bandwidth and support terms. A fibre connection alone does not establish that a service has dedicated bandwidth, symmetrical speeds or a particular service level. Compare the actual quoted product and contract.' },
  { question: 'Can I get Enterprise Ethernet through YOS?', answer: 'Tell us if Enterprise Ethernet is a requirement. The telecommunications provider will need to confirm the specific product and address eligibility before offering it. It is not interchangeable with every business fibre product, and this page does not confirm that it is available at your premises.' },
  { question: 'Can we keep our existing business phone number?', answer: 'Often, but the receiving provider must confirm whether the number can be transferred and arrange the authorised port. Keep the existing service active until the provider confirms the transfer and any related disconnection steps. A move, number type, account details and existing contract obligations can affect the process.' },
  { question: 'What does a Newcastle business phone system cost?', answer: 'The cost depends on users, simultaneous calls, handsets or headsets, software licences, included calls, installation and support. Ask for the minimum total contract cost, GST treatment, setup and porting charges, equipment costs and exit terms. We request a quote against your brief rather than publish an unverified starting price.' },
  { question: 'How long does a business internet or phone changeover take?', answer: 'It depends on service availability, site readiness, any fibre construction, equipment and number transfers. Ask for an address-specific delivery estimate and a cutover plan before committing to your move date. There is no universal activation time or guarantee of uninterrupted service.' },
  { question: 'Will phones and internet work during an outage?', answer: 'Internet-based phones depend on working connectivity and power. Ask the provider to assess backup internet, power and call-diversion options, including what happens to emergency calling. Mobile coverage and backup equipment also have limitations; no solution on this page guarantees continuous service.' },
  { question: 'What is YOS’s relationship with the telecommunications provider?', answer: 'An appointed telecommunications provider supplies the service. YOS helps define your business requirements and coordinate the enquiry. The quote and service agreement must identify the supplier, billing arrangements, installation responsibilities and support contacts before you accept. YOS does not operate the NBN network.' },
  { question: 'Do you help businesses outside Newcastle CBD?', answer: 'We welcome communications enquiries from Newcastle, Lake Macquarie and the Hunter. the telecommunications provider must confirm serviceability, installation arrangements and any on-site support for your address. A regional enquiry is not confirmation that every product is available there.' },
] as const

export default function CommunicationsPage() {
  return <><Nav /><main id="main-content" tabIndex={-1} className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', '@id': `${SITE_URL}${PATH}#service`, name: 'Business communications enquiries in Newcastle', serviceType: ['Business NBN', 'Business fibre', 'Business phone systems', 'Business mobiles'], description: 'YOS coordinates business internet, voice and mobile enquiries through the telecommunications provider, subject to address-specific availability and an agreed service contract.', url: `${SITE_URL}${PATH}`, provider: { '@id': ORGANIZATION_ID }, areaServed: { '@type': 'Place', name: 'Newcastle, Lake Macquarie and the Hunter, NSW' } }) }} />
    <section className={styles.hero}><div className={styles.wrap}>
      <ContentBreadcrumbs title="Business communications Newcastle" path={PATH} />
      <p className={styles.eyebrow}>Newcastle, NSW · Provider-coordinated enquiries</p>
      <div className={styles.heroGrid}><div>
        <h1>Business NBN, fibre and phone systems in Newcastle.</h1>
        <p className={styles.lead}>Get the right connection behind your next business decision.</p>
        <p>Moving premises, replacing a phone system or reviewing an unreliable connection? Your Office Space brings business internet, voice and mobiles into the same conversation as your workplace needs.</p>
        <div className={styles.actions}><Button className={styles.button} href="#communications-enquiry" size="lg">Discuss your communications</Button><a className={styles.heroLink} href="#compare-connections">Compare connection options <ArrowUpRight size={18} aria-hidden="true" /></a></div>
        <p className={styles.note}>Address-specific options and a written quote before you commit. An enquiry does not activate a service.</p>
      </div><aside className={styles.connection} aria-label="Four connected business services"><p className={styles.eyebrow}>Your workplace, connected</p><div className={styles.network}>{services.map(({ id, short, icon: Icon }) => <a key={id} href={`#${id}`}><Icon size={27} aria-hidden="true" /><span>{short}</span><ArrowUpRight size={18} aria-hidden="true" /></a>)}</div><p>One brief. Internet, phones and mobiles considered together.</p></aside></div>
    </div></section>

    <section className={styles.section}><div className={styles.wrap}>
      <p className={styles.eyebrow}>Local workplace knowledge. Specialist telecommunications.</p>
      <h2>A business connection starts with your business.</h2>
      <div className={styles.split}><p>We work with an appointed telecommunications provider. YOS helps turn your operational needs into a clear brief and coordinates the enquiry with the telecommunications provider. Together, we can consider business NBN connections, fibre options, phone systems and mobile requirements.</p><div><p>Tell us where you work, how your team communicates and what needs to change. Availability, products, pricing and delivery timing are confirmed for your site. Your quote must set out who supplies, installs, bills and supports the service.</p></div></div>
      <div className={styles.cards}>{services.map(({ id, title, copy, icon: Icon }) => <article key={id}><Icon size={30} aria-hidden="true" /><h3><a href={`#${id}`}>{title}</a></h3><p>{copy}</p></article>)}</div>
    </div></section>

    <section id="compare-connections" className={`${styles.section} ${styles.tint}`}><div className={styles.wrap}>
      <p className={styles.eyebrow}>Compare the service, not just the speed</p><h2>Business NBN or fibre: what should you choose?</h2>
      <p className={styles.intro}>“Fibre” describes part of the technology. It does not, by itself, tell you the bandwidth, support or resilience you are buying. Start with these differences, then compare the actual quote.</p>
      <div className={styles.comparison}>
        <article id="business-nbn"><span className={styles.tag}>Business NBN</span><h3>A practical starting point for office connectivity.</h3><p>Check the access technology at the full address, including the suite or unit. FTTP, FTTN, FTTB, FTTC and HFC are different connection types, and available plans and performance depend on the service.</p><ul><li>Look at upload needs as well as download speed.</li><li>Confirm expected performance, static IP requirements and support inclusions.</li><li>Check the router, internal cabling and Wi-Fi before assuming the access plan is the bottleneck.</li></ul></article>
        <article id="business-fibre"><span className={styles.tag}>Business fibre</span><h3>Explore a service built around heavier demands.</h3><p>For cloud-heavy teams, large uploads or operations where downtime has a material cost, ask the telecommunications provider to assess the available fibre options. Confirm whether the quote is for NBN-based fibre or another network.</p><ul><li>Ask whether bandwidth is shared or dedicated, and whether upload and download are symmetrical.</li><li>Read the service-level commitments, exclusions and remedies.</li><li>Check construction costs, landlord access, installation scope and lead time.</li></ul></article>
      </div>
      <p className={styles.callout}><strong>Enterprise Ethernet is a specific product.</strong> It is not a label for every fibre connection. If your business requires it, ask us to confirm the telecommunications provider’s available product and site eligibility. NBN describes Enterprise Ethernet as a wholesale service with symmetrical bandwidth options; retail inclusions must be checked separately.</p>
      <a className={styles.textLink} href="https://www.nbnco.com.au/rsps/products-services-pricing/enterprise-ethernet">Read NBN’s Enterprise Ethernet explanation <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div></section>

    <section id="business-phone-systems" className={styles.section}><div className={styles.wrap}>
      <p className={styles.eyebrow}>Business phone systems Newcastle</p><h2>Design the call flow before choosing the handset.</h2>
      <p className={styles.intro}>A useful phone system gets the caller to the right person. the telecommunications provider’s published offering includes hosted PBX, on-premise PBX, SIP voice services and unified communications. The right configuration depends on your team, connectivity and required features.</p>
      <div className={styles.split}><div><h3>Start with a typical customer call.</h3><ol className={styles.steps}><li>Who should answer, and what happens when they are busy?</li><li>Do you need a greeting, menu, queue or department routing?</li><li>Where should calls go after hours or during an outage?</li><li>Which staff need desk phones, headsets or an app?</li><li>What numbers must be retained, and who authorises the transfer?</li></ol></div><div className={styles.panel}><h3>Hosted VoIP or an on-premise system?</h3><p>Hosted systems run through an internet connection and can suit teams working across locations. An on-premise system has different equipment and management requirements. Compare licence costs, compatibility, maintenance and support with the telecommunications provider before deciding.</p><p>Ask for each requested feature to be itemised. App access, integrations, call recording and included calls should never be assumed to come with every plan.</p></div></div>
      <p className={styles.callout}><strong>Keep your existing numbers active.</strong> Ask the receiving provider to confirm portability and coordinate the authorised transfer before disconnecting anything. Check linked services and cancellation charges too. <a href="https://www.acma.gov.au/keep-or-port-your-phone-number" className={styles.textLink}>ACMA explains number transfers.</a></p>
    </div></section>

    <section id="business-mobiles" className={`${styles.section} ${styles.tint}`}><div className={styles.wrap}><div className={styles.split}><div><p className={styles.eyebrow}>Business mobile services</p><h2>Include the team away from the desk.</h2><p>Bring your mobile requirements into the review: the number of users, where they work, data use, device needs and any travel. We coordinate the enquiry through the telecommunications provider so office and mobile requirements can be considered together.</p></div><div className={styles.panel}><h3>Confirm before you switch.</h3><ul><li>Coverage at your workplace and regular work locations.</li><li>Current network, device compatibility and SIM or eSIM availability.</li><li>Data inclusions, excess-use treatment and roaming requirements.</li><li>Handset repayments, minimum term, exit costs and authorised number transfers.</li></ul><p>Plans, networks, bundled billing and phone-system integration need confirmation in the quote. Mobile data is not an automatic guarantee of effective backup internet.</p></div></div></div></section>

    <section className={styles.section}><div className={styles.wrap}><p className={styles.eyebrow}>A practical comparison checklist</p><h2>Get the whole cost and scope on the table.</h2><p className={styles.intro}>A low monthly figure can hide setup costs or a service that does not suit the way you work. Ask for these answers in writing before accepting a proposal.</p><div className={styles.checks}>{[
      ['The actual service', 'Exact premises, network and access technology; users and simultaneous calls; stated upload/download performance; equipment and feature inclusions.'],
      ['The total commitment', 'Monthly charges, GST treatment, minimum total contract cost, installation, hardware, licences, usage charges, any construction and end-of-term or exit costs.'],
      ['The changeover plan', 'Site readiness, landlord permission, number transfers, cutover responsibilities, rollback arrangements and a realistic provider-confirmed programme.'],
      ['The support arrangement', 'Who receives faults, support hours, response versus restoration targets, service-level exclusions, billing contact and escalation path.'],
    ].map(([title, copy]) => <article key={title}><Check size={22} aria-hidden="true" /><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div><Button className={styles.button} href="/guides/business-communications-newcastle-checklist.txt" variant="dark">Download the communications checklist</Button><p className={styles.small}>Free text worksheet. No email required.</p></div></section>

    <section className={`${styles.section} ${styles.dark}`}><div className={styles.wrap}><p className={styles.eyebrow}>Planning a Newcastle office move?</p><h2>Check the connection before the lease becomes a deadline.</h2><p className={styles.intro}>An existing socket or a neighbour’s fibre connection does not confirm that your tenancy is ready. Before committing to a move, ask for address-specific serviceability and allow time for provider assessment, building access and any required works.</p><ol className={styles.process}>{[
      ['Brief', 'Share the full premises address, move date, team size, current services and critical applications.'],
      ['Assess', 'YOS coordinates the enquiry with the telecommunications provider to clarify serviceability, suitable products and missing site information.'],
      ['Compare', 'Review the written quote, contract, current Critical Information Summary where applicable, equipment, timing and support responsibilities.'],
      ['Plan', 'After you accept the service agreement, coordinate the agreed installation and number-transfer plan with the relevant provider and project team.'],
    ].map(([title, copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol><p>Check alarms, lift or emergency phones, EFTPOS and other dependent devices with their suppliers. Internet-based phones need power and connectivity; discuss outage arrangements and emergency calling with the provider.</p><div className={styles.actions}><Button className={styles.button} href="/tenant-rep" variant="primary">Planning your next lease?</Button><Button className={styles.button} href="/office-fitout" variant="primary">Coordinate your office FitOut</Button></div></div></section>

    <ServiceFaq heading="Business internet and phone system questions." items={faqs} />
    <section id="communications-enquiry" tabIndex={-1} aria-labelledby="communications-enquiry-heading" className={`${styles.section} ${styles.tint}`}><div className={styles.formWrap}><p className={styles.eyebrow}>Start with what your business needs</p><h2 id="communications-enquiry-heading">Let’s get your workplace connected.</h2><p>Tell YOS about the address, team, existing services and what you want to improve. We’ll clarify the brief and the next step with the telecommunications provider. You can also call <a href="tel:0240920733" className={styles.textLink}>02 4092 0733</a>.</p><p className={styles.small}>This form sends an enquiry to the YOS team. It does not place an order, authorise number porting or sign a telecommunications agreement. Please do not include passwords, identity documents or account security codes.</p><ContactForm initialService="communications" entryPage={PATH} fixedService serviceLabel="business communications" submitLabel="Send communications enquiry →" messagePlaceholder="Premises address or suburb, NBN/fibre/phones/mobiles, team size, current issue and target move or changeover date..." /></div></section>
    <section className={styles.sources}><div className={styles.wrap}><p><strong>Helpful references:</strong>  <a href="https://www.acma.gov.au/keep-or-port-your-phone-number">ACMA number transfers</a>. General planning information, reviewed 11 November 2026. Current provider terms and an address-specific quote take precedence.</p><Link href="/resources">Explore workplace planning resources →</Link></div></section>
  </main><Footer /></>
}
