import Link from 'next/link'
import { getBlogCluster } from '@/lib/blog-clusters'
import styles from './ArticleProjectRoutes.module.css'

export default function ArticleProjectRoutes({ slug }: { slug: string }) {
  const cluster = getBlogCluster(slug)
  const fitout = cluster?.id === 'office-fitout-newcastle'
  if (!fitout && cluster?.id !== 'office-furniture-newcastle') return null
  const links = fitout
    ? [{ href: '/office-fitout', label: 'Office Fitout Newcastle: client-side support' }, { href: '/free-space-plan', label: 'Free space plan, before engaging a builder' }, { href: '/resources/fitout-estimator', label: 'Explore an indicative fitout budget' }]
    : [{ href: '/furniture', label: 'Office Furniture Newcastle: planning and supply' }, { href: '/resources/furniture-quote#furniture-quote-form', label: 'Request a furniture project quote' }, { href: 'https://www.yourofficefurniture.com.au/', label: 'Shop Your Office Furniture online' }]
  return <nav className={styles.routes} aria-label={fitout ? 'Fitout project options' : 'Furniture project options'}><p>{fitout ? 'Planning your own Newcastle fitout?' : 'Buying furniture for your own workplace?'}</p><ul role="list">{links.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></nav>
}
