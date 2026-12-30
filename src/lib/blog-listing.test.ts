import test from 'node:test'
import assert from 'node:assert/strict'
import { blogListingFilter, blogListingHref, blogQueryFromUrl, paginateBlog } from './blog-listing.ts'
const topics = [{ id: 'office-fitout-newcastle', shortLabel: 'Office FitOut', slugs: ['post-0', 'post-2'] }]
const posts = Array.from({ length: 37 }, (_, i) => ({ slug: `post-${i}`, division: i % 2 ? 'cleaning' : 'furniture' }))
test('pagination exposes every post exactly once, with no more than 12 cards per page', () => {
  const found: string[] = []
  for (let page = 1; page <= 4; page++) {
    const result = paginateBlog(posts, blogListingFilter({ page: String(page) }, topics))
    assert.ok(result.items.length <= 12)
    found.push(...result.items.map(p => p.slug))
  }
  assert.deepEqual(found, posts.map(p => p.slug))
  assert.equal(new Set(found).size, posts.length)
})
test('division and topic links preserve the selected collection across pagination', () => {
  const filter = blogListingFilter({ division: 'furniture', page: '2' }, topics)
  assert.ok(paginateBlog(posts, filter).items.every(p => p.division === 'furniture'))
  assert.equal(blogListingHref(filter), '/blog?division=furniture&page=2')
  const topic = blogListingFilter({ topic: topics[0].id, division: 'cleaning' }, topics)
  assert.deepEqual(paginateBlog(posts, topic).items.map(p => p.slug), ['post-0', 'post-2'])
  assert.equal(blogListingHref(topic), '/blog?topic=office-fitout-newcastle')
})
test('unknown filters and malformed page numbers fall back safely; valid overflow is explicit', () => {
  for (const page of ['-1', '0', '2x', '1.2', '9007199254740993']) assert.equal(blogListingFilter({ page }, topics).page, 1)
  assert.equal(blogListingHref(blogListingFilter({ division: 'unknown', topic: '<script>', page: ['2', '3'] }, topics)), '/blog')
  assert.equal(paginateBlog(posts, blogListingFilter({ page: '5' }, topics)).outOfRange, true)
  assert.equal(blogListingHref({ division: 'furniture', page: 1 }), '/blog?division=furniture')
})

test('middleware and page agree on repeated and unrecognised query parameters', () => {
  const query = blogQueryFromUrl(new URLSearchParams('division=furniture&division=cleaning&page=2&utm_source=test'))
  assert.deepEqual(query, { division: ['furniture', 'cleaning'], page: '2' })
  assert.equal(blogListingHref(blogListingFilter(query, topics)), '/blog?page=2')
})


test('cleaning topic alias uses the division archive and preserves valid pagination', () => {
  const query = { topic: 'commercial-cleaning-newcastle', page: '2' }
  const filter = blogListingFilter(query, topics)
  assert.equal(blogListingHref(filter), '/blog?division=cleaning&page=2')
  assert.equal(filter.topic, undefined)
  assert.equal(query.topic, 'commercial-cleaning-newcastle')
  assert.ok(paginateBlog(posts, filter).items.every(post => post.division === 'cleaning'))
})
