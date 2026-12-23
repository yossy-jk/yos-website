import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import FurnitureConversationBooking from '@/components/FurnitureConversationBooking'
import ServiceFaq from '@/components/ServiceFaq'
import Footer from '@/components/Footer'
import { CLIENT_REVIEWS } from '@/lib/client-reviews'
import styles from './page.module.css'

const PATH = '/furniture/newcastle-maitland'
const reviews = CLIENT_REVIEWS.filter(review => ['Nathan Franks', 'Jason Dowdall'].includes(review.name))
const relationships = [
  { name: 'Dynamic Business Technologies', image: '/client-logos/dynamic-business-technologies.jpg' },
  { name: 'Total Fitouts', image: '/client-logos/total-fitouts.webp', dark: true },
  { name: 'Recovery Station', image: '/images/relationships/recovery-station.jpg' },
  { name: 'Jirsch Sutherland', image: '/client-logos/jirsch-sutherland.jpg' },
]
const faqs = [
  { question: 'Can we start without a floor plan or final furniture list?', answer: 'Yes. Start with your name and email, then tell us what you know about your workplace. Plans, quantities, timing and budget can follow during the conversation.' },
  { question: 'Can you help with furniture only?', answer: 'Yes. Discuss a reception refresh, seating, workstations, meeting furniture or a wider furniture project. Supply, delivery, installation, availability and site access are confirmed in your proposal. Building work is a separate scope with appointed contractors.' },
  { question: 'Is the first conversation a commitment to order?', answer: 'No. Your enquiry starts a conversation with the YOS team. We clarify your brief and set out the proposed products, pricing and delivery scope before you decide to proceed.' },
  { question: 'Can you help us picture what will fit?', answer: 'Ask about a free initial space plan if your Newcastle or Hunter business has not yet engaged a builder. Suitability and the initial scope are confirmed first. Detailed design, 3D renders, site verification and construction documentation are not automatically included.' },
]

export const metadata: Metadata = {
  title: 'Office Furniture Newcastle & Maitland | Talk to YOS',
  description: 'Talk with Your Office Space about furniture for your Newcastle or Maitland workplace. Planning, supply and agreed installation, starting with a conversation.',
  alternates: { canonical: `https://www.yourofficespace.au${PATH}` },
  // This focused ad destination complements the indexed /furniture service hub.
  robots: { index: false, follow: true },
  openGraph: { title: 'Office furniture, with a team to talk to', description: 'Newcastle and Maitland workplace furniture projects. Start a conversation with Your Office Space.', url: `https://www.yourofficespace.au${PATH}`, images: ['/images/case-studies/cardiff-reception/reception-overview.webp'] },
  twitter: { card: 'summary_large_image', title: 'Office Furniture Newcastle & Maitland | Talk to YOS', description: 'Furniture projects, with a Newcastle team to talk to. Start a conversation with Your Office Space.', images: ['/images/case-studies/cardiff-reception/reception-overview.webp'] },
}

export default function FurnitureConversationPage() {
  return <><header className={styles.header}><Link href="/" aria-label="Your Office Space home"><Image src="/brand/yos-logo-black.png" alt="Your Office Space" width={3148} height={482} sizes="200px" className={styles.brand} /></Link><a href="tel:0240920733">Call (02) 4092 0733</a></header>
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <section className={styles.hero} aria-labelledby="furniture-conversation-heading"><div className={styles.wrap}><div className={styles.heroGrid}>
        <div><p className={styles.eyebrow}>Office furniture for Newcastle and Maitland</p><h1 id="furniture-conversation-heading">Let’s talk about your workplace.</h1><p className={styles.intro}>New desks for a growing team? A more welcoming reception? A boardroom that works better?</p><p>Tell Your Office Space what needs to change. We help you plan the furniture, compare suitable options and coordinate the agreed supply, delivery and installation.</p><div className={styles.actions}><a className={styles.button} href="#furniture-conversation">Ask our team to get in touch</a><a className={styles.textLink} href="tel:0240920733">Or call (02) 4092 0733</a></div><p className={styles.note}>A conversation first. Review the proposed scope and price before deciding to proceed.</p>
          <FurnitureConversationBooking />
        </div>
        <aside id="furniture-conversation" className={styles.form} aria-labelledby="conversation-form-heading"><p className={styles.eyebrow}>People to talk it through with</p><h2 id="conversation-form-heading">Where are you up to?</h2><p>Share what you know. We’ll review your enquiry and contact you to discuss the next step. If you’d prefer a phone conversation, include your number.</p><ContactForm initialService="Furniture" fixedService serviceLabel="a furniture conversation with the YOS team" formName="furniture_conversation" entryPage={PATH} submitLabel="Let’s start a conversation" messagePlaceholder="For example: We’re in Maitland, adding six workstations and would like help with the layout. A rough idea is enough to start." /></aside>
      </div></div></section>

      <section className={styles.section} aria-labelledby="relationships-heading"><div className={styles.wrap}><p className={styles.eyebrow}>Real relationships</p><h2 id="relationships-heading">Businesses we work with.</h2><p className={styles.note}>Relationships across YOS services. See the furniture examples below for the actual project scope.</p><div className={styles.logos}>{relationships.map(item => <div key={item.name} className={`${styles.logo} ${item.dark ? styles.darkLogo : ''}`}><Image src={item.image} alt={`${item.name} logo`} width={220} height={90} sizes="(max-width: 600px) 140px, 200px" /></div>)}</div></div></section>

      <section className={`${styles.section} ${styles.pale}`} aria-labelledby="furniture-projects-heading"><div className={styles.wrap}><p className={styles.eyebrow}>Real furniture work</p><h2 id="furniture-projects-heading">Start with a brief. See what it can become.</h2><div className={styles.projectGrid}><article className={styles.project}><Image src="/images/case-studies/cardiff-reception/reception-overview.webp" alt="Completed Cardiff reception with timber-look counter and grey visitor seating" width={720} height={1280} sizes="(max-width: 700px) 100vw, 50vw" className={styles.projectPhoto} /><div className={styles.cardBody}><p className={styles.eyebrow}>Cardiff reception</p><h3>A welcome that works.</h3><p>Your Office Furniture supplied and installed the reception furniture for Total Fitouts Newcastle. The reception stage is complete; the later workstation stage is separate.</p><Link href="/case-studies/cardiff-reception-makeover-office-furniture-newcastle">Explore the completed reception</Link></div></article><article className={styles.project}><div className={styles.boardroom}><Image src="/client-logos/dynamic-business-technologies.jpg" alt="Dynamic Business Technologies logo" width={300} height={120} className={styles.dbtLogo} /><p>Table. Chairs. Joinery.</p></div><div className={styles.cardBody}><p className={styles.eyebrow}>Warners Bay boardroom, 2025</p><h3>A connected furniture brief.</h3><p>Your Office Space’s confirmed scope at Dynamic Business Technologies covered the boardroom table, chairs and joinery.</p><Link href="/case-studies/dbt-boardroom-refresh">Read the DBT boardroom story</Link></div></article></div><div className={styles.quotes}>{reviews.map(review => <figure key={review.name}><blockquote>“{review.quote}”</blockquote><figcaption><strong>{review.name}</strong><br />{review.organisation}, Google review excerpt<br /><a href={review.source} target="_blank" rel="noopener noreferrer">Read the original review<span className="sr-only"> (opens in a new tab)</span></a></figcaption></figure>)}</div></div></section>

      <section className={styles.section} aria-labelledby="next-heading"><div className={styles.wrap}><p className={styles.eyebrow}>From online enquiry to a real conversation</p><h2 id="next-heading">You don’t need all the answers before you call.</h2><ol className={styles.steps}><li><strong>Tell us what needs to work.</strong><p>Start with your people, space and the furniture you want to keep or change. A rough brief is welcome.</p></li><li><strong>Talk it through with our team.</strong><p>We clarify the layout, quantities, priorities, timing and delivery or installation requirements with you.</p></li><li><strong>Decide with the scope in front of you.</strong><p>Review the proposed furniture, finishes, pricing, availability and delivery arrangements before committing.</p></li></ol><div className={styles.actions}><a href="#furniture-conversation" className={styles.button}>Let’s talk about your workplace</a></div></div></section>

      <section className={`${styles.section} ${styles.pale}`} aria-labelledby="space-plan-heading"><div className={`${styles.wrap} ${styles.planGrid}`}><div><p className={styles.eyebrow}>Need help picturing the layout?</p><h2 id="space-plan-heading">Clarity before the furniture order.</h2><p>Ask about a free initial space plan for Newcastle and Hunter businesses that have not yet engaged a builder. We confirm suitability and scope first.</p><p className={styles.note}>An initial planning aid, not construction documentation. Detailed design, 3D renders and site checks are separately scoped.</p><Link href="/free-space-plan">See the free space plan offer</Link></div><figure><Image src="/images/space-planning/concept-aerial-view.jpg" alt="Example YOS concept render of workstations, meeting areas and shared workplace spaces" width={1600} height={1132} sizes="(max-width: 700px) 100vw, 50vw" className={styles.planImage} /><figcaption className={styles.note}>Example concept render, not a completed fitout or a promised deliverable for every request.</figcaption></figure></div></section>
      <ServiceFaq heading="Before we talk: common questions" items={faqs} />
      <section className={`${styles.section} ${styles.closing}`}><div className={styles.wrap}><h2>A better workplace starts with a conversation.</h2><p>Newcastle, Maitland and the Hunter. Furniture-only projects are welcome.</p><div className={styles.actions}><a className={styles.button} href="#furniture-conversation">Ask our team to get in touch</a><a href="tel:0240920733">Call (02) 4092 0733</a></div><p><Link href="/furniture">Explore the full YOS furniture service</Link></p></div></section>
    </main><Footer /></>
}
