import { markdownAddress } from '@/lib/markdown-address'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { withPageSeo } from '@/lib/page-seo'
import { COMPANY_PURPOSE } from '@/lib/company-purpose'
import InterestForm from './InterestForm'
import styles from './page.module.css'

export const metadata = withPageSeo({
  title: 'Work or Partner with YOS | Tenant Reps, Furniture Referrals & Cleaning',
  description: 'Join the YOS network. We actively welcome interest from tenant representatives, furniture referral partners and cleaning team members. Tell us about your skills and where you work.',
  alternates: { canonical: 'https://www.yourofficespace.au/about/work-with-yos' , types: { 'text/markdown': markdownAddress('https://www.yourofficespace.au/about/work-with-yos') } },
})

const roles = [
  { number: '01', title: 'Tenant Representatives', detail: 'Stay firmly on the occupier’s side.', body: 'We want to hear from people with commercial property and leasing experience who put tenant needs first. Tell us your market knowledge, relevant licences or qualifications and the kind of role you’re looking for.', qualities: 'Good listening, sound preparation, clear advice and respect for the responsibilities of the role.', link: '/tenant-rep', label: 'Explore tenant representation' },
  { number: '02', title: 'Furniture Referral Partners', detail: 'Make a helpful introduction. Let our furniture team take it from there.', body: 'Know businesses planning a move, office refresh or furniture purchase? We welcome partners who can connect them with YOS. Tell us about your network and how you’d like to work together. Referral terms and responsibilities are discussed before an arrangement is agreed.', qualities: 'Relevant business relationships, thoughtful introductions and a clear understanding of what the client needs.', link: '/furniture', label: 'Explore our furniture service' },
  { number: '03', title: 'Cleaning Team Members', detail: 'Join our cleaning team. Take pride in spaces people use every day.', body: 'Our preference is to grow our employee cleaning team. If you’re reliable, care about the details and enjoy looking after client spaces, we’d like to hear from you. Prefer contracting or run a cleaning business? You can register that interest too.', qualities: 'Care with access and security, attention to detail, and clear communication with the team.', link: '/cleaning', label: 'Explore our cleaning service' },
]

export default function WorkWithYosPage() {
  return <><Nav /><main id="main-content" tabIndex={-1} className={styles.page}>
    <section className={styles.hero}><div className={styles.wrap}>
      <p className={styles.eyebrow}>Good people. Shared standards.</p>
      <h1>Work or Partner<br /><span>with YOS.</span></h1>
      <p className={styles.lead}>Do work you’re proud of, with people who respect what you bring.</p>
      <p className={styles.heroDetail}>We’re actively welcoming tenant representatives, furniture referral partners and cleaning team members. Bring your expertise to a team with a shared purpose: finding, creating and caring for workplaces that work.</p>
      <div className={styles.actions}><a className={styles.primary} href="#register-interest">Register your interest <span aria-hidden="true">→</span></a><a className={styles.secondary} href="#opportunities">Find your fit</a></div>
      <p className={styles.heroNote}>Actively welcoming expressions of interest for employment, contracting and partnership conversations.</p>
    </div></section>
    <section className={styles.section} aria-labelledby="why-yos"><div className={styles.wrap}>
      <p className={styles.eyebrow}>What’s in it for you</p><h2 id="why-yos">Your work matters.<br />So does how you’re treated.</h2>
      <p className={styles.intro}>Our mission is simple: {COMPANY_PURPOSE.mission.charAt(0).toLowerCase() + COMPANY_PURPOSE.mission.slice(1)} Joining YOS means bringing that purpose to life with people who value practical thinking and follow-through.</p>
      <p className={styles.promise}><strong>Our commitment to our people:</strong> meaningful work, clear expectations, respect for your expertise and a voice in how the work gets done.</p>
      <div className={styles.values}>
        <article><h3>Work worth caring about.</h3><p>Help people feel the difference in their workplace. A space cared for, a furniture brief brought together or a property decision made with confidence: your contribution has a clear purpose.</p></article>
        <article><h3>Know where you stand.</h3><p>We believe in clear scopes and straight answers. Before an engagement is agreed, we talk through responsibilities, pay or fees, availability and expectations so you can make an informed decision.</p></article>
        <article><h3>Respect at every level.</h3><p>Fairness is one of our stated values: honour agreements, pay correctly and on time, and expect good work in return. That respect extends to employees, contractors and partners alike.</p></article>
        <article><h3>Your experience has a voice.</h3><p>Bring your ideas, ask questions and flag a better way. We value practical thinking, honest feedback and people who take pride in improving the result together.</p></article>
      </div>
      <div className={styles.arrangements}><h3>A conversation about the right arrangement.</h3><p>Looking for an employed role? Tell us what you’re looking for. Bringing your own business or a referral network? Let’s discuss a contracting or partnership arrangement. We’ll be clear about the role and terms; each arrangement is considered individually.</p></div>
      <Link className={styles.textLink} href="/about#values">Meet our team and see our values <span aria-hidden="true">→</span></Link>
    </div></section>
    <section id="opportunities" className={`${styles.section} ${styles.tint}`} aria-labelledby="opportunities-heading"><div className={styles.wrap}>
      <p className={styles.eyebrow}>Where you could fit</p><h2 id="opportunities-heading">Three ways to make<br />a real contribution.</h2>
      <div className={styles.roles}>{roles.map(role => <article key={role.number}><span className={styles.number} aria-hidden="true">{role.number}</span><h3>{role.title}</h3><p className={styles.roleDetail}>{role.detail}</p><p>{role.body}</p><p><strong>What matters:</strong> {role.qualities}</p><Link className={styles.textLink} href={role.link}>{role.label} <span aria-hidden="true">→</span></Link></article>)}</div>
      <p className={styles.note}>Tell us where you’re based and where you can work. We’ll discuss the right fit, scope, required credentials and working arrangements with you. Registering interest isn’t a job offer or a promise of work; availability and terms are agreed individually.</p>
    </div></section>
    <section id="register-interest" tabIndex={-1} className={styles.section} aria-labelledby="interest-heading"><div className={`${styles.wrap} ${styles.register}`}>
      <div><p className={styles.eyebrow}>Put your hand up</p><h2 id="interest-heading">Let’s start<br />a conversation.</h2><p className={styles.intro}>You don’t need a polished pitch. A few details about you, what you do and where you’d like to work will help us get started.</p>
        <ol className={styles.steps}><li><strong>Tell us about yourself.</strong><span>Choose your area of interest and share the essentials.</span></li><li><strong>We review the fit.</strong><span>The relevant YOS team looks at your experience, location and availability.</span></li><li><strong>Talk through next steps.</strong><span>If there’s a suitable opportunity, we discuss expectations and working arrangements with you.</span></li></ol>
        <p className={styles.note}>For furniture referrals, start by sharing your own details and how you’d like to partner. Please don’t include another person’s contact details without their permission.</p>
      </div><InterestForm />
    </div></section>
  </main><Footer /></>
}
