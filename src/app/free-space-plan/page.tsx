import { markdownAddress } from '@/lib/markdown-address'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ServiceFaq from '@/components/ServiceFaq'
import DiscoveryBooking from '@/components/DiscoveryBooking'
import SpacePlanForm from './SpacePlanForm'
import styles from './space-plan.module.css'
import { withPageSeo } from '@/lib/page-seo'

const FAQS = [
  { question: 'Who can request the free space plan?', answer: 'The offer is for businesses that have not yet engaged a builder. We discuss your brief and confirm the suitability and scope of the initial plan.' },
  { question: 'How does a space plan help us decide?', answer: 'An initial concept layout helps you discuss how workstations, meeting areas and storage could fit together. It makes the brief easier to picture and helps identify questions before you commit. Capacity, dimensions and suitability still need verification.' },
  { question: 'Will we receive a 3D render?', answer: 'The initial planning format and level of detail are confirmed for your brief. A 3D render, detailed design or multiple revisions are not automatically included. Any additional work is agreed separately.' },
  { question: 'What should I include in my request?', answer: 'Tell us the business suburb, how the workplace needs to function, current and future team size and timing. Mention an existing measured plan if you have one. We can confirm the information needed in the follow-up conversation.' },
  { question: 'Is the free space plan construction documentation?', answer: 'No. It is an initial planning aid. Detailed design, site verification, approvals, engineering and construction documentation are separately scoped with the appropriate professionals.' },
  { question: 'Do I have to appoint YOS or a builder?', answer: 'Submitting the form is a request to discuss the free space plan. It does not sign an agency, project management or building agreement. Any further service is agreed separately.' },
] as const
export const metadata = withPageSeo({ title: 'Free Office Space Plan Newcastle | Your Office Space', description: 'See how your workplace could fit together before you commit. Request a free initial space plan for your Newcastle or Hunter business before engaging a builder.', alternates: { canonical: 'https://www.yourofficespace.au/free-space-plan' , types: { 'text/markdown': markdownAddress('https://www.yourofficespace.au/free-space-plan') } } })

export default function FreeSpacePlanPage() {
  return <><Nav /><main id="main-content" tabIndex={-1}>
    <section className={styles.hero}><div className={styles.wrap}>
      <p>Free workplace space planning</p>
      <h1>See what your workplace could become.</h1>
      <p>Picture how your people, furniture and rooms could fit together. A free initial space plan turns your requirements into a layout you can discuss before you commit.</p>
      <a href="#space-plan-form" className={styles.button}>Request my free space plan</a>
      <p>For Newcastle and Hunter businesses that have not yet engaged a builder. Suitability and scope are confirmed first.</p>
    </div></section>
    <section className={styles.wrap} aria-labelledby="planning-clarity"><h2 id="planning-clarity" className={styles.heading}>Clarity before the next commitment.</h2>
      <div className={styles.benefits}>{[
        ['Picture the possibilities', 'Discuss where desks, meeting areas, storage and shared spaces could sit, rather than trying to imagine everything from a property listing.'],
        ['Make a more useful brief', 'Separate what the team needs now from future growth. Identify retained furniture, priorities and questions that need checking.'],
        ['Have a better conversation', 'Use the initial layout to discuss options with your team and appointed professionals before committing to furniture or building work.'],
      ].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section className={`${styles.wrap} ${styles.example}`} aria-labelledby="layout-example"><div><h2 id="layout-example" className={styles.heading}>A layout makes the questions visible.</h2><p>Could the team workstations sit together? Where would visitors meet? What storage should stay? An initial concept helps you explore the relationships between these spaces.</p><p>These examples from a Your Office Space planning pack show a plan view and two rendered perspectives. They help make the proposed layout easier to understand. Your brief, measured information and agreed scope shape your own plan.</p><a href="#space-plan-form" className={styles.button}>Help me picture my workplace</a></div>
      <div className={styles.renderGallery}>{[
        ['concept-plan-view', 'Concept plan showing workstations, breakout and meeting rooms', 'Plan view: see how the workplace zones could fit together.'],
        ['concept-aerial-view', 'Aerial concept render showing workstations, acoustic pods and boardroom', 'Aerial view: picture the relationship between work areas and shared spaces.'],
        ['concept-workstations-view', 'Concept render of workstation screens, planter storage and a walkway', 'Workstation view: explore the proposed furniture and finishes.'],
      ].map(([name, alt, caption]) => <figure key={name}><a href={`/images/space-planning/${name}.jpg`} target="_blank" rel="noopener noreferrer"><Image src={`/images/space-planning/${name}.jpg`} alt={alt} width={1600} height={1132} sizes="(min-width: 800px) 550px, 100vw" className={styles.renderImage} /><span className="sr-only">Open the full concept page in a new tab</span></a><figcaption>{caption}</figcaption></figure>)}<p className={styles.exampleNote}>Snapshots from a Your Office Space concept planning pack. Proposed design intent, not photographs of a completed fitout. Final layout and finishes are subject to confirmation. Your planning format and deliverables are agreed for your brief.</p></div>
    </section>
    <section className={styles.wrap} aria-labelledby="planning-next"><h2 id="planning-next" className={styles.heading}>What happens next?</h2><ol className={styles.steps}><li><strong>Tell us what needs to work.</strong> Share your suburb, team needs, timing and any measured plan you already have.</li><li><strong>Agree the starting point.</strong> We discuss suitability, information needed and the format and scope of the initial concept.</li><li><strong>Review the possibilities.</strong> Use the plan to discuss the layout and the next checks. Any further service is agreed separately.</li></ol><p className={styles.notice}>The free space plan is an initial planning aid. Detailed design, 3D renders, revisions, site verification, approvals and construction documentation are not automatically included. YOS provides client-side project management; appointed contractors carry out building work.</p></section>
    <section className={styles.wrap} id="space-plan-form" style={{ scrollMarginTop: 120 }}><h2 className={styles.heading}>Let us help you picture the next step.</h2><p className="text-charcoal leading-relaxed" style={{ marginBottom: 32 }}>Tell us about the workplace and the decisions you are trying to make. We confirm the initial planning scope before work proceeds. This request does not engage YOS or a builder.</p><SpacePlanForm /><DiscoveryBooking /></section>
    <ServiceFaq items={FAQS} heading="Free space plan: common questions" />
  </main><Footer /></>
}
