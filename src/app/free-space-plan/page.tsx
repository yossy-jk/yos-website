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
export const metadata = withPageSeo({ title: 'Free Office Space Plan Newcastle | Your Office Space', description: 'See how your workplace could fit together before you commit. Request a free initial space plan for your Newcastle or Hunter business before engaging a builder.', alternates: { canonical: 'https://www.yourofficespace.au/free-space-plan' } })

export default function FreeSpacePlanPage() {
  return <><Nav /><main id="main-content" tabIndex={-1}>
    <section className={styles.hero}><div className={styles.wrap}>
      <p>Free workplace space planning</p>
      <h1>See what your workplace could become.</h1>
      <p>Before you commit to a space or a fitout, get a clearer picture of how your people, furniture and rooms could fit together. Our free initial space plan helps turn a list of requirements into a layout you can discuss.</p>
      <p>For Newcastle and Hunter businesses that have not yet engaged a builder. We confirm suitability and the planning scope with you first.</p>
      <a href="#space-plan-form" className={styles.button}>Request my free space plan</a>
    </div></section>
    <section className={styles.wrap} aria-labelledby="planning-clarity"><h2 id="planning-clarity" className={styles.heading}>Clarity before the next commitment.</h2>
      <div className={styles.benefits}>{[
        ['Picture the possibilities', 'Discuss where desks, meeting areas, storage and shared spaces could sit, rather than trying to imagine everything from a property listing.'],
        ['Make a more useful brief', 'Separate what the team needs now from future growth. Identify retained furniture, priorities and questions that need checking.'],
        ['Have a better conversation', 'Use the initial layout to discuss options with your team and appointed professionals before committing to furniture or building work.'],
      ].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section className={`${styles.wrap} ${styles.example}`} aria-labelledby="layout-example"><div><h2 id="layout-example" className={styles.heading}>A layout makes the questions visible.</h2><p>Could the team workstations sit together? Where would visitors meet? What storage should stay? An initial concept helps you explore the relationships between these spaces.</p><p>This example shows the idea, not a completed client plan. Your brief, measured information and agreed scope shape your own initial plan.</p><a href="#space-plan-form" className={styles.button}>Help me picture my workplace</a></div>
      <figure><svg viewBox="0 0 520 400" role="img" aria-labelledby="concept-title concept-desc" className={styles.diagram}><title id="concept-title">Illustrative workplace concept layout</title><desc id="concept-desc">An unscaled diagram with workstations, a meeting area, storage and a shared space. It does not establish room capacity or access compliance.</desc><rect x="12" y="12" width="496" height="376" rx="8" fill="#f5f2ea" stroke="#263f36" strokeWidth="4"/><rect x="32" y="32" width="280" height="220" fill="#dceee9"/><rect x="332" y="32" width="156" height="160" fill="#dceee9"/><rect x="332" y="212" width="156" height="40" fill="#cad5ca"/><rect x="32" y="282" width="456" height="86" fill="white"/>{[64,180].map(x => [84,156].map(y => <rect key={`${x}-${y}`} x={x} y={y} width="92" height="48" rx="4" fill="white" stroke="#00796d" strokeWidth="3"/>))}<rect x="354" y="76" width="110" height="56" rx="20" fill="white" stroke="#00796d" strokeWidth="3"/><g fill="#263f36" fontFamily="sans-serif" fontSize="17" textAnchor="middle"><text x="172" y="58">Workstations</text><text x="410" y="58">Meeting area</text><text x="410" y="238">Storage</text><text x="260" y="333">Shared space</text></g></svg><figcaption>Illustrative concept only. Not to scale, a capacity assessment, an access check or construction documentation.</figcaption></figure>
    </section>
    <section className={styles.wrap} aria-labelledby="planning-next"><h2 id="planning-next" className={styles.heading}>What happens next?</h2><ol className={styles.steps}><li><strong>Tell us what needs to work.</strong> Share your suburb, team needs, timing and any measured plan you already have.</li><li><strong>Agree the starting point.</strong> We discuss suitability, information needed and the format and scope of the initial concept.</li><li><strong>Review the possibilities.</strong> Use the plan to discuss the layout and the next checks. Any further service is agreed separately.</li></ol><p className={styles.notice}>The free space plan is an initial planning aid. Detailed design, 3D renders, revisions, site verification, approvals and construction documentation are not automatically included. YOS provides client-side project management; appointed contractors carry out building work.</p></section>
    <section className={styles.wrap} id="space-plan-form" style={{ scrollMarginTop: 120 }}><h2 className={styles.heading}>Let us help you picture the next step.</h2><p className="text-charcoal leading-relaxed" style={{ marginBottom: 32 }}>Tell us about the workplace and the decisions you are trying to make. We confirm the initial planning scope before work proceeds. This request does not engage YOS or a builder.</p><SpacePlanForm /><DiscoveryBooking /></section>
    <ServiceFaq items={FAQS} heading="Free space plan: common questions" />
  </main><Footer /></>
}
