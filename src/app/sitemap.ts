import contentDates from '@/lib/content-dates.generated.json'
import { getVideoResources } from '@/lib/video-resources'
import { CATALOGUES } from '@/lib/catalogues'
import { TENANT_OFFER } from '@/lib/tenant-offer'
import { blogSitemapEntries, safeContentDate } from '@/lib/sitemap-content'
import { MetadataRoute } from 'next'
import { SEARCH_EXCLUDED_BLOG_SLUGS } from '@/lib/search-policy'
import { getAllPublicPostsAsync } from '@/lib/blog'
import { getAllCaseStudies } from '@/lib/case-studies'

const BASE = 'https://www.yourofficespace.au'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPublicPostsAsync()
  const caseStudies = getAllCaseStudies()

  const tenantRoutes = TENANT_OFFER.approvedForPublication ? ['/tenant-rep/packages', '/tenant-rep/guarantee', '/lease-health-check', '/tools/lease-cost-calculator', '/tools/time-cost-calculator', '/tools/critical-dates', '/lease-checklist', '/refer', '/insights/lease-costs'].map(route => ({url: `${BASE}${route}`,changeFrequency:'monthly' as const,priority:0.7})) : []
  // Static lastModified dates reflect documented meaningful page releases; never the build date.
  const entries: MetadataRoute.Sitemap = [
    { url: `${BASE}/free-space-plan`, lastModified: '2026-11-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/designer-furniture`, lastModified: '2026-12-01', changeFrequency: 'monthly', priority: 0.75 },
    ...tenantRoutes,
    { url: `${BASE}/office-fitout-central-coast`, lastModified: '2026-11-17', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/office-furniture-central-coast`, lastModified: '2026-11-30', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/videos`, lastModified: '2026-11-21', changeFrequency: 'monthly', priority: 0.7 },
    ...getVideoResources().map(video => ({ url: `${BASE}${video.href}`, lastModified: video.video.uploadDate, changeFrequency: 'monthly' as const, priority: 0.65 })),
    ...CATALOGUES.map(item => ({ url: `${BASE}/catalogues/${item.id}`, changeFrequency: 'yearly' as const, priority: 0.6, lastModified: item.id === 'acoustics' ? '2026-12-09' : '2026-11-25' })),
    { url: `${BASE}/`, lastModified: '2026-12-09',              changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/business-communications-newcastle`, lastModified: '2026-11-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/buyers-agency`, lastModified: '2026-11-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/cleaning/work-with-us`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/cleaning/work-with-us/cleaning`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/tenant-rep`, lastModified: '2026-12-11',                          changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/tenant-rep/newcastle`, lastModified: '2026-10-20',                changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/office-fitout`, lastModified: '2026-12-11',                       changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/commercial-construction`, lastModified: '2026-11-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/furniture`, lastModified: '2026-12-11',                           changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/cleaning`, lastModified: '2026-12-07', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/about/work-with-yos`, lastModified: '2026-10-23', changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/about/how-we-work`, lastModified: '2026-12-18', changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/about`, lastModified: '2026-12-18',                               changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact`,                             changeFrequency: 'yearly',  priority: 0.7 },
    { url: `${BASE}/privacy`,                             changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${BASE}/terms`,                               changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${BASE}/market-snapshot`, lastModified: '2026-10-19',                     changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/newcastle-commercial-property`,       changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE}/not-for-profit-lease-support`, lastModified: '2026-12-16', changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/resources`, lastModified: '2026-11-25',                           changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/resources/rental-yield-calculator`, lastModified: '2026-12-11', changeFrequency: 'yearly', priority: 0.65 },
    { url: `${BASE}/resources/stamp-duty-calculator`, lastModified: '2026-12-26', changeFrequency: 'yearly', priority: 0.65 },
    { url: `${BASE}/resources/cap-rate-calculator`, lastModified: '2026-10-22', changeFrequency: 'yearly', priority: 0.65 },
    { url: `${BASE}/resources/commercial-rent-calculator`, lastModified: '2026-11-01', changeFrequency: 'yearly', priority: 0.75 },
    { url: `${BASE}/resources/lease-review`,              changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/resources/fitout-estimator`, lastModified: '2026-10-27', changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/resources/lease-comparison`,          changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/resources/office-size-calculator`,    changeFrequency: 'yearly',  priority: 0.7 },
    { url: `${BASE}/resources/workspace-builder`,         changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/resources/furniture-quote`,           changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/resources/relocate-quiz`,             changeFrequency: 'yearly',  priority: 0.5 },
    { url: `${BASE}/resources/health-check`,              changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/blog`, lastModified: '2026-12-11',      changeFrequency: 'weekly',  priority: 0.8 },
    ...(caseStudies.length > 0 ? [{ url: `${BASE}/case-studies`, lastModified: '2026-12-18', changeFrequency: 'monthly' as const, priority: 0.75 }] : []),
    { url: `${BASE}/tools/space-planner`,                 changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/flourish`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/flourish/office-plant-hire-newcastle`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/flourish/office-electrical-test-and-tag`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/flourish/office-fire-compliance`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/flourish/office-first-aid-compliance`, changeFrequency: 'monthly', priority: 0.8 },
    // Dynamic blog posts
    ...blogSitemapEntries(posts, BASE, SEARCH_EXCLUDED_BLOG_SLUGS),
    ...caseStudies.map(caseStudy => ({
      url: `${BASE}/case-studies/${caseStudy.slug}`,
      ...(safeContentDate(caseStudy.date) ? { lastModified: safeContentDate(caseStudy.date) } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
  ]
  return entries.map(entry => {
    const route = new URL(entry.url).pathname
    const sourceDate = (contentDates as Record<string, string>)[route]
    // Published article/video dates remain their editorial source of truth.
    if (route.startsWith('/blog/') || route.startsWith('/case-studies/') || route.startsWith('/videos/')) return entry
    const existing = entry.lastModified ? String(entry.lastModified).slice(0, 10) : ''
    return sourceDate && sourceDate > existing ? { ...entry, lastModified: sourceDate } : entry
  })
}
