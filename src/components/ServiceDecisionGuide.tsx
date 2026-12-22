import Link from 'next/link'

type Props = {
  id: string
  title: string
  facts: readonly (readonly [string, string])[]
  evidence: { href: string; label: string; note: string }
}

/** Server-rendered service scope and published project evidence. */
export default function ServiceDecisionGuide({ id, title, facts, evidence }: Props) {
  return <section aria-labelledby={id} className="bg-warm-grey" style={{ padding: 'clamp(3rem,6vw,5rem) clamp(1.25rem,3vw,2rem)' }}>
    <div className="max-w-screen-xl mx-auto">
      <h2 id={id} className="text-near-black text-3xl mb-8">{title}</h2>
      <dl className="grid md:grid-cols-2 gap-6">
        {facts.map(([label, detail]) => <div key={label} className="bg-white rounded-xl p-6">
          <dt className="text-near-black font-semibold text-lg mb-3">{label}</dt>
          <dd className="text-charcoal leading-relaxed">{detail}</dd>
        </div>)}
      </dl>
      <aside aria-label="Relevant completed project" className="mt-8 border-l-4 border-teal pl-6">
        <Link href={evidence.href} className="text-dark-teal font-semibold underline underline-offset-4">{evidence.label}</Link>
        <p className="text-charcoal leading-relaxed mt-3 max-w-3xl">{evidence.note}</p>
      </aside>
    </div>
  </section>
}
