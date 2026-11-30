import Link from 'next/link'
import { articleEnquiry } from '@/lib/article-enquiry'
import type { Division } from '@/lib/blog'

export default function ArticleNextSteps({ slug, division }: { slug: string; division: Division }) {
  const fitout = articleEnquiry(slug, division).service === 'FitOut'
  const construction = fitout && /construction/.test(slug)
  const items = construction
    ? [{ href: '/commercial-construction', title: 'Client-side construction project management', text: 'Clarify the client brief, appointments and coordination responsibilities.' }, { href: '/office-fitout', title: 'Plan your office fit out', text: 'Connect workplace scope, budget and handover requirements.' }, { href: '/commercial-construction#construction-enquiry', title: 'Discuss your construction project', text: 'Share your site, project stage and timing through the construction project enquiry form.' }]
    : fitout
    ? [{ href: '/office-fitout', title: 'Plan your office fit out', text: 'Connect scope, budget and appointed contractor responsibilities.' }, { href: '/commercial-construction', title: 'Client-side construction project management', text: 'Understand the coordination role before appointing your project team.' }, { href: '/office-fitout#fitout-enquiry', title: 'Discuss your FitOut project', text: 'Share your site, project stage and timing through the project enquiry form.' }]
    : division === 'buyers-agency'
      ? [{ href: '/buyers-agency', title: 'Commercial buyer-side support', text: 'Turn your requirements into a search and due diligence brief.' }, { href: '/office-fitout', title: 'Plan beyond settlement', text: 'Consider workplace works and handover before committing to the premises.' }]
      : division === 'tenant-rep'
        ? [{ href: '/tenant-rep#packages', title: 'Compare tenant representation packages', text: 'See the process, inclusions and the next step for your lease.' }, { href: '/tenant-rep/newcastle#newcastle-enquiry', title: 'Discuss your Newcastle lease brief', text: 'Share your location, lease situation and timing through the leasing enquiry form.' }, { href: '/lease-health-check', title: 'Start a free Lease Health Check', text: 'Tell us about your current lease and next decision. Uploading the lease is optional.' }]
        : division === 'furniture'
          ? [{ href: '/furniture', title: 'Plan a Newcastle furniture project', text: 'Define product quantities, delivery, installation and quote inputs.' }, { href: '/catalogues/furniture', title: 'Browse the furniture catalogue', text: 'Bring a shortlist into your workplace brief.' }]
          : division === 'cleaning'
            ? [{ href: '/cleaning', title: 'Plan your commercial cleaning scope', text: 'Review service options and request a quote around your site, schedule and access.' }, { href: '/flourish', title: 'Connect your workplace care', text: 'Bring cleaning, plant hire and specialist compliance coordination into one brief.' }]
            : [{ href: '/resources/office-size-calculator', title: 'Test your workspace requirements', text: 'Use your team size and work patterns to start a space brief.' }, { href: '/tenant-rep', title: 'Compare your property options', text: 'Connect premises, occupancy costs and the next lease decision.' }]
  return <section className="article-next-steps rounded-2xl bg-light-teal" aria-label="Put this guide into practice">
    <h2 className="text-near-black text-2xl font-bold mb-6">Put this guide into practice.</h2>
    <div className="grid sm:grid-cols-2 gap-6">{items.map(item => <div key={item.href}><Link href={item.href} className="text-action-teal font-semibold underline underline-offset-4">{item.title}</Link><p className="text-charcoal mt-3 leading-relaxed">{item.text}</p></div>)}</div>
  </section>
}
