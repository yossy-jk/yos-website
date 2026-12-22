import { markdownAddress } from '@/lib/markdown-address'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ContentBreadcrumbs from '@/components/ContentBreadcrumbs'
import { BUSINESS_FACTS } from '@/lib/business-facts'
import { CONTACT, ENQUIRY } from '@/lib/constants'
import { getAllCaseStudies } from '@/lib/case-studies'
import { ORGANIZATION_ID, ORGANIZATION_SCHEMA, SITE_URL } from '@/lib/site-schema'
import { withPageSeo } from '@/lib/page-seo'
import styles from './page.module.css'

export const metadata = withPageSeo({
  title: 'How We Work, Business Facts & Project Evidence | YOS',
  description: 'Check the people, business facts, fees and published client projects behind Your Office Space, Newcastle’s outsourced property and workplace team.',
  alternates: { canonical: `${SITE_URL}/about/how-we-work` , types: { 'text/markdown': markdownAddress(`${SITE_URL}/about/how-we-work`) } },
})

export default function HowWeWorkPage() {
  const projects = getAllCaseStudies()
  const schema = {
    '@context': 'https://schema.org', '@type': 'AboutPage',
    '@id': `${SITE_URL}/about/how-we-work#page`, url: `${SITE_URL}/about/how-we-work`,
    name: 'How Your Office Space works', about: { '@id': ORGANIZATION_ID },
    mainEntity: { '@type': 'ItemList', name: 'Published client project evidence',
      itemListElement: projects.map((project, index) => ({ '@type': 'ListItem', position: index + 1, name: project.title, url: `${SITE_URL}/case-studies/${project.slug}` })),
    },
  }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [ORGANIZATION_SCHEMA, schema] }) }} />
    <Nav />
    <main id="main-content" tabIndex={-1}>
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <ContentBreadcrumbs section="About" sectionPath="/about" title="How we work" path="/about/how-we-work" />
          <h1>Know who is on your side.</h1>
          <p>Choosing a property or workplace partner is a decision you should be able to check. Here are our business details, the people responsible for the work, published client examples and how we explain our fees.</p>
          <nav className={styles.jump} aria-label="On this page">
            <a href="#business-facts">Business facts</a><a href="#responsibilities">Who does what</a><a href="#project-evidence">Client projects</a><a href="#fees">Fees</a><a href="#content-standards">Our guides and reviews</a>
          </nav>
        </div>
      </section>
      <section id="business-facts" className={styles.section}>
        <div className={styles.wrap}>
          <h2>A Newcastle business, with people you can contact.</h2>
          <dl className={styles.facts}>
            <dt>Legal name</dt><dd>{BUSINESS_FACTS.legalName}</dd>
            <dt>ABN</dt><dd>{BUSINESS_FACTS.abn}. <a href={BUSINESS_FACTS.registryUrl} target="_blank" rel="noopener noreferrer">Check ABN Lookup<span className="sr-only"> (opens in a new tab)</span></a></dd>
            <dt>Established</dt><dd>{BUSINESS_FACTS.established}</dd>
            <dt>Based in</dt><dd>{CONTACT.location}. Visits by appointment.</dd>
            <dt>Contact</dt><dd><a href="tel:+61240920733">{CONTACT.phone}</a> or <Link href={ENQUIRY.contactUrl}>send an enquiry</Link>.</dd>
            <dt>Public liability</dt><dd>$20 million cover. Ask us for a current certificate for your procurement checks.</dd>
          </dl>
          <p>Joe Kelley brings more than ten years of furniture and fitout experience, including personally managing a 330-workstation project across three levels in South Australia in 2020. That is Joe’s career experience. Your Office Space was established in 2025.</p>
          <p><Link href="/about#joe-kelley">Meet Joe and the YOS team</Link> or <Link href="/blog/experienced-office-furniture-newcastle-joe-kelley">read Joe’s furniture and fitout experience</Link>.</p>
          <p>We are working towards ISO 9001:2015 and ISO 45001:2018. This is work in progress, not a claim of certification.</p>
        </div>
      </section>
      <section id="responsibilities" className={styles.section}>
        <div className={styles.wrap}>
          <h2>Clear responsibilities before work begins.</h2>
          <p>Your brief, the agreed scope and the people carrying out the work define the working arrangement. Confirm the deliverables, exclusions, approvals and responsibilities in your proposal.</p>
          <div className={styles.grid}>
            <article className={styles.card}><h3>Find It</h3><p><Link href="/tenant-rep">Tenant representation</Link> is delivered in NSW. <Link href="/buyers-agency">Commercial buyers agency</Link> supports businesses considering a purchase.</p><p>Your appointed solicitor and finance advisers provide their own advice. Recovery Station completed its final lease review in our published case study.</p></article>
            <article className={styles.card}><h3>Fit It Out</h3><p>YOS provides <Link href="/office-fitout">client-side fitout project management</Link>. We help coordinate the brief, budget, scope, contractors and decisions on your behalf.</p><p>We do not act as the builder or principal contractor. Appointed appropriately licensed contractors perform the construction and trade work under their own agreements.</p></article>
            <article className={styles.card}><h3>Furnish It</h3><p><Link href="/furniture">Furniture projects</Link> connect planning, selection, supply and delivery and installation coordination. You can also buy through <a href="https://www.yourofficefurniture.com.au">Your Office Furniture</a>.</p><p>Australia-wide projects are confirmed for the address, products, access and installation scope. Darwin, the Northern Territory and Tasmania are subject to project confirmation.</p></article>
            <article className={styles.card}><h3>Flourish It</h3><p>Sarah leads the Flourish Team’s <Link href="/cleaning">commercial cleaning in Newcastle CBD and Lake Macquarie</Link>, with a documented scope and monthly quality assurance.</p><p><Link href="/flourish">After-move-in services</Link> are confirmed for the address and provider scope. A one-off builders clean outside the regular service area is not a promise of ongoing local coverage.</p></article>
          </div>
        </div>
      </section>
      <section id="project-evidence" className={styles.section}>
        <div className={styles.wrap}>
          <h2>Read what we actually did.</h2>
          <p>Start with a project that relates to your decision. Each case study explains the client, location, YOS scope and confirmed outcome. A completed furniture project does not imply that YOS acted as the builder.</p>
          <div className={styles.grid}>
            {projects.map(project => <article key={project.slug} className={styles.card}>
              <h3><Link href={`/case-studies/${project.slug}`}>{project.title}</Link></h3>
              <p>{project.excerpt}</p><p>{project.location}</p>
            </article>)}
          </div>
          <p style={{ marginTop: '2rem' }}><Link href="/case-studies">Explore all published case studies</Link>. Project photographs and concept renders are labelled for what they show.</p>
        </div>
      </section>
      <section id="fees" className={styles.section}>
        <div className={styles.wrap}>
          <h2>Understand the commercial arrangement.</h2>
          <p>{BUSINESS_FACTS.fees}</p>
          <p>Before you proceed, ask for the scope, who you are engaging, the price basis, exclusions and any third-party costs. Any guarantee is subject to its published eligibility and terms. <Link href="/tenant-rep/guarantee">Read the tenant representation guarantee terms</Link>.</p>
          <p><Link href="/terms">Read our terms</Link> and <Link href="/privacy">how we handle personal information</Link>.</p>
        </div>
      </section>
      <section id="content-standards" className={styles.section}>
        <div className={styles.wrap}>
          <h2>How to use our guides and client feedback.</h2>
          <p>Our articles are practical planning resources. Author information links to the team, and publication and update dates help you place the advice in context. Where we refer to external research, use the linked source and its date to check the underlying assumptions.</p>
          <p>Calculator outputs are indicative planning aids using the stated inputs and assumptions. They are not a quote, valuation, approval or legal advice. Confirm your specific project with the relevant appointed advisers and contractors.</p>
          <p>Google review excerpts link to their original source. They are selected excerpts, not an automatic feed or a complete record of every review. Client feedback describes that client’s experience and does not guarantee the same result for every project.</p>
          <p>Concept layouts and renders illustrate design intent. They are not photographs of completed work or construction documentation. The deliverables for a <Link href="/free-space-plan">free space plan</Link> are agreed for the brief.</p>
          <p>Spotted something that needs correcting? <Link href={ENQUIRY.contactUrl}>Send us the page link and the detail to check</Link>. We welcome factual corrections.</p>
          <div className={styles.actions}><Link href={ENQUIRY.contactUrl}>Discuss your workplace brief</Link><Link href="/free-space-plan">Explore a free space plan</Link></div>
        </div>
      </section>
    </main>
    <Footer />
  </>
}
