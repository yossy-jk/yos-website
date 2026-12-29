import Image from 'next/image'
import Link from 'next/link'
import { FURNITURE_SELECTION } from '@/lib/furniture-selection'
import styles from './FurnitureBuyingChoices.module.css'

const CATEGORIES = [
  { title: 'Desks & workstations', detail: 'Individual desks and team layouts', image: FURNITURE_SELECTION[1].image, href: 'https://www.yourofficefurniture.com.au/collections/workstations' },
  { title: 'Office chairs', detail: 'Task, executive and visitor seating', image: FURNITURE_SELECTION[0].image, href: 'https://www.yourofficefurniture.com.au/collections/seating' },
  { title: 'Meeting & training', detail: 'Tables and seating for shared rooms', image: FURNITURE_SELECTION[2].image, href: 'https://www.yourofficefurniture.com.au/collections/meeting-rooms' },
  { title: 'Storage & lockers', detail: 'Desk-side and shared storage', image: FURNITURE_SELECTION[3].image, href: 'https://www.yourofficefurniture.com.au/collections/storage' },
  { title: 'Reception', detail: 'Counters and welcoming waiting areas', image: FURNITURE_SELECTION[4].image, href: 'https://www.yourofficefurniture.com.au/collections/reception' },
  { title: 'Breakout & visitor seating', detail: 'Places to meet, wait and reset', image: FURNITURE_SELECTION[5].image, href: 'https://www.yourofficefurniture.com.au/collections/breakout-collaborative' },
] as const

export function FurnitureCategories() {
  return <section className={`${styles.section} bg-white`} aria-labelledby="furniture-categories">
    <div className={styles.wrap}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
        <div><p className="text-dark-teal text-sm font-semibold mb-3">Choose your starting point</p><h2 id="furniture-categories" className="text-near-black text-3xl sm:text-4xl leading-tight scroll-mt-36">Find the furniture your workplace needs.</h2></div>
        <a href="#furniture-enquiry" className="text-dark-teal font-semibold underline underline-offset-4">Need help choosing? Talk to our team</a>
      </div>
      <ul role="list" className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 list-none p-0">
        {CATEGORIES.map(category => <li key={category.title} className="min-w-0">
          <a href={category.href} className="group block h-full border border-black/15 rounded-2xl overflow-hidden bg-white text-near-black no-underline hover:border-dark-teal focus-visible:outline-2 focus-visible:outline-dark-teal focus-visible:outline-offset-4">
            <div className="relative aspect-[4/3] bg-white"><Image src={category.image} alt="" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-contain p-3 sm:p-5" /></div>
            <div className="p-4 sm:p-6 border-t border-black/10"><h3 className="text-lg sm:text-xl font-bold leading-snug">{category.title}</h3><p className="text-charcoal text-sm leading-relaxed mt-2">{category.detail}</p><span className="inline-block text-dark-teal font-semibold text-sm underline underline-offset-4 mt-4">Browse at YOF <span aria-hidden="true">→</span></span></div>
          </a>
        </li>)}
      </ul>
      <div className="mt-6 grid sm:grid-cols-2 gap-5 bg-warm-grey rounded-2xl p-5 sm:p-7">
        <div><h3 className="text-near-black text-xl font-bold">Include workplace acoustics</h3><p className="text-charcoal leading-relaxed mt-2">Explore wall panels, desk screens and hanging panels alongside the furniture brief.</p><a href="#workplace-acoustics" className="inline-block mt-3 text-dark-teal font-semibold underline underline-offset-4">Explore acoustic options</a></div>
        <div><h3 className="text-near-black text-xl font-bold">Not sure what will fit?</h3><p className="text-charcoal leading-relaxed mt-2">A concept layout can help clarify the brief. Initial scope and suitability are confirmed first.</p><Link href="/free-space-plan" className="inline-block mt-3 text-dark-teal font-semibold underline underline-offset-4">Explore the free initial space plan</Link></div>
      </div>
    </div>
  </section>
}

export function FurnitureProductSelection() {
  return <section className={`${styles.section} bg-warm-grey`} aria-labelledby="furniture-product-selection">
    <div className={styles.wrap}>
      <h2 id="furniture-product-selection" className="text-near-black text-3xl sm:text-4xl leading-tight scroll-mt-36">A few products to start your shortlist.</h2>
      <p className="text-charcoal max-w-3xl leading-relaxed mt-5 mb-8">These are selected products from Your Office Furniture, our online store. Open the product page for current options and pricing. This is a starting selection, not a complete room package or a promise of stock or delivery timing.</p>
      <ul role="list" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0">
        {FURNITURE_SELECTION.map(product => <li key={product.href} className="min-w-0 bg-white rounded-2xl border border-black/10 overflow-hidden">
          <article className="h-full flex flex-col">
            <a href={product.href} className="block text-near-black no-underline focus-visible:outline-2 focus-visible:outline-dark-teal focus-visible:outline-offset-[-4px]">
              <div className="relative aspect-[4/3] bg-white"><Image src={product.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain p-6" /></div>
              <div className="px-6 pt-5"><p className="text-dark-teal text-sm font-semibold mb-2">{product.category}</p><h3 className="text-xl font-bold leading-snug">{product.name}</h3><span className="inline-block text-dark-teal font-semibold underline underline-offset-4 mt-4">View product options at YOF <span aria-hidden="true">→</span></span></div>
            </a>
            <p className="text-charcoal leading-relaxed px-6 pt-4 pb-6">{product.description}</p>
          </article>
        </li>)}
      </ul>
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <a href="#furniture-enquiry" className="inline-flex justify-center items-center bg-action-teal text-white rounded-lg px-6 py-4 font-semibold text-center min-h-14 focus-visible:outline-2 focus-visible:outline-dark-teal focus-visible:outline-offset-4">Help me build a furniture shortlist</a>
        <a href="https://www.yourofficefurniture.com.au/collections/all" className="inline-flex justify-center items-center text-dark-teal rounded-lg border border-dark-teal px-6 py-4 font-semibold text-center min-h-14 focus-visible:outline-2 focus-visible:outline-dark-teal focus-visible:outline-offset-4">Browse the full YOF range</a>
      </div>
      <p className="text-charcoal text-sm leading-relaxed mt-5">Photos show representative configurations. Check the selected size, finish, inclusions, freight and installation requirements before ordering. The case studies below show completed client work, not these products installed as a package.</p>
    </div>
  </section>
}
