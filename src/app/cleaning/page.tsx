import FlourishServices from '@/components/FlourishServices'
import BlogVideo from '@/components/BlogVideo'
import { getVideoResource, videoSchema } from '@/lib/video-resources'
import { ORGANIZATION_SCHEMA } from '@/lib/site-schema'
import { withPageSeo } from '@/lib/page-seo'
import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import SectionLabel from '@/components/SectionLabel'
import Button from '@/components/Button'
import Footer from '@/components/Footer'
import { CheckIcon } from '@/components/Icons'

const SEC    = { paddingTop: 'clamp(5rem,10vw,12rem)', paddingBottom: 'clamp(5rem,10vw,12rem)' }
const SEC_SM = { paddingTop: 'clamp(3rem,6vw,5rem)',   paddingBottom: 'clamp(3rem,6vw,5rem)' }
const PAD    = { paddingLeft: 'clamp(1.25rem,3vw,2rem)', paddingRight: 'clamp(1.25rem,3vw,2rem)' }
import FadeIn from '@/components/FadeIn'
import ContactForm from '@/components/ContactForm'
import ReviewsCarousel from '@/components/ReviewsCarousel'
import { CLIENT_REVIEWS } from '@/lib/client-reviews'
import ServiceFaq from '@/components/ServiceFaq'

const CLEANING_REVIEWS = [...CLIENT_REVIEWS].sort((a, b) => Number(b.name === 'Sophie Collinson') - Number(a.name === 'Sophie Collinson'))

const CLEANING_FAQS = [
  { question: 'What happens after I request a cleaning quote?', answer: 'We discuss your workplace and service area, arrange a site inspection, then prepare a written proposal covering tasks, frequency, access and exclusions. The scope and commencement arrangements are agreed before cleaning starts, with monthly quality assurance for ongoing services. You can enquire with just your name and email.' },
  { question: 'How is commercial cleaning priced?', answer: 'Pricing depends on the size, use, frequency, access and agreed Scope of Works. We inspect the site before preparing a tailored proposal.' },
  { question: 'Do you use the same cleaning team every visit?', answer: 'We aim to keep the same team on each site wherever possible, supported by documented scopes, site notes and quality checks.' },
  { question: 'Where is commercial cleaning available?', answer: 'The Flourish Team provides commercial cleaning in Newcastle CBD and Lake Macquarie, with monthly quality assurance.' },
  { question: 'How often should a commercial office be cleaned?', answer: 'The right frequency depends on occupancy, visitor numbers, amenities and presentation requirements. We recommend a schedule after inspecting the workplace.' },
  { question: 'What is included in a standard office clean?', answer: 'The agreed scope may include rubbish removal, kitchens, bathrooms, surface wiping, vacuuming and hard-floor care. Every inclusion and exclusion is documented before service begins.' },
  { question: 'Can cleaning happen after hours?', answer: 'Yes. Access, timing, alarms, keys and security requirements are agreed during the site inspection and documented before commencement.' },
  { question: 'How do you manage quality?', answer: 'The scope is documented, issues have a direct management pathway and Sarah oversees regular quality assurance so standards remain visible.' },
  { question: 'Can you handle a post-FitOut clean and ongoing service?', answer: 'Yes. A handover clean and the ongoing workplace service can be coordinated as separate, clearly scoped workstreams.' },
] as const

export const metadata = withPageSeo({
  title: 'Commercial & Office Cleaning Newcastle | YOS',
  description: 'Commercial and office cleaning for Newcastle CBD and Lake Macquarie. Clear task schedules, monthly quality audits and a tailored quote after a site inspection.',
  twitter: { card: 'summary_large_image', title: 'Commercial Cleaning Newcastle | Your Office Space', description: 'Clear scope, consistent teams wherever possible and direct quality management.' },
  alternates: { canonical: 'https://www.yourofficespace.au/cleaning' },
  openGraph: {
    title: 'Commercial Cleaning Newcastle | Consistent, Accountable, Local | Your Office Space',
    description: 'Office cleaning for Newcastle CBD and Lake Macquarie, with a clear scope, consistent teams wherever possible and regular quality checks.',
    url: 'https://www.yourofficespace.au/cleaning',
    images: [{ url: '/og/og-cleaning.png', width: 1200, height: 630, alt: 'Commercial Office Cleaning Newcastle | Consistent, Accountable, Local | Your Office Space' }],
    siteName: 'Your Office Space',
    locale: 'en_AU',
    type: 'website',
  },
})

export default function CleaningPage() {
  const capability = getVideoResource('commercial-office-cleaning-newcastle')
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          ORGANIZATION_SCHEMA,
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.yourofficespace.au" },
              { "@type": "ListItem", "position": 2, "name": "Commercial Cleaning Newcastle", "item": "https://www.yourofficespace.au/cleaning" }
            ]
          },
          {
            "@type": "Service",
            "@id": "https://www.yourofficespace.au/cleaning#service",
            "name": "Commercial Cleaning Newcastle",
            "provider": { "@id": "https://www.yourofficespace.au/#organization" },
            "description": "Office cleaning for workplaces in Newcastle CBD and Lake Macquarie, with a documented scope and regular quality assurance.",
            "areaServed": [
              { "@type": "Place", "name": "Newcastle CBD" },
              { "@type": "City", "name": "Lake Macquarie" }
            ],
            "serviceType": "Commercial Cleaning",
            "url": "https://www.yourofficespace.au/cleaning"
          }
        ]
      }) }} />
      <Nav />

      <main id="main-content" tabIndex={-1}>
      <section className="relative min-h-[86vh] flex items-center bg-near-black overflow-hidden"
        style={SEC}>
        <Image src="/images/furniture/space-liverpool-b.jpg" alt="Clean, presentation-ready commercial workplace" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-near-black/75" />
        <div className="relative z-10 max-w-screen-xl mx-auto" style={PAD}>
          <FadeIn delay={0}>
            <SectionLabel>Commercial Cleaning</SectionLabel>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="text-white font-black leading-[0.95] tracking-tight max-w-4xl mb-8"
              style={{ fontSize: 'clamp(2rem,6vw,6rem)' }}>
              Commercial cleaning Newcastle.<br />
              <span className="text-teal">A clear scope. An accountable team.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-white/80 font-light leading-relaxed max-w-2xl mb-8 sm:mb-12"
              style={{ fontSize: 'clamp(1.05rem, 2vw, 1.375rem)' }}>
              Commercial and office cleaning for Newcastle CBD and Lake Macquarie, with a documented Scope of Works, consistent teams wherever possible and quality assurance overseen by Sarah.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <div className="flex flex-row flex-wrap gap-4 items-center">
              <a href="#cleaning-quote-form" className="cleaning-quote-button bg-teal text-white no-underline hover:bg-dark-teal">
                Get a cleaning quote
              </a>
              <a href="#cleaning-quote-form"
                className="cleaning-quote-button inline-flex min-h-14 min-w-40 items-center justify-center gap-2 rounded-lg border-2 border-white/70 px-8 py-4 text-white font-bold no-underline transition hover:-translate-y-0.5 hover:bg-white/10 hover:border-white motion-reduce:transform-none"
                style={{ fontSize: 'clamp(0.85rem,1.5vw,1rem)', letterSpacing: '0.02em' }}>
                Enquire
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <nav aria-label="Commercial cleaning page sections" className="bg-warm-grey border-b border-black/10">
        <div className="max-w-screen-xl mx-auto flex flex-wrap gap-x-8 gap-y-3" style={{ ...PAD, paddingTop: 24, paddingBottom: 24 }}>
          {[
            ['#cleaning-services', 'Cleaning services'],
            ['#office-cleaning-newcastle', 'Office cleaning scope'],
            ['#cleaning-start', 'How to get started'],
            ['#cleaning-reviews-heading', 'Client feedback'],
            ['#cleaning-planning', 'Costs and planning guides'],
          ].map(([href, label]) => <a key={href} href={href} className="text-dark-teal font-semibold underline underline-offset-4 py-2">{label}</a>)}
        </div>
      </nav>

      <section className="bg-white" style={SEC_SM} aria-labelledby="office-cleaning-pack"><div className="max-w-screen-xl mx-auto" style={PAD}>
        <SectionLabel onLight>Office cleaning Newcastle: scope and checklist</SectionLabel>
        <h2 id="office-cleaning-pack" className="text-near-black text-3xl" style={{ marginTop: 20, marginBottom: 24 }}>Compare the same tasks, frequency and standards.</h2>
        <p className="text-charcoal leading-relaxed" style={{ maxWidth: '48rem', marginBottom: 24 }}>List each area, its tasks and the visit pattern. Keep periodic detail work, consumables, access and exclusions visible before comparing proposals. Our guide and four-page planning pack help you prepare that conversation and record quality-review actions.</p>
        <div className="flex flex-col sm:flex-row gap-4"><Button href="/blog/commercial-cleaning-newcastle-what-to-expect" variant="primary">Read the office cleaning guide</Button><Button href="/guides/workplace-cleaning-scope-checklist.pdf" download variant="outline">Download the cleaning pack (PDF)</Button></div>
        <p className="text-charcoal text-sm" style={{ marginTop: 20 }}>No email required. Current service area: Newcastle CBD and Lake Macquarie. A site inspection and written proposal confirm the actual scope and service arrangements.</p>
      </div></section>

      <section className="bg-warm-grey" style={SEC_SM} aria-labelledby="office-cleaning-newcastle">
        <div className="max-w-screen-xl mx-auto" style={PAD}>
          <SectionLabel onLight>Office cleaning Newcastle</SectionLabel>
          <h2 id="office-cleaning-newcastle" className="text-near-black font-bold text-3xl scroll-mt-24" style={{ marginTop: 20, marginBottom: 24 }}>A cleaning schedule built around your working week.</h2>
          <p className="text-charcoal leading-relaxed" style={{ maxWidth: '48rem', marginBottom: 24 }}>A hybrid office, a busy reception and shared amenities create different workloads. We clarify the areas, tasks, visit pattern and access before preparing a proposal. Our service covers Newcastle CBD and Lake Macquarie; your address and site requirements are confirmed during the enquiry.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Routine office tasks', body: 'Agree accessible surfaces, waste, kitchens, amenities and floor care. Record the frequency and standard for each area rather than relying on a general promise to clean the office.' },
              { title: 'Periodic work and exclusions', body: 'Keep detail work, consumables, equipment exclusions and specialist requirements visible. Confirm what is included and what needs separate assessment or pricing.' },
              { title: 'Access and accountability', body: 'Agree service times, authorised access and the issue-reporting pathway. Sarah oversees monthly quality audits against the written scope.' },
            ].map(item => <article key={item.title} className="bg-white border border-black/10 p-6"><h3 className="text-near-black text-xl font-bold mb-4">{item.title}</h3><p className="text-charcoal leading-relaxed">{item.body}</p></article>)}
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4" style={{ marginTop: 28 }}>
            <Button href="/blog/office-cleaning-frequency-newcastle" variant="primary">Plan your cleaning frequency</Button>
            <Button href="/blog/after-hours-office-cleaning-newcastle" variant="outline">Prepare after-hours access</Button>
          </div>
          <p className="text-charcoal leading-relaxed" style={{ marginTop: 24 }}><Link href="/guides/office-cleaning-planning-template.txt" className="text-dark-teal font-semibold underline underline-offset-4">Download the editable office cleaning planning template (TXT)</Link>. No email required. Keep passwords and alarm codes out of the general brief.</p>
        </div>
      </section>

      {capability && <section className="bg-white" style={SEC_SM} aria-label="Cleaning capability video">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema(capability)).replace(/</g, '\\u003c') }} />
        <div className="max-w-screen-xl mx-auto" style={PAD}><BlogVideo video={capability.video} /></div>
      </section>}

      {/* STATS BAR */}
      <section className="bg-near-black border-b border-white/5"
        style={SEC_SM}>
        <FadeIn>
          <div className="max-w-screen-xl mx-auto" style={PAD}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white/5">
              {[
                { stat: 'Consistent team', label: 'Wherever possible, with documented site notes' },
                { stat: 'Monthly', label: 'Quality audits on every site' },
                { stat: 'After hours', label: 'Timing agreed around your workplace' },
                { stat: 'Clear scope', label: 'Tasks and standards documented' },
              ].map(item => (
                <div key={item.label} className="bg-near-black text-center" style={{ padding: 'clamp(1.5rem,3vw,2.5rem) clamp(1rem,2vw,1.5rem)' }}>
                  <p className="text-teal font-black text-2xl lg:text-3xl mb-2 leading-tight">{item.stat}</p>
                  <p className="text-white/50 font-light text-sm leading-snug">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ─── IMAGE BREAK 1 ─────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ height: 'clamp(26rem,42vw,38rem)' }}>
        <Image src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1920&q=80" alt="Immaculately clean modern commercial office" fill className="object-cover object-center" />
        <div className="absolute inset-0" style={{ background: 'rgba(10,59,56,0.52)' }} />
        <div className="absolute inset-0 flex items-end max-w-screen-xl mx-auto" style={{ paddingLeft: 'clamp(1.25rem,3vw,2rem)', paddingRight: 'clamp(1.25rem,3vw,2rem)', paddingBottom: 'clamp(2.5rem,6vw,5rem)' }}>
          <FadeIn>
            <p className="text-white font-semibold" style={{ fontSize: 'clamp(1.1rem,2.2vw,1.5rem)', maxWidth: '44rem', lineHeight: 1.75, borderLeft: '3px solid #00B5A5', paddingLeft: '1.5rem' }}>
              Cleaning scopes are documented around the site, access requirements, service frequency and agreed quality checks.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-warm-grey cleaning-reviews" style={SEC_SM} aria-labelledby="cleaning-reviews-heading">
        <div className="max-w-screen-xl mx-auto" style={PAD}>
          <SectionLabel>Client feedback</SectionLabel>
          <h2 id="cleaning-reviews-heading" className="text-near-black font-bold" style={{ fontSize: 'clamp(1.75rem,3.5vw,3rem)', marginTop: '1rem' }}>What businesses say about YOS.</h2>
          <p className="text-charcoal leading-relaxed" style={{ marginTop: '1rem', maxWidth: '44rem' }}>Feedback from clients across our workplace services, starting with commercial cleaning.</p>
          <ReviewsCarousel reviews={CLEANING_REVIEWS} />
          <p className="text-charcoal leading-relaxed text-center" style={{ marginTop: 24 }}>The cleaning feedback from Sophie Collinson at Jirsch Sutherland is an existing client review. <a href="https://share.google/HXVrtRaWPBmZm0aEh" target="_blank" rel="noopener noreferrer" className="text-dark-teal font-semibold underline underline-offset-4">Read the original Google review<span className="sr-only"> (opens in a new tab)</span></a>.</p>
        </div>
      </section>

      <section className="bg-white"
        style={SEC}>
        <div className="max-w-screen-xl mx-auto" style={PAD}>
          <FadeIn>
            <SectionLabel>What we clean</SectionLabel>
            <h2 id="cleaning-services" className="text-near-black font-bold leading-tight tracking-tight mt-3 mb-10 max-w-2xl scroll-mt-24"
              style={{ fontSize: 'clamp(1.5rem, 3.5vw, 3rem)' }}>
              Practical services for working spaces.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                type: 'Regular Office Cleaning',
                services: [
                  'Daily office cleaning',
                  'Kitchen and break room',
                  'Washroom maintenance',
                  'Carpet and hard floor care',
                  'Glass and internal touchpoints',
                ],
                note: 'Professional environments demand professional cleaning.'
              },
              {
                type: 'Full Detail Cleaning',
                services: [
                  'Detailed surfaces and edges',
                  'Skirtings and internal glass',
                  'Kitchen and washroom detail',
                  'Carpet and hard-floor attention',
                  'Agreed periodic tasks',
                ],
                note: 'A deeper scheduled clean beyond the regular service.'
              },
              {
                type: 'Mini Detail Cleaning',
                services: [
                  'High-touch point attention',
                  'Kitchen and washroom refresh',
                  'Targeted dust and marks',
                  'Selected floor areas',
                  'Tasks agreed for the site',
                ],
                note: 'A focused reset between larger detail cleans.'
              },
              {
                type: 'Hygiene and Post-Construction',
                services: [
                  'Deep site cleanup',
                  'Dust removal and disposal',
                  'Debris extraction',
                  'Hygiene-bin servicing by arrangement',
                  'Final readiness preparation',
                ],
                note: 'We coordinate closely with your fit out and building teams.'
              },
            ].map((category, i) => (
              <FadeIn key={category.type} delay={i * 70} direction="up">
                <article className="bg-warm-grey rounded-2xl border border-black/5 p-7 sm:p-10 h-full hover:border-teal">
                  <h3 className="text-near-black font-bold text-base mb-5 border-b-2 border-teal pb-3">
                    {category.type}
                  </h3>
                  <ul className="space-y-2.5 mb-5">
                    {category.services.map(service => (
                      <li key={service} className="flex items-start pl-4 border-l-2 border-teal">
                        <span className="text-charcoal font-light text-sm">{service}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-mid-grey font-light text-sm font-semibold border-t border-gray-200 pt-4">
                    {category.note}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white" style={SEC_SM} aria-labelledby="cleaning-start">
        <div className="max-w-screen-xl mx-auto" style={PAD}>
          <SectionLabel>From enquiry to an agreed service</SectionLabel>
          <h2 id="cleaning-start" className="text-near-black text-3xl font-bold scroll-mt-24" style={{ marginTop: 20, marginBottom: 32 }}>Know what happens before the first clean.</h2>
          <ol className="grid md:grid-cols-3 gap-8 list-none">
            {[
              { title: '1. Confirm the workplace', body: 'Share the address, type of workplace, preferred schedule and the issue you want resolved. We confirm the site and requirements within Newcastle CBD and Lake Macquarie.' },
              { title: '2. Inspect and agree the scope', body: 'A site inspection informs a written proposal covering areas, tasks, visit frequency, access and exclusions. Routine, periodic and separately quoted work stay distinct.' },
              { title: '3. Set up, then review', body: 'Confirm commencement, site instructions and contacts. Sarah oversees monthly quality assurance against the agreed scope, with a direct pathway for issues and approved changes.' },
            ].map(step => <li key={step.title} className="border-t-2 border-teal" style={{ paddingTop: 24 }}><h3 className="text-near-black text-xl font-bold" style={{ marginBottom: 16 }}>{step.title}</h3><p className="text-charcoal leading-relaxed">{step.body}</p></li>)}
          </ol>
          <p className="text-charcoal leading-relaxed" style={{ marginTop: 32 }}>Pricing depends on the actual workload, not floor area alone. Compare visit counts, periodic tasks, consumables and commencement work using our <Link href="/blog/commercial-cleaning-cost-newcastle" className="text-dark-teal font-semibold underline underline-offset-4">commercial cleaning cost guide</Link>. Service timing and arrangements are confirmed in your proposal.</p>
        </div>
      </section>

      {/* LOCAL QUALITY OWNERSHIP */}
      <section className="bg-light-teal" style={SEC_SM}>
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] gap-10 lg:gap-16 items-center" style={PAD}>
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl aspect-[4/5] max-w-md">
              <Image src="/team/sarah-kelley.jpg" alt="Sarah Kelley, commercial cleaning quality lead at Your Office Space" fill sizes="(max-width: 1024px) 90vw, 32vw" className="object-cover" />
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <SectionLabel>Local quality ownership</SectionLabel>
            <h2 className="text-near-black font-bold leading-tight tracking-tight mt-3 mb-6" style={{ fontSize: 'clamp(2rem,4vw,4rem)' }}>
              A real person accountable for the standard.
            </h2>
            <p className="text-charcoal leading-relaxed text-lg mb-5 max-w-2xl">
              Sarah oversees the cleaning relationship and regular quality assurance. Your agreed scope, site feedback and follow-up stay connected to one accountable team.
            </p>
            <p className="text-near-black font-semibold">Sarah Kelley · Cleaning quality lead</p>
            <Link href="/about" className="inline-block text-dark-teal font-semibold underline underline-offset-4" style={{ marginTop: 20 }}>Meet the YOS team</Link>
          </FadeIn>
        </div>
      </section>

      {/* THE YOS DIFFERENCE */}
      <section className="bg-near-black"
        style={SEC}>
        <div className="max-w-screen-xl mx-auto" style={PAD}>
          <FadeIn>
            <SectionLabel>The YOS difference</SectionLabel>
            <h2 className="text-white font-bold leading-tight tracking-tight mt-3 mb-10 max-w-2xl"
              style={{ fontSize: 'clamp(1.5rem, 3.5vw, 3rem)' }}>
              How we keep the standard visible.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {[
              {
                title: 'Consistency with a documented handover',
                body: 'We aim to keep the same team on each site wherever possible. Documented scopes and site notes support a clear handover when cover or a change is needed.',
                aside: 'Site knowledge stays connected to the scope.'
              },
              {
                title: 'Monthly quality audits',
                body: 'Sarah oversees monthly quality assurance against the agreed Scope of Works, so the service stays connected to the standard promised.',
                aside: 'Accountability built into the contract.'
              },
              {
                title: 'Direct line to management',
                body: 'If something is not right, the issue goes to the team responsible for the service. The response stays connected to your Scope of Works.',
                aside: 'Real problems, real options.'
              },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 80} direction="up">
                <article className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 sm:p-10 h-full hover:bg-white/[0.07] hover:border-teal transition-colors duration-200">
                  <h3 className="text-white font-bold text-lg mb-4">{item.title}</h3>
                  <p className="text-white/80 font-light leading-relaxed mb-5" style={{ fontSize: "0.95rem", lineHeight: 1.8 }}>{item.body}</p>
                  <p className="text-white/35 font-light text-xs font-semibold border-t border-white/10 pt-4">{item.aside}</p>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="border-l-4 border-teal pl-8 py-6 bg-teal/[0.06] rounded-r-sm">
              <p className="text-white font-light leading-relaxed"
                style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)' }}>
                We show up because we have skin in the game.
                Your space matters to us personally. That changes how we work.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white" style={SEC} aria-labelledby="cleaning-case-study-heading">
        <div className="max-w-screen-xl mx-auto" style={PAD}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 'clamp(24px,5vw,64px)', alignItems: 'center' }}>
            <Image src="/images/case-studies/ginger-grain/service-area.webp" alt="Completed Ginger Grain service area following the builders clean" width={720} height={1280} sizes="(max-width: 767px) 90vw, 45vw" style={{ width: '100%', height: 'auto', maxHeight: '520px', objectFit: 'cover', borderRadius: '12px' }} />
            <div>
              <p className="text-dark-teal font-semibold" style={{ marginBottom: '16px' }}>Builders-clean case study</p>
              <h2 id="cleaning-case-study-heading" className="text-near-black font-bold" style={{ fontSize: 'clamp(1.75rem,3.5vw,3rem)', lineHeight: 1.2, marginBottom: '24px' }}>Ginger Grain: flexible cleaning around a moving programme.</h2>
              <p className="text-charcoal" style={{ lineHeight: 1.8, marginBottom: '20px' }}>A two-day builders clean of approximately 150 m² for Total Fitouts Newcastle. Close coordination with the project manager supported preparation for handover, and the builder accepted the finished clean.</p>
              <p className="text-charcoal" style={{ lineHeight: 1.8, marginBottom: '24px' }}>This Nelson Bay project was undertaken for a regular builder client. Our regular office and commercial cleaning service remains focused on Newcastle CBD and Lake Macquarie.</p>
              <Button href="/case-studies/ginger-grain-builders-clean-nelson-bay" variant="primary">Read the builders-clean case study</Button>
            </div>
          </div>
        </div>
      </section>

      {/* BUNDLE, cross-sell to fitout */}
      <section className="bg-warm-grey"
        style={SEC}>
        <FadeIn>
          <div className="max-w-screen-xl mx-auto" style={PAD}>
            <div className="bg-near-black rounded-3xl overflow-hidden grid lg:grid-cols-[1.05fr_0.95fr] min-h-[28rem]">
              <div className="relative min-h-[18rem] lg:min-h-full">
                <Image
                  src="/images/furniture/space-wsi-openplan.jpg"
                  alt="Finished commercial workplace ready for handover and ongoing cleaning"
                  fill
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-near-black/45 via-transparent to-transparent" aria-hidden="true" />
              </div>
              <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center items-start">
                <p className="text-teal font-bold text-xs tracking-widest uppercase mb-4">One coordinated handover</p>
                <h2 className="text-white font-bold leading-tight mb-5" style={{ fontSize: 'clamp(1.9rem,3.5vw,3.25rem)' }}>
                  Move into a finished workplace, then keep it that way.
                </h2>
                <p className="text-white/70 font-light text-base leading-relaxed mb-8 max-w-xl">
                  When we manage your FitOut, the final clean and ongoing service can be planned before handover. One scope, clear responsibilities and a workplace ready from day one.
                </p>
                <Button href="/office-fitout" variant="primary" size="lg">
                  Explore FitOut
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* INLINE QUOTE FORM */}
      <section id="cleaning-enquiry" aria-labelledby="cleaning-quote-heading" className="bg-near-black cleaning-enquiry" style={{ ...SEC, scrollMarginTop: '6rem' }}>
          <div className="max-w-screen-xl mx-auto" style={PAD}>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <div>
                <p className="text-teal font-bold text-xs tracking-widest uppercase mb-4">Get a Quote</p>
                <h2 id="cleaning-quote-heading" className="text-white font-bold leading-tight mb-5" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
                  Tell us about your space.
                </h2>
                <p className="text-white/60 font-light leading-relaxed mb-8" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.15rem)' }}>
                  We cover Newcastle CBD and Lake Macquarie. A site inspection informs the tailored proposal, with scope, service frequency and commencement arrangements confirmed for your workplace.
                </p>
                <div aria-labelledby="cleaning-next-steps" style={{ marginBottom: 32 }}>
                  <h3 id="cleaning-next-steps" className="text-white text-2xl" style={{ marginBottom: 20 }}>What happens next?</h3>
                  <ol className="list-decimal pl-5 text-white/80 leading-relaxed" style={{ display: 'grid', gap: 20 }}>
                    <li><strong>Discuss your workplace.</strong><p>Start with your name and email. An address, approximate size, preferred frequency and access times help if you know them.</p></li>
                    <li><strong>Inspect and define the scope.</strong><p>We confirm the service area and arrange a site inspection to understand the areas, tasks, access and any periodic work needed.</p></li>
                    <li><strong>Review the written proposal.</strong><p>Check the scope, price, frequency and exclusions before agreeing to commence. Ongoing cleaning includes monthly quality assurance overseen by Sarah.</p></li>
                  </ol>
                  <p className="text-white/80 leading-relaxed" style={{ marginTop: 20 }}>Requesting a quote does not start a cleaning service. Scope, pricing and commencement arrangements are agreed first.</p>
                </div>
                <aside aria-labelledby="cleaning-enquiry-proof" className="bg-white rounded-2xl" style={{ padding: 24, marginBottom: 32 }}>
                  <h3 id="cleaning-enquiry-proof" className="text-near-black text-xl" style={{ marginBottom: 16 }}>See a completed clean</h3>
                  <Link href="/case-studies/ginger-grain-builders-clean-nelson-bay" className="text-dark-teal font-semibold underline underline-offset-4">Ginger Grain: a builders clean for Total Fitouts Newcastle</Link>
                  <p className="text-charcoal leading-relaxed" style={{ marginTop: 16 }}>A two-day clean of approximately 150 m², coordinated around the builder’s moving programme. The builder accepted the finished clean. Extraction systems were excluded.</p>
                  <p className="text-charcoal leading-relaxed" style={{ marginTop: 16 }}>This Nelson Bay project was for a regular builder client. Regular office and commercial cleaning remains focused on Newcastle CBD and Lake Macquarie.</p>
                </aside>
                <div className="flex flex-col gap-2 text-white/40 text-sm">
                  {["Newcastle CBD", "Lake Macquarie", "Consistent teams wherever possible", "Monthly QA overseen by Sarah", "Site-specific proposal after inspection"].map(s => (
                    <span key={s} className="flex items-center gap-2"><CheckIcon />{s}</span>
                  ))}
                </div>
              </div>
              <div id="cleaning-quote-form" tabIndex={-1} aria-labelledby="cleaning-form-heading" className="bg-white rounded-2xl cleaning-enquiry-card" style={{ padding: 'clamp(1.25rem,3vw,2.5rem)', scrollMarginTop: '6rem' }}>
                <h3 id="cleaning-form-heading" className="text-near-black font-bold text-xl" style={{ marginBottom: '1rem' }}>Request a cleaning quote.</h3>
                <p className="text-charcoal leading-relaxed" style={{ marginBottom: '1.5rem' }}>Start with your name and email. Workplace details, phone number and timing are optional for this first enquiry. We will help clarify the scope with you.</p>
                <ContactForm initialService="Cleaning" entryPage="/cleaning" fixedService submitLabel="Request a cleaning quote" messagePlaceholder="If known: suburb, approximate size, preferred frequency, access times and whether this is an ongoing or one-off clean..." />
              </div>
            </div>
          </div>
      </section>

      <ServiceFaq heading="Clear answers before your first clean." items={CLEANING_FAQS} />

      {/* CTA */}
      <section className="bg-teal text-white"
        style={SEC}>
        <FadeIn>
          <div className="max-w-screen-xl mx-auto" style={PAD}>
            <div className="flex flex-col items-center text-center" style={{ maxWidth: '44rem', margin: '0 auto' }}>
              <h2 className="text-white font-bold leading-tight mb-5 w-full"
                style={{ fontSize: 'clamp(1.75rem, 4.5vw, 3.75rem)' }}>
                Ready to move to a better standard?
              </h2>
              <p className="text-white font-light text-lg leading-relaxed mb-10 w-full">
                Start with a site quote or send an enquiry. We&apos;ll confirm the scope before any service begins.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 items-center justify-center">
                <a href="#cleaning-quote-form" className="cleaning-quote-button bg-near-black text-white no-underline hover:bg-charcoal">
                  Get a cleaning quote
                </a>
                <a href="#cleaning-quote-form"
                  className="cleaning-quote-button inline-flex items-center gap-2 text-white font-bold border border-white/30 rounded-none px-6 py-3 no-underline hover:border-white transition-colors"
                  style={{ fontSize: 'clamp(0.85rem,1.5vw,1rem)', letterSpacing: '0.02em' }}>
                  Enquire
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Join the team */}
      <section style={{ background: '#111', paddingTop: 'clamp(3rem,6vw,4.5rem)', paddingBottom: 'clamp(3rem,6vw,4.5rem)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-screen-xl mx-auto" style={{ paddingLeft: 'clamp(1.25rem,3vw,2rem)', paddingRight: 'clamp(1.25rem,3vw,2rem)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Work with us</p>
            <p style={{ color: 'white', fontWeight: 800, fontSize: 'clamp(1rem,2.5vw,1.4rem)', margin: 0 }}>Looking for cleaning work in Newcastle or Lake Macquarie?</p>
          </div>
          <Button href="/cleaning/work-with-us" variant="primary" size="lg">
            Express interest
          </Button>
        </div>
      </section>

      <FlourishServices compact />

      <section className="bg-warm-grey" style={SEC_SM} aria-labelledby="cleaning-planning">
        <div className="max-w-screen-xl mx-auto" style={PAD}>
          <SectionLabel>Commercial cleaning Newcastle: practical planning</SectionLabel>
          <h2 id="cleaning-planning" className="text-near-black text-3xl font-bold scroll-mt-24" style={{ marginTop: 20, marginBottom: 32 }}>Choose, brief and review your cleaning service.</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { href: '/blog/office-christmas-shutdown-checklist', title: 'Before you lock up for Christmas', body: 'Ten practical shutdown checks, from water isolation and kitchen clear-outs to pre-shutdown and return cleans.' },
              { href: '/blog/office-cleaning-frequency-newcastle', title: 'Build a task-by-task cleaning schedule', body: 'Use a practical area matrix to connect attendance, routine tasks, daytime responsibilities and review triggers.' },
              { href: '/blog/after-hours-office-cleaning-newcastle', title: 'Prepare after-hours access safely', body: 'Clarify building access, restricted areas, credential custody and end-of-visit responsibilities before commencement.' },
              { href: '/blog/commercial-cleaning-cost-newcastle', title: 'Compare the whole cleaning cost', body: 'A worked annual comparison shows how visits, periodic work, consumables and one-off tasks change the headline price.' },
              { href: '/blog/switch-commercial-cleaning-company-newcastle', title: 'Plan a provider changeover', body: 'Keep dates, scope, key custody, starting condition and first-month reviews connected during a handover.' },
              { href: '/blog/what-good-commercial-cleaning-looks-like', title: 'Review cleaning quality', body: 'Separate missed scheduled tasks from scope changes, access problems and maintenance needs.' },
              { href: '/blog/commercial-cleaning-scope-busier-office', title: 'Update a busier office scope', body: 'Match the task schedule to attendance, visitor activity and shared-space use.' },
            ].map(guide => <article key={guide.href} className="bg-white border border-black/10" style={{ padding: 24 }}><h3 className="text-near-black text-xl font-bold" style={{ marginBottom: 16 }}><Link href={guide.href} className="underline underline-offset-4 hover:text-dark-teal">{guide.title}</Link></h3><p className="text-charcoal leading-relaxed">{guide.body}</p></article>)}
          </div>
        </div>
      </section>
      <div className="max-w-screen-xl mx-auto px-6 pb-8"><Link href="/blog#commercial-cleaning-newcastle" className="text-action-teal font-semibold underline underline-offset-4">Browse the Newcastle commercial cleaning guide collection</Link></div>
      <div style={{ padding: '1.5rem', textAlign: 'center' }}><Link href="/cleaning/work-with-us/cleaning" className="text-action-teal font-semibold underline">Interested in joining the cleaning team?</Link></div>
      </main>

      <Footer />
    </>
  )
}
