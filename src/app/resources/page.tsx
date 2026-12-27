import { markdownAddress } from '@/lib/markdown-address'
import VideoResources from '@/components/VideoResources'
import BlogTopicGuides from '@/components/BlogTopicGuides'
import { getAllCaseStudies } from '@/lib/case-studies'
import WorkplaceGuides from '@/components/WorkplaceGuides'
import ServiceFaq from '@/components/ServiceFaq'
import { ORGANIZATION_SCHEMA } from '@/lib/site-schema'
import { withPageSeo } from '@/lib/page-seo'
import Link from 'next/link'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Button from '@/components/Button'

const SEC    = { paddingTop: 'clamp(5rem,10vw,12rem)', paddingBottom: 'clamp(5rem,10vw,12rem)' }
const PAD    = { paddingLeft: 'clamp(1.5rem,8vw,10rem)', paddingRight: 'clamp(1.5rem,8vw,10rem)' }
import FadeIn from '@/components/FadeIn'
import { getPublicPosts, DIVISION_LABELS, DIVISION_COLORS, DIVISION_HERO_IMAGES } from '@/lib/blog'
import type { Division } from '@/lib/blog'

export const metadata = withPageSeo({
  title: 'Resources & Insights | Your Office Space',
  description: 'Commercial property tools, practical guides and approved client case studies to help Australian businesses plan their next workplace decision.',
  twitter: { card: 'summary_large_image', title: 'Resources | Your Office Space', description: 'Commercial property tools, workplace planning guides and approved Your Office Space client case studies.' },
  alternates: { canonical: 'https://www.yourofficespace.au/resources' , types: { 'text/markdown': markdownAddress('https://www.yourofficespace.au/resources') } },
  openGraph: {
    title: 'Resources & Insights | Your Office Space',
    description: 'Commercial property tools, workplace planning guides and approved Your Office Space client case studies.',
    url: 'https://www.yourofficespace.au/resources',
    siteName: 'Your Office Space',
    locale: 'en_AU',
    type: 'website',
    images: [{ url: '/og/og-resources.png', width: 1200, height: 630, alt: 'Free Commercial Property Tools. Your Office Space' }],
  },
})

const LEASING_TOOLS = [
  { title: 'Commercial Property Health Check', description: 'Review your lease, fitout, furniture and cleaning priorities before deciding what needs attention.', href: '/resources/health-check', features: ['Workplace priorities', 'Planning questions', 'Next steps'] },
  { title: 'Furniture Workspace Builder', description: 'Prepare a furniture layout brief using your space and workstation requirements. Confirm measurements and suitability before ordering.', href: '/resources/workspace-builder', features: ['Furniture brief', 'Layout planning', 'Scope review'] },
  { title: 'Space Planner', description: 'Explore a furniture layout using your own measurements. Confirm access, services and compliance with the appropriate advisers.', href: '/tools/space-planner', features: ['Measured layout', 'Furniture planning', 'Review before commitment'] },
  { title: 'Newcastle Market Context', description: 'Review local commercial property context, dates and questions to investigate alongside property-specific evidence.', href: '/market-snapshot', features: ['Local context', 'Evidence questions', 'Property planning'] },
  { title: 'Commercial Rent Calculator', description: 'See the full cost of a lease: monthly rent, outgoings, GST, a year-by-year schedule and your effective rent after incentives.', href: '/resources/commercial-rent-calculator', features: ['Instant result', 'Lease schedule', 'Optional value scenario'] },
  { title: 'Cap Rate Calculator', description: 'Calculate cap rate, indicative capitalised value or annual NOI from your own assumptions. Includes an NOI helper and illustrative sensitivity scenarios.', href: '/resources/cap-rate-calculator', features: ['Three calculation modes', 'Annual NOI helper', 'Clear valuation limits'] },
  { title: 'Commercial Stamp Duty Calculator', description: 'Estimate property transfer duty using the published 2026-27 general-rate assumptions. Confirm dutiable value, eligibility and the final assessment with your solicitor.', href: '/resources/stamp-duty-calculator', features: ['Jurisdiction-specific assumptions', 'Planning estimate', 'Official revenue sources'] },
  { title: 'Lease Risk Checker', description: 'Answer 10 questions and get an instant risk report. We flag the clauses that need attention. and tell you what to negotiate.', href: '/resources/lease-review', features: ['10-question assessment', 'Plain-English risk flags', 'Instant results'] },
  { title: 'Fitout Cost Estimator', description: 'Build an indicative fitout budget using the tool assumptions. Full breakdown across Basic, Mid-Range and Premium tiers.', href: '/resources/fitout-estimator', features: ['Indicative assumptions', 'Three quality tiers', 'Contingency included'] },
  { title: 'Lease Comparison Tool', description: 'Compare up to three lease options on true occupancy cost. not just face rent. Includes rent-free periods, outgoings and NPV.', href: '/resources/lease-comparison', features: ['3-way comparison', 'Effective rent calculation', 'Net Present Value'] },
  { title: 'Office Size Calculator', description: 'Work out how much space your team actually needs. Based on headcount, work style, and growth plans.', href: '/resources/office-size-calculator', features: ['Headcount-based', 'Growth buffer included', 'Instant result'] },
  { title: 'Should I Relocate?', description: 'Answer 6 questions about your lease, space, and team. Get an instant Red, Amber, or Green verdict on whether your business should move offices.', href: '/resources/relocate-quiz', features: ['6-question assessment', 'RAG verdict', 'Specific next steps'] },
]

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'tenant-rep', label: 'Tenant Rep' },
  { id: 'furniture', label: 'Furniture & Fitout' },
  { id: 'cleaning', label: 'Cleaning' },
  { id: 'general', label: 'General' },
]

export default function ResourcesPage() {
  const posts = getPublicPosts()
  const caseStudies = getAllCaseStudies().slice(0, 3)

  return (
    <>
      <Nav />

      <main id="main-content" tabIndex={-1}>

      {/* ─── SCHEMA ────────────────────────────────────────── */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'ItemList',
            '@id': 'https://www.yourofficespace.au/resources#planning-tools',
            name: 'Commercial property planning tools',
            numberOfItems: LEASING_TOOLS.length,
            itemListElement: LEASING_TOOLS.map((tool, index) => ({ '@type': 'ListItem', position: index + 1, name: tool.title, url: 'https://www.yourofficespace.au' + tool.href })),
          },
          {
            '@type': 'ItemList',
            '@id': 'https://www.yourofficespace.au/resources#case-studies',
            name: 'Client case studies',
            numberOfItems: caseStudies.length,
            itemListElement: caseStudies.map((study, index) => ({ '@type': 'ListItem', position: index + 1, name: study.title, url: `https://www.yourofficespace.au/case-studies/${study.slug}` })),
          },
          {
            "@type": "WebPage",
            "name": "Resources & Tools. Your Office Space",
            "description": "Practical tools including a lease risk checker, fit out estimator, lease comparison and office size calculator for Australian business owners.",
            "url": "https://www.yourofficespace.au/resources"
          },

        ]
      }) }} />

      {/* ─── HERO ─────────────────────────────── */}
      <section className="bg-near-black" style={{ paddingTop: 'clamp(7rem,14vw,13rem)', paddingBottom: 'clamp(5rem,10vw,8rem)' }}>
        <div className="max-w-screen-xl mx-auto" style={PAD}>
          <FadeIn>
            <p className="text-teal font-semibold uppercase tracking-[0.3em] mb-5" style={{ fontSize: '0.72rem' }}>Resources</p>
            <h1 className="text-white font-black uppercase leading-none tracking-tight mb-8"
              style={{ fontSize: 'clamp(2.25rem,6vw,6.5rem)' }}>
              Tools. Insights.<br />Real outcomes.
            </h1>
            <p className="text-white/60 font-light leading-relaxed"
              style={{ fontSize: '1rem', maxWidth: '38rem', lineHeight: 1.75 }}>
              Free tools for commercial property decisions, practical articles, workplace planning guides and approved client case studies. Some tools request contact details to unlock results or a report.
            </p>
          </FadeIn>
        </div>
      </section>

      <VideoResources />
      <section id="case-studies" aria-labelledby="resources-case-studies-heading" className="bg-warm-grey" style={{ ...SEC, scrollMarginTop: '140px' }}>
        <div style={{ ...PAD, maxWidth: '1280px', margin: '0 auto' }}>
          <p className="text-teal font-semibold uppercase" style={{ fontSize: '0.72rem', letterSpacing: '0.2em', marginBottom: '16px' }}>Client case studies</p>
          <h2 id="resources-case-studies-heading" className="text-near-black font-bold" style={{ fontSize: 'clamp(1.75rem,3.5vw,3rem)', lineHeight: 1.2, marginBottom: '20px' }}>See how YOS helps businesses move forward.</h2>
          <p className="text-charcoal" style={{ maxWidth: '44rem', lineHeight: 1.8, marginBottom: '24px' }}>Explore the challenge, the work undertaken and the documented outcome. Each published case study includes client-approved project details.</p>
          <Link href="/case-studies" className="text-teal font-semibold" style={{ display: 'inline-block', marginBottom: '32px' }}>View all case studies →</Link>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px' }}>
            {caseStudies.map(study => <Link key={study.slug} href={`/case-studies/${study.slug}`} className="bg-white text-charcoal no-underline hover:text-dark-teal" style={{ display: 'block', padding: 'clamp(24px,4vw,40px)', border: '1px solid #d6dddd', borderRadius: '8px' }}>
              {study.logo && <Image src={study.logo} alt={`${study.client} logo`} width={294} height={165} style={{ objectFit: 'contain', maxWidth: '100%', height: 'auto', marginBottom: '24px' }} />}
              <h3 className="text-near-black font-bold" style={{ fontSize: '1.4rem', lineHeight: 1.35, marginBottom: '16px' }}>{study.title}</h3>
              <p style={{ maxWidth: '46rem', lineHeight: 1.8, marginBottom: '24px' }}>{study.excerpt}</p>
              <span className="text-teal font-semibold">Read case study →</span>
            </Link>)}
          </div>
        </div>
      </section>

      {/* ─── FREE TOOLS ───────────────────────── */}
      <section className="bg-white" style={SEC}>
        <div className="max-w-screen-xl mx-auto" style={PAD}>

          {/* Leasing Tools */}
          <FadeIn>
            <p className="text-teal font-semibold uppercase tracking-[0.3em] mb-5" style={{ fontSize: '0.72rem' }}>Leasing tools</p>
            <h2 className="text-near-black font-black uppercase leading-tight tracking-tight mb-10 md:mb-16"
              style={{ fontSize: 'clamp(1.75rem,3.5vw,3.5rem)' }}>
              Built for decisions.<br />Free to use.
            </h2>
          </FadeIn>

          <p className="text-charcoal" style={{ marginBottom: '32px', lineHeight: 1.8 }}>Compare the assumptions before comparing properties. <Link href="/insights/lease-costs" className="text-action-teal font-semibold underline">Read the guide to commercial lease costs</Link>.</p>
          <p className="text-charcoal" style={{ marginBottom: '32px', lineHeight: 1.8 }}>Planning a lease decision for a not-for-profit organisation? <Link href="/not-for-profit-lease-support" className="text-action-teal font-semibold underline">Explore not-for-profit lease support in Newcastle and the Hunter</Link>, including the current programme details and application process.</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6" style={{ marginBottom: 'clamp(5rem,10vw,10rem)' }}>
            {LEASING_TOOLS.map((tool, i) => (
              <FadeIn key={tool.title} delay={i * 60}>
                <Link href={tool.href} className="group no-underline flex flex-col h-full bg-white border border-gray-100 hover:border-teal transition-colors duration-200"
                  style={{ padding: '2.5rem 2.25rem' }}>
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-near-black font-black uppercase tracking-tight group-hover:text-teal transition-colors"
                      style={{ fontSize: '1.05rem', maxWidth: '16ch' }}>{tool.title}</h3>
                    <span className="bg-teal text-white font-bold flex-shrink-0 ml-3"
                      style={{ fontSize: '0.58rem', letterSpacing: '0.15em', padding: '0.3rem 0.65rem', textTransform: 'uppercase' }}>Free</span>
                  </div>
                  <p className="text-charcoal font-light leading-relaxed flex-1"
                    style={{ fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1.75rem' }}>{tool.description}</p>
                  <div className="flex flex-wrap gap-2" style={{ marginBottom: '2rem' }}>
                    {tool.features.map((f) => (
                      <span key={f}
                        className="text-charcoal font-medium border border-gray-200 bg-gray-50"
                        style={{ fontSize: '0.72rem', letterSpacing: '0.02em', padding: '0.25rem 0.65rem' }}>
                        {f}
                      </span>
                    ))}
                  </div>
                  <div style={{ paddingTop: '1.5rem', borderTop: '1px solid #F3F4F6', marginTop: 'auto' }}>
                    <span className="text-teal font-bold uppercase tracking-widest group-hover:text-dark-teal transition-colors"
                      style={{ fontSize: '0.65rem', letterSpacing: '0.18em' }}>Open tool →</span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

        </div>
      </section>

      <WorkplaceGuides kind="tenant" />
      <WorkplaceGuides kind="buyer" />
      <BlogTopicGuides />

      {/* ─── INSIGHTS: ARTICLES ───────────────── */}
      <section className="bg-warm-grey" style={SEC}>
        <div className="max-w-screen-xl mx-auto" style={PAD}>
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-16">
              <div>
                <p className="text-teal font-semibold uppercase tracking-[0.3em] mb-5" style={{ fontSize: '0.72rem' }}>Articles</p>
                <h2 className="text-near-black font-black uppercase leading-tight tracking-tight"
                  style={{ fontSize: 'clamp(1.75rem,3.5vw,3.5rem)' }}>
                  Insights &amp; advice.
                </h2>
              </div>
              <Link href="/blog"
                className="text-teal font-bold uppercase tracking-widest no-underline hover:text-dark-teal transition-colors flex-shrink-0"
                style={{ fontSize: '0.72rem' }}>
                View all articles →
              </Link>
            </div>
          </FadeIn>

          {/* Filter tabs */}
          <FadeIn delay={60}>
            <div className="flex flex-wrap gap-2 mb-12">
              {FILTERS.map(f => (
                <Link key={f.id} href={f.id === 'all' ? '/blog' : `/blog?division=${f.id}`}
                  className="no-underline border border-gray-200 bg-white hover:border-teal hover:text-teal transition-colors text-near-black font-medium"
                  style={{ padding: '0.5rem 1.25rem', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                  {f.label}
                </Link>
              ))}
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: '2rem' }}>
            {posts.slice(0, 6).map((post, i) => {
              const readTime = Math.max(2, Math.round(post.body.split(' ').length / 200))
              return (
                <FadeIn key={post.slug} delay={i * 60}>
                  <Link href={`/blog/${post.slug}`}
                    className="group no-underline flex flex-col h-full bg-white hover:border-teal border border-white/10 transition-colors duration-200"
                    style={{ borderRadius: '0.875rem', overflow: 'hidden' }}>

                    {/* Hero image */}
                    <div style={{ position: 'relative', height: '13rem', flexShrink: 0, overflow: 'hidden', background: '#F3F4F6' }}>
                      <Image
                        src={post.heroImage || DIVISION_HERO_IMAGES[post.division as Division]}
                        alt={post.title}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                        <span className={`text-white font-bold uppercase tracking-widest inline-block ${DIVISION_COLORS[post.division as Division]}`}
                          style={{ fontSize: '0.58rem', padding: '0.3rem 0.7rem', borderRadius: '9999px' }}>
                          {post.categoryLabel || DIVISION_LABELS[post.division as keyof typeof DIVISION_LABELS]}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <h3 className="text-near-black font-black leading-tight tracking-tight group-hover:text-teal transition-colors"
                        style={{ fontSize: '1rem', lineHeight: 1.3, marginBottom: '0.875rem' }}>
                        {post.title}
                      </h3>
                      <p className="text-charcoal font-light leading-relaxed"
                        style={{ fontSize: '0.875rem', lineHeight: 1.75, marginBottom: '1.5rem', flex: 1 }}>
                        {post.excerpt.length > 110 ? post.excerpt.slice(0, 110) + '…' : post.excerpt}
                      </p>
                      {/* Footer row */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.25rem', borderTop: '1px solid #F3F4F6' }}>
                        <div>
                          <p style={{ color: '#666666', fontSize: '0.72rem', fontWeight: 400, lineHeight: 1.4 }}>
                            {new Date(post.date).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </p>
                          <p style={{ color: '#666666', fontSize: '0.72rem', fontWeight: 300, lineHeight: 1.4 }}>{readTime} min read</p>
                        </div>
                        <span className="text-teal font-bold group-hover:text-dark-teal transition-colors"
                          style={{ fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Read →</span>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────── */}
      <section className="bg-teal text-white" style={SEC}>
        <div className="max-w-screen-xl mx-auto" style={PAD}>
          <FadeIn>
            <div className="flex flex-col items-center text-center" style={{ maxWidth: '44rem', margin: '0 auto' }}>
            <h2 className="text-white font-black uppercase leading-tight tracking-tight mb-6 w-full"
              style={{ fontSize: 'clamp(1.75rem,3.5vw,3.5rem)' }}>
              Tools get you started.<br />A conversation gets you moving.
            </h2>
            <p className="text-white font-light leading-relaxed mb-12 w-full"
              style={{ fontSize: '1rem', lineHeight: 1.75 }}>
              Use the tools to build your understanding. Then talk to our team when you&apos;re ready to act. First conversation is free.
            </p>
            <Button href="/contact#contact-enquiry" variant="dark" size="lg">Enquire</Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <ServiceFaq items={[{"question": "Are the tools free to use?", "answer": "The listed planning tools have no usage charge. Some tools request your name and work email to unlock a result or report. A tailored advisory or project engagement is separately scoped."}, {"question": "Can I rely on a calculator result as a final quote?", "answer": "No. Results are indicative and depend on the inputs and assumptions shown. Confirm current rates, site conditions and scope before making a decision. Obtain legal, tax or financial advice where relevant."}, {"question": "Which tool should I use first?", "answer": "Use the office size calculator for an initial space brief, the lease comparison tool to assess options, or the FitOut estimator for an indicative project budget. If you already have a lease, start with a lease risk review."}]} />
      </main>

      <Footer />
    </>
  )
}
