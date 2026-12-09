import Link from 'next/link'
import styles from './NewcastleProjectSupport.module.css'

const OPTIONS = [
  { title: 'Coordinate the project yourself', owner: 'Your business manages the client decisions and appointments.', detail: 'You coordinate the brief, advisers, quote comparisons, changes and handover alongside your normal work.', check: 'Confirm who has the time, authority and records to keep decisions moving.' },
  { title: 'Appoint a design and construct builder', owner: 'An appointed builder delivers the scope agreed in its contract.', detail: 'Check design inclusions, approvals, services, furniture, allowances and exclusions before comparing the price.', check: 'Clarify who represents your business when scope, budget or timing changes.' },
  { title: 'Add client-side project management', owner: 'YOS coordinates your business brief and client workstream.', detail: 'We connect budget, advisers, appointed contractors, decisions and handover under an agreed engagement.', check: 'YOS is your project manager, not the builder or head contractor. Appointed contractors perform the construction work.' },
] as const

export default function FitoutDeliveryOptions() {
  return <section className={styles.section} aria-labelledby="fitout-delivery-options"><div className={styles.inner}>
    <p className={styles.label}>Office fitout Newcastle: choosing the delivery approach</p>
    <h2 id="fitout-delivery-options">Decide who will manage the work, and who will represent you.</h2>
    <p className={styles.intro}>The builder appointment and your client-side coordination are separate decisions. Property costs, design, services, building work and furniture draw from the same budget. Compare responsibilities and the complete agreed scope before committing.</p>
    <div className={styles.grid}>{OPTIONS.map(option => <article className={styles.card} key={option.title}><h3>{option.title}</h3><p className={styles.strong}>{option.owner}</p><p>{option.detail}</p><p className={styles.note}>{option.check}</p></article>)}</div>
    <div className={styles.actions}><Link className={styles.primary} href="#fitout-enquiry">Discuss the right scope for my project</Link><Link href="/blog/commercial-construction-project-manager-vs-builder-newcastle">Compare project manager and builder responsibilities</Link></div>
    <div className={styles.questions}><h3>Cost, timing or an early plan?</h3><p>Read the <Link href="/blog/commercial-fitout-cost-newcastle-2026">Newcastle office fitout cost guide</Link> and use the <Link href="/resources/fitout-estimator">Fit Out Estimator</Link> as an indicative starting point. Check the <Link href="/blog/office-fitout-timeline-newcastle">fitout timeline and decision register</Link> for dependencies. If you have not engaged a builder, you can <Link href="/free-space-plan">request a free space plan</Link>, with suitability and scope confirmed before planning proceeds.</p><h3 style={{ marginTop: '1.5rem' }}>Ready to compare commercial fitout proposals?</h3><p>Use one scope revision for each proposal. Record design and approval responsibilities, services work, furniture, access, exclusions and handover evidence before comparing totals. Our <Link href="/blog/compare-office-construction-quotes-newcastle">Newcastle construction quote comparison guide</Link> helps organise that review. Bring the proposals and unresolved items to <Link href="#fitout-enquiry">discuss client-side project management</Link>; the agreed appointment defines what YOS coordinates.</p></div>
  </div></section>
}
