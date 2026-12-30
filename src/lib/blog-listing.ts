export const BLOG_DIVISIONS = ['tenant-rep', 'buyers-agency', 'furniture', 'cleaning', 'general'] as const
export const BLOG_PAGE_SIZE = 12
export type BlogQuery = Record<string, string | string[] | undefined>
interface ListingPost { slug: string; division: string }
interface Topic { id: string; shortLabel: string; slugs: readonly string[] }

export function blogQueryFromUrl(params: URLSearchParams): BlogQuery {
  const query: BlogQuery = {}
  for (const key of ['division', 'topic', 'page']) {
    const values = params.getAll(key)
    if (values.length) query[key] = values.length === 1 ? values[0] : values
  }
  return query
}

export function blogListingFilter(query: BlogQuery, topics: readonly Topic[]) {
  // Cleaning's topic archive duplicates its complete service division.
  // Keep one collection URL as new cleaning articles are published.
  if (query.topic === 'commercial-cleaning-newcastle') {
    query = { ...query, topic: undefined, division: 'cleaning' }
  }
  const division = typeof query.division === 'string' && (BLOG_DIVISIONS as readonly string[]).includes(query.division) ? query.division : undefined
  const topic = typeof query.topic === 'string' ? topics.find(item => item.id === query.topic) : undefined
  const requestedPage = typeof query.page === 'string' && /^[1-9]\d*$/.test(query.page) && Number.isSafeInteger(Number(query.page)) ? Number(query.page) : 1
  return { division: topic ? undefined : division, topic, page: requestedPage }
}

export function blogListingHref(filter: { division?: string; topic?: { id: string }; page?: number }) {
  const query = new URLSearchParams()
  if (filter.topic) query.set('topic', filter.topic.id)
  else if (filter.division) query.set('division', filter.division)
  if (filter.page && filter.page > 1) query.set('page', String(filter.page))
  return `/blog${query.size ? `?${query}` : ''}`
}

export function paginateBlog<T extends ListingPost>(posts: T[], filter: ReturnType<typeof blogListingFilter>) {
  const slugs = filter.topic ? new Set(filter.topic.slugs) : undefined
  const filtered = posts.filter(post => slugs ? slugs.has(post.slug) : !filter.division || post.division === filter.division)
  const totalPages = Math.max(1, Math.ceil(filtered.length / BLOG_PAGE_SIZE))
  const start = (filter.page - 1) * BLOG_PAGE_SIZE
  return { items: filtered.slice(start, start + BLOG_PAGE_SIZE), total: filtered.length, totalPages, start, outOfRange: filter.page > totalPages }
}
