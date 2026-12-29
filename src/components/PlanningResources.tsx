import Link from 'next/link'

const resources = {
  tenant: {
    label: 'Useful before your next lease decision', heading: 'Start with a comparison you can follow.', intro: 'Use these blank planning templates to organise the questions, evidence and responsibilities. They are starting points, not completed client reports, legal advice or a promise of an outcome.',
    files: [
      ['lease-comparables-template.csv', 'Market comparables worksheet', 'Record dated evidence, asking versus agreed terms, outgoings, incentives and unanswered questions.'],
      ['lease-exit-plan-template.csv', 'Current lease exit planning sheet', 'Ask your solicitor to confirm notice windows and obligations before assigning dates and action owners.'],
      ['relocation-roadmap-template.csv', 'Relocation roadmap', 'Connect the brief, comparison, commitment, preparation and handover with dependencies visible.'],
    ],
    links: [{ href: '/blog?division=tenant-rep', title: 'Browse commercial leasing and tenant representation guides' }, { href: '/blog/commercial-lease-renewal-newcastle-timeline', title: 'Prepare a lease renewal decision and dates checklist' }, { href: '/blog/make-good-obligations-commercial-lease-cost', title: 'Plan office make-good scope and handback' }, { href: '/blog/tenant-representatives-commercial-buyers-agents-newcastle', title: 'Compare tenant representatives and commercial property advisers' }, { href: '/tenant-rep/packages', title: 'Compare the package inclusions' }, { href: '/tools/lease-cost-calculator', title: 'Explore lease costs' }, { href: '/insights/lease-costs', title: 'Understand the costs behind a lease comparison' }, { href: '/market-snapshot', title: 'Evaluate Newcastle market evidence' }],
  },
  furniture: {
    label: 'Furniture brief', heading: 'Make the first quote easier to prepare.', intro: 'List the rooms, quantities and furniture you want to keep. Add a plan if available, then confirm finishes, delivery access and the required date. Product availability and installation scope are confirmed in the quote.',
    files: [['furniture-brief-template.csv', 'Furniture brief and schedule', 'A blank worksheet for quantities, specifications, access, dates and quote inclusions.']],
    links: [{ href: '/blog?division=furniture', title: 'Browse office furniture and fitout guides' }, { href: '/free-space-plan', title: 'Request an eligible free concept space plan' }, { href: '/blog/office-furniture-installation-checklist-newcastle', title: 'Check furniture delivery and installation requirements' }, { href: '/blog/best-office-furniture-companies-newcastle', title: 'Compare selected Newcastle furniture companies' }, { href: '/about#frank-smith', title: 'Meet Frank, Head of Furniture' }, { href: '/resources/furniture-quote#furniture-quote-form', title: 'Request a project furniture quote' }, { href: '/catalogues/acoustics', title: 'Consider workplace acoustics' }],
  },
  project: {
    label: 'Project planning', heading: 'Keep the next decision and its owner visible.', intro: 'Use a milestone sheet to connect the business brief, appointed advisers, contractor inputs and handover. It is an illustrative planning aid, not a contracted programme or an approval assessment. YOS coordinates the client-side workstream; appointed specialists retain their responsibilities.',
    files: [['project-milestone-template.csv', 'Project milestone and responsibility sheet', 'Record required evidence, decision owners, dependencies and confirmed dates.']],
    links: [{ href: '/resources/fitout-estimator', title: 'Estimate an indicative office fitout budget' }, { href: '/free-space-plan', title: 'Test your brief with an eligible free concept space plan' }, { href: '/blog/office-fitout-guide-australia-2026', title: 'Use the fitout project management responsibility guide' }, { href: '/commercial-construction', title: 'Understand client-side project management' }, { href: '/office-fitout', title: 'Plan an office fit out' }, { href: '/furniture', title: 'Coordinate the furniture brief' }],
  },
  buyer: {
    label: 'Before inspecting properties', heading: 'Give every opportunity the same test.', intro: 'Write down the business use, location, access, budget and timing before a listing sets the agenda. The blank brief helps coordinate questions for your solicitor, finance team and building specialists. Scope and fees are agreed before an engagement starts.',
    files: [['commercial-buyer-brief-template.csv', 'Commercial buyer brief', 'Record requirements, missing evidence, adviser responsibilities and decisions.']],
    links: [{ href: '/blog?division=general', title: 'Browse commercial property planning articles' }, { href: '/blog/tenant-representatives-commercial-buyers-agents-newcastle', title: 'Compare commercial representation options' }, { href: '/commercial-construction', title: 'Consider works before you commit' }, { href: '/office-fitout', title: 'Plan the workplace after settlement' }, { href: '/contact?service=buying#contact-enquiry', title: 'Discuss a buying brief' }],
  },
} as const

export default function PlanningResources({ kind }: { kind: keyof typeof resources }) {
  const content = resources[kind]
  return <section className="planning-resources bg-warm-grey" aria-label={content.label}>
    <div className="planning-resources-inner">
      <p className="planning-resources-label text-action-teal text-xs font-bold uppercase tracking-widest">{content.label}</p>
      <h2 className="text-near-black text-3xl md:text-4xl font-bold leading-tight max-w-3xl mb-6">{content.heading}</h2>
      <p className="text-charcoal leading-relaxed max-w-3xl mb-8">{content.intro}</p>
      <div className="planning-resources-grid" data-count={content.files.length}>{content.files.map(([file, title, text]) => <article key={file} className="bg-white border border-black/10 rounded-2xl p-6">
        <h3 className="text-near-black text-xl font-bold mb-4">{title}</h3><p className="text-charcoal leading-relaxed mb-5">{text}</p>
        <a href={`/downloads/${file}`} download className="text-action-teal font-semibold underline underline-offset-4">Download blank worksheet (CSV)</a>
      </article>)}</div>
      <p className="planning-resources-note text-charcoal text-sm">No email required. Open CSV worksheets in Excel or another spreadsheet app. Fill in your own information; no client data is included.</p>
      <ul className="planning-resources-links">{content.links.map(link => <li key={link.href}><Link href={link.href} className="text-action-teal font-semibold underline underline-offset-4">{link.title}</Link></li>)}</ul>
    </div>
  </section>
}
