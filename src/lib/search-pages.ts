import { FLOURISH_LINKS } from './flourish-links'

export type SearchResult = {
  title: string
  description: string
  href: string
  category: string
  keywords?: string
}

export const SEARCH_PAGES: SearchResult[] = [
  { title: 'Central Coast Office & Commercial Fitout', description: 'Client-side scope, budget, contractor and handover coordination.', href: '/office-fitout-central-coast', category: 'Service', keywords: 'Gosford Erina Tuggerah Wyong commercial fitout' },
  { title: 'Central Coast Office Furniture', description: 'Desks, chairs, room planning and site-specific delivery.', href: '/office-furniture-central-coast', category: 'Service', keywords: 'Gosford Erina Tuggerah Wyong office furniture' },
  { title: 'Central Coast Workplace Planning Guide', description: 'An editable brief connecting fitout, furniture and delivery decisions.', href: '/blog/central-coast-office-fitout-furniture-planning', category: 'Article' },
  // Services
  { title: 'Business NBN, Fibre & Phone Systems Newcastle', description: 'Business internet, voice and mobile enquiries through YOS and the telecommunications provider.', href: '/business-communications-newcastle', category: 'Service', keywords: 'telecommunications telecoms communications nbn fibre fiber phones voip pbx mobiles the telecommunications provider' },
  { title: 'Commercial Construction Project Management', description: 'Client-side commercial construction support in Newcastle and the Hunter.', href: '/commercial-construction', category: 'Service' },
  { title: 'Tenant Representation', description: 'Tenant-side commercial lease advice and negotiation.', href: '/tenant-rep', category: 'Service' },
  { title: 'Office Fitout & Project Management', description: 'From workplace brief through delivery and handover.', href: '/office-fitout', category: 'Service' },
  { title: 'Office Furniture Newcastle & Commercial Projects', description: 'Furniture selected, supplied and installed for your workplace.', href: '/furniture', category: 'Service' },
  { title: 'Commercial Cleaning Newcastle CBD & Lake Macquarie', description: 'Accountable commercial cleaning built around your workplace standards.', href: '/cleaning', category: 'Service' },
  { title: 'Flourish Workplace Services', description: 'Ongoing workplace care in Newcastle.', href: '/flourish', category: 'Service' },
  ...FLOURISH_LINKS.slice(1).map(link => ({ title: link.label, description: link.description, href: link.href, category: 'Service' })),
  // Tools
  { title: 'Lease Risk Checker', description: 'Answer 10 questions and get an instant risk rating on your commercial lease.', href: '/resources/lease-review', category: 'Tool' },
  { title: 'Fitout Cost Estimator', description: 'Build an indicative fitout budget, then confirm the scope and project-specific quotes.', href: '/resources/fitout-estimator', category: 'Tool' },
  { title: 'Lease Comparison Tool', description: 'Compare up to three lease options on true occupancy cost.', href: '/resources/lease-comparison', category: 'Tool' },
  { title: 'Office Size Calculator', description: 'Work out how much space your team actually needs.', href: '/resources/office-size-calculator', category: 'Tool' },
  { title: 'Should I Relocate?', description: 'Six-question quiz gives you a Red, Amber or Green verdict on moving offices.', href: '/resources/relocate-quiz', category: 'Tool' },
  { title: 'Workspace Builder', description: 'Plan your office layout. rooms, desks, and space requirements.', href: '/resources/workspace-builder', category: 'Tool' },
  { title: 'Lease Health Check', description: 'Start a free conversation about lease dates, costs and your next decision.', href: '/lease-health-check', category: 'Tool' },
  // Pages
  { title: 'How YOS Works & Business Facts', description: 'Check our ABN, people, project evidence, fees and service responsibilities.', href: '/about/how-we-work', category: 'Page', keywords: 'trust business facts abn company fees evidence reviews' },
  { title: 'Video Guides', description: 'Captioned workplace planning videos with transcripts and companion worksheets.', href: '/videos', category: 'Page', keywords: 'watch video guides' },
  { title: 'Office FitOut Project Management Video', description: 'Who owns the next fitout decision?', href: '/videos/office-fitout-project-management', category: 'Page', keywords: 'watch video fitout responsibility matrix' },
  { title: 'Commercial Lease Renewal Video', description: 'Your lease expiry may not be your action date.', href: '/videos/commercial-lease-renewal', category: 'Page', keywords: 'watch video lease renewal dates' },
  { title: 'Office Make-Good Planning Video', description: 'Clarify the scope before comparing prices.', href: '/videos/office-make-good-planning', category: 'Page', keywords: 'watch video make good handback' },
  { title: 'Work or Partner with YOS', description: 'Tenant representatives, furniture referral partners and cleaning team members. Employee cleaners preferred; contractor interest welcome.', href: '/about/work-with-yos', category: 'Page', keywords: 'jobs careers hiring employment work with YOS join YOS cleaning jobs cleaner furniture referrals tenant representative' },
  { title: 'About Your Office Space', description: 'Who we are, what we do, and how we work with Newcastle businesses.', href: '/about', category: 'Page' },
  { title: 'Contact', description: 'Get in touch with the YOS team in Newcastle.', href: '/contact', category: 'Page' },
  { title: 'Blog & Articles', description: 'Commercial property guides, market insights and practical advice.', href: '/blog', category: 'Page' },
  { title: 'Resources & Tools', description: 'All free tools, calculators and market resources in one place.', href: '/resources', category: 'Page' },
  { title: 'Newcastle Office Market Snapshot', description: 'Read the May 2026 snapshot and ask for current, brief-specific market evidence.', href: '/market-snapshot', category: 'Page' },
  { title: "Office Fitout Approvals Newcastle: What to Check Before You Commit", description: "Prepare the right approval questions before signing a lease or committing to building work, with a Newcastle premises record and approvals checklist.", href: '/blog/office-fitout-approvals-newcastle', category: 'Article' },
  { title: "Office Refurbishment Newcastle: Can Your Business Stay Open?", description: "Work through the business-continuity questions before promising staff can stay, with a staging and interruption checklist for your appointed project team.", href: '/blog/office-refurbishment-newcastle-stay-open', category: 'Article' },
  { title: "Office Fitout Readiness Newcastle: Is the Premises Ready for Your Business?", description: "Compare the premises you are considering against the workplace you actually need, with an evidence-and-actions checklist rather than an unsupported ready/not-ready score.", href: '/blog/office-fitout-readiness-newcastle', category: 'Article' },
  { title: "Office Fitout Design Brief Newcastle: What to Decide Before Getting Quotes", description: "Turn workplace needs into a brief your appointed designer and contractors can use, before comparing prices or committing to a layout.", href: '/blog/office-fitout-design-brief-newcastle', category: 'Article' },
  { title: "Landlord or Tenant Works? A Newcastle Office Fitout Responsibility Checklist", description: "Put landlord and tenant works into one clear schedule so scope gaps, delivery dependencies and unresolved lease questions are visible before commitment.", href: '/blog/landlord-tenant-fitout-works-newcastle', category: 'Article' },
  { title: "Office Fitout Variations Newcastle: Keep Scope, Cost and Decisions on Track", description: "Use a clear change register to distinguish requests, priced proposals, approved changes and unresolved exposure throughout your Newcastle office fitout.", href: '/blog/office-fitout-variations-newcastle', category: 'Article' },
  { title: 'DBT boardroom refurbishment, Warners Bay', description: 'Dynamic Business Technologies: the confirmed 2025 table, chairs and joinery scope with client feedback.', href: '/case-studies/dbt-boardroom-refresh', category: 'Page' },
  // Blog articles
  { title: 'What Is Tenant Representation?', description: 'How a tenant rep works, what it costs, and why you need one.', href: '/blog/what-is-tenant-representation-newcastle', category: 'Article' },
  { title: 'Newcastle FitOut Costs & Budget Planning', description: 'Define your scope, allowances and quote comparisons for a Newcastle office fitout.', href: '/blog/commercial-fitout-cost-newcastle-2026', category: 'Article' },
  { title: 'Make Good: Scope & Budget Planning', description: 'Gather lease and condition records, clarify the scope with your advisers and plan a site-specific budget.', href: '/blog/make-good-obligations-commercial-lease-cost', category: 'Article' },
]
