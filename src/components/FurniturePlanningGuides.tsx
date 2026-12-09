import Link from 'next/link'
import { getPostBySlug } from '@/lib/blog'

const GUIDE_GROUPS = [
  { title: 'Plan workplace acoustics with the furniture', description: 'Explore wall panels, desk screens and overhead treatment against the actual room and installation brief.', slugs: ['workplace-acoustics-newcastle', 'acoustic-wall-panels-newcastle', 'acoustic-desk-screens-newcastle', 'hanging-acoustic-ceiling-panels-newcastle'] },
  { title: 'Plan the brief and installed budget', description: 'Start with room requirements, quantities and comparable quote inclusions.', slugs: ['office-furniture-newcastle', 'office-furniture-budget-newcastle', 'compare-office-furniture-quotes-installed-cost'] },
  { title: 'Choose the right desks, chairs and rooms', description: 'Compare dimensions, adjustments, meeting requirements and custom options.', slugs: ['office-desks-newcastle', 'office-chairs-newcastle', 'boardroom-office-furniture-newcastle', 'standard-modified-custom-office-furniture-newcastle'] },
  { title: 'Reuse furniture and plan for growth', description: 'Review what can stay and what must adapt before replacing the whole workplace.', slugs: ['office-furniture-reuse-audit-newcastle', 'adaptable-office-furniture-growth-relocation', 'buy-office-furniture-before-lease-expiry'] },
  { title: 'Compare suppliers and organise installation', description: 'Use workplace examples, delivery checks and a written scope to prepare the handover.', slugs: ['humanscale-office-furniture-newcastle', 'thinkingworks-office-furniture-newcastle', 'experienced-office-furniture-newcastle-joe-kelley', 'office-furniture-supplier-experience-newcastle', 'office-furniture-aftercare-newcastle', 'diy-office-furniture-pickup-assembly-newcastle', 'commercial-furniture-supplier-guide-australia', 'newcastle-office-furniture-workplace-examples', 'office-furniture-installation-checklist-newcastle', 'office-furniture-delivery-installation-australia'] },
] as const

export default function FurniturePlanningGuides() {
  return <section className="bg-warm-grey" aria-labelledby="furniture-guides-heading" style={{ padding: 'clamp(3rem,6vw,5rem) 6%' }}><div style={{ maxWidth: 1280, margin: '0 auto' }}>
    <p className="text-action-teal text-xs font-bold uppercase tracking-widest" style={{ marginBottom: '1rem' }}>Practical buying guides</p>
    <h2 id="furniture-guides-heading" className="text-near-black text-2xl md:text-3xl font-bold" style={{ marginBottom: '1rem' }}>Choose the next furniture decision.</h2>
    <p className="text-readable-grey leading-relaxed" style={{ maxWidth: '48rem', marginBottom: '2rem' }}>Find the guide that matches your brief, from a Newcastle office chair purchase to a coordinated furniture project.</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{GUIDE_GROUPS.map(group => <article key={group.title} className="bg-white rounded-2xl" style={{ padding: 'clamp(1.5rem,3vw,2rem)', minWidth: 0 }}><h3 className="text-near-black text-xl font-bold" style={{ lineHeight: 1.35, marginBottom: '1rem' }}>{group.title}</h3><p className="text-readable-grey leading-relaxed" style={{ marginBottom: '1rem' }}>{group.description}</p><ul role="list" style={{ margin: 0, paddingLeft: '1.25rem', listStyle: 'disc' }}>{group.slugs.flatMap(slug => { const post = getPostBySlug(slug); return post ? [<li key={slug} style={{ padding: '.4rem 0', lineHeight: 1.65 }}><Link href={`/blog/${slug}`} className="text-action-teal font-semibold underline underline-offset-4" style={{ overflowWrap: 'anywhere' }}>{post.title}</Link></li>] : [] })}</ul></article>)}</div>
  </div></section>
}
