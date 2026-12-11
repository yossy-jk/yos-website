import layoutStyles from './guide-layout.module.css'
import Link from 'next/link'
export default function ToolGuide({ purpose, inputs, result, next, href }: { purpose: string; inputs: string; result: string; next: string; href: string }) {
  return <section  className={"bg-white" + ' ' + layoutStyles.guide01} aria-labelledby="tool-guide-heading">
    <div className={layoutStyles.guide02}>
      <h2 id="tool-guide-heading" className="text-2xl font-bold text-near-black">How to use this planning tool</h2>
      <p  className={"mt-4 leading-relaxed text-charcoal" + ' ' + layoutStyles.guide03}>{purpose}</p>
      <dl  className={"mt-6 grid gap-6 md:grid-cols-2" + ' ' + layoutStyles.guide04}>
        <div><dt className="font-bold text-near-black">What to have ready</dt><dd  className={"mt-2 leading-relaxed text-charcoal" + ' ' + layoutStyles.guide05}>{inputs}</dd></div>
        <div><dt className="font-bold text-near-black">What the result tells you</dt><dd  className={"mt-2 leading-relaxed text-charcoal" + ' ' + layoutStyles.guide05}>{result}</dd></div>
      </dl>
      <p  className={"mt-6 leading-relaxed text-charcoal" + ' ' + layoutStyles.guide06}>This is an initial planning aid. Results depend on the inputs and assumptions shown and are not a final quote, lease assessment or professional recommendation. Some tools request contact details to unlock results or a report.</p>
      <Link  className={"mt-5 inline-block font-semibold text-action-teal underline underline-offset-4" + ' ' + layoutStyles.guide07} href={href}>{next}</Link>
      <p className={layoutStyles.guide06}><Link href="/resources/health-check" className="font-semibold text-action-teal underline underline-offset-4">Review your wider workplace priorities</Link></p>
      <p className={layoutStyles.guide03}><Link href="/tools/space-planner" className="font-semibold text-action-teal underline underline-offset-4">Explore a measured furniture layout</Link></p>
      <p className="mt-6"><Link href="/blog/free-commercial-property-tools-newcastle" className="font-semibold text-action-teal underline underline-offset-4">How to use our free tools</Link></p>
    </div>
  </section>
}
