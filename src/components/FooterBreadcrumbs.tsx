'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { footerBreadcrumbs } from '@/lib/footer-breadcrumbs'

export default function FooterBreadcrumbs() {
  const items = footerBreadcrumbs(usePathname())
  if (!items.length) return null
  return <div style={{ marginBottom: 32 }}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((item,index)=>({ '@type': 'ListItem', position:index+1, name:item.name, item:new URL(item.path,'https://www.yourofficespace.au').href })) }).replace(/</g,'\\u003c') }} />
    <nav aria-label="Breadcrumb" className="text-white text-sm"><ol className="flex flex-wrap gap-2">{items.map((item,index)=><li key={item.path}>{index>0&&<span aria-hidden="true"> / </span>}{index<items.length-1?<Link className="underline underline-offset-4" href={item.path}>{item.name}</Link>:<span aria-current="page">{item.name}</span>}</li>)}</ol></nav>
  </div>
}
