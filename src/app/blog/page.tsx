import type { Metadata } from 'next'
import { cache } from 'react'
import { notFound } from 'next/navigation'
import { BLOG_CLUSTERS } from '@/lib/blog-clusters'
import { BLOG_DIVISIONS, blogListingFilter, blogListingHref, paginateBlog, type BlogQuery } from '@/lib/blog-listing'
import styles from './BlogListing.module.css'
import BlogTopicGuides from '@/components/BlogTopicGuides'
import { getBlogCluster } from '@/lib/blog-clusters'
import { withPageSeo } from '@/lib/page-seo'
import Link from 'next/link'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import BlogEmailCapture from '@/components/BlogEmailCapture'
import { getAllPublicPostsAsync, DIVISION_LABELS, DIVISION_COLORS, DIVISION_HERO_IMAGES, SAFE_DIVISION } from '@/lib/blog'

const baseMetadata = withPageSeo({
  title: 'Blog | Your Office Space',
  description: 'Newcastle commercial and office FitOut, office furniture, commercial cleaning and office construction guides, plus practical leasing and buying insights.',
  alternates: { canonical: 'https://www.yourofficespace.au/blog' , types: { 'text/markdown': 'https://www.yourofficespace.au/blog.md' } },
  twitter: { card: 'summary_large_image', title: 'Blog | Your Office Space', description: 'Commercial property insights for Australian business owners. Lease guides, fitout costs, cleaning standards and more.' },
  openGraph: {
    title: 'Blog | Your Office Space',
    description: 'Commercial property insights for Australian businesses. Leasing, fitout, furniture, cleaning and market updates.',
    url: 'https://www.yourofficespace.au/blog',
    siteName: 'Your Office Space',
    locale: 'en_AU',
    type: 'website',
    images: [{ url: '/og/og-blog.png', width: 1200, height: 630, alt: 'Blog, Your Office Space' }],
  },
})

export const revalidate = 3600 // re-check Redis every hour

const loadPosts = cache(getAllPublicPostsAsync)
type Props = { searchParams: Promise<BlogQuery> }

async function listing(query: BlogQuery) {
  const filter = blogListingFilter(query, BLOG_CLUSTERS)
  const posts = (await loadPosts()).filter(post => post?.slug)
  const result = paginateBlog(posts, filter)
  const label = filter.topic?.shortLabel || (filter.division ? DIVISION_LABELS[SAFE_DIVISION(filter.division)] : undefined)
  return { filter, label, ...result }
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const state = await listing(await searchParams)
  const title = `${state.label ? `${state.label} Articles` : 'Blog'}${state.filter.page > 1 ? `, Page ${state.filter.page} | YOS` : ' | Your Office Space'}`
  const summary = state.label ? `Browse ${state.label.toLowerCase()} articles and practical workplace planning guides from Your Office Space.` : 'Newcastle workplace guides on leasing, fitout, furniture, cleaning and commercial property from Your Office Space.'
  const description = state.filter.page > 1 ? `${summary} Page ${state.filter.page} of ${state.totalPages}.` : summary
  const canonical = `https://www.yourofficespace.au${blogListingHref(state.filter)}`
  return { ...baseMetadata, title, description,
    alternates: { canonical, ...(!state.label && state.filter.page === 1 ? { types: { 'text/markdown': 'https://www.yourofficespace.au/blog.md' } } : {}) },
    openGraph: { ...baseMetadata.openGraph, title, description, url: canonical },
    twitter: { ...baseMetadata.twitter, title, description },
    robots: state.outOfRange ? { index: false, follow: true } : { index: true, follow: true },
  }
}

export default async function BlogPage({ searchParams }: Props) {
  const state = await listing(await searchParams)
  if (state.outOfRange) notFound()
  const { filter, label, items, total, totalPages, start } = state
  const featured = filter.page === 1 ? items[0] : undefined
  const rest = featured ? items.slice(1) : items

  return (
    <>
      <Nav />

      <main id="main-content" tabIndex={-1}>

      {/* ─── HERO ─────────────────────────────────── */}
      <section style={{ background: '#0A0A0A', paddingTop: 'clamp(7rem,14vw,11rem)', paddingBottom: 'clamp(3rem,6vw,5rem)' }}>
        <div className="max-w-screen-xl mx-auto" style={{ paddingLeft: 'clamp(1.5rem,8vw,6rem)', paddingRight: 'clamp(1.5rem,8vw,6rem)' }}>
          <p style={{ color: '#00B5A5', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>Insights</p>
          <h1 style={{ color: 'white', fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,5rem)', lineHeight: 1.0, letterSpacing: '-0.02em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
            {label ? `${label} articles` : 'The YOS Blog'}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 300, fontSize: '1rem', lineHeight: 1.8, maxWidth: '36rem' }}>
            {label ? `Browse practical ${label.toLowerCase()} guides. Choose an article below, or change categories to explore another workplace question.` : 'Practical insights on commercial leasing, fitout, furniture, cleaning, and the property market. No fluff.'}
          </p>
        </div>
      </section>

      <section className={styles.controls} aria-labelledby="blog-filter-heading">
        <div className={styles.inner}>
          <h2 id="blog-filter-heading">Browse articles by category</h2>
          <nav aria-label="Article categories"><ul className={styles.filters}>
            <li><Link prefetch={false} className={`${styles.filter} ${!filter.division && !filter.topic ? styles.selected : ''}`} href="/blog#articles" aria-current={!filter.division && !filter.topic ? 'page' : undefined}>All articles</Link></li>
            {BLOG_DIVISIONS.map(division => <li key={division}><Link prefetch={false} className={`${styles.filter} ${filter.division === division ? styles.selected : ''}`} href={`${blogListingHref({ division })}#articles`} aria-current={filter.division === division ? 'page' : undefined}>{DIVISION_LABELS[division]}</Link></li>)}
          </ul></nav>
          <p className={styles.summary}>{total ? `Showing ${start + 1}-${start + items.length} of ${total} articles${label ? ` in ${label}` : ''}.` : 'No articles in this category yet. Choose another category above.'}</p>
        </div>
      </section>
      {!label && filter.page === 1 && <BlogTopicGuides compact />}
      <div id="articles" className={styles.articles} />

      {/* ─── FEATURED POST ────────────────────────── */}
      {featured && (
        <section style={{ background: '#0A0A0A', paddingBottom: 'clamp(4rem,8vw,6rem)' }}>
          <div className="max-w-screen-xl mx-auto" style={{ paddingLeft: 'clamp(1.5rem,8vw,6rem)', paddingRight: 'clamp(1.5rem,8vw,6rem)' }}>
            <Link prefetch={false} data-blog-article={featured.slug} href={`/blog/${featured.slug}`} style={{ textDecoration: 'none', display: 'block' }} className="group">
              {/* Two-col on lg+, stacked on mobile */}
              <div className="flex flex-col lg:flex-row" style={{ borderRadius: '1rem', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
                {/* Image, fixed height on mobile, auto on desktop */}
                <div className="relative w-full lg:w-1/2 flex-shrink-0" style={{ minHeight: '18rem' }}>
                  <Image
                    src={featured.heroImage || DIVISION_HERO_IMAGES[SAFE_DIVISION(featured.division)]}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, transparent 60%)' }} />
                  <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem' }}>
                    <span className={`text-xs font-bold px-3 py-1 rounded-sm tracking-widest uppercase ${DIVISION_COLORS[SAFE_DIVISION(featured.division)]}`}
                      style={{ fontSize: '0.58rem' }}>
                      {featured.categoryLabel || DIVISION_LABELS[SAFE_DIVISION(featured.division)]}
                    </span>
                  </div>
                </div>
                {/* Content */}
                <div className="lg:w-1/2" style={{ background: '#141414', padding: 'clamp(2rem,5vw,4rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.78rem', fontWeight: 300, marginBottom: '1.25rem' }}>
                    {new Date(featured.date).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' })} · Featured
                  </p>
                  <h2 style={{ color: 'white', fontWeight: 900, fontSize: 'clamp(1.35rem,2.5vw,2.1rem)', lineHeight: 1.2, letterSpacing: '-0.01em', marginBottom: '1.25rem' }}
                    className="group-hover:text-teal transition-colors">
                    {featured.title}
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.85, marginBottom: '2rem' }}>
                    {featured.excerpt}
                  </p>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: '#00B5A5', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase' }}>Read article</span>
                    <span style={{ color: '#00B5A5' }}>→</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ─── ARTICLE GRID ─────────────────────────── */}
      {rest.length > 0 && (
        <section style={{ background: 'white', paddingTop: 'clamp(4rem,8vw,6rem)', paddingBottom: 'clamp(5rem,10vw,9rem)' }}>
          <div className="max-w-screen-xl mx-auto" style={{ paddingLeft: 'clamp(1.5rem,8vw,6rem)', paddingRight: 'clamp(1.5rem,8vw,6rem)' }}>
            <h2 style={{ color: '#00796D', fontSize: '1.2rem', fontWeight: 700, marginBottom: '2.5rem' }}>{label ? `More ${label.toLowerCase()} articles` : 'Latest articles'}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: '2rem' }}>
              {rest.map(post => {
                const readTime = Math.max(2, Math.round(String(post.body || post.excerpt || '').split(' ').length / 200))
                const imgSrc = post.heroImage || DIVISION_HERO_IMAGES[SAFE_DIVISION(post.division)]
                return (
                  <Link prefetch={false} data-blog-article={post.slug} key={post.slug} href={`/blog/${post.slug}`}
                    style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', borderRadius: '0.875rem', overflow: 'hidden', border: '1px solid #E5E7EB', background: 'white' }}
                    className="group hover:border-teal transition-colors duration-200">

                    {/* Hero image */}
                    <div className="relative w-full overflow-hidden" style={{ height: '14rem', background: '#F3F4F6', flexShrink: 0 }}>
                      <Image
                        src={imgSrc}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                        <span className={`font-bold rounded-sm tracking-widest uppercase ${DIVISION_COLORS[SAFE_DIVISION(post.division)]}`}
                          style={{ fontSize: '0.58rem', padding: '0.25rem 0.625rem', display: 'inline-block' }}>
                        {getBlogCluster(post.slug)?.shortLabel || post.categoryLabel || DIVISION_LABELS[SAFE_DIVISION(post.division)]}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div style={{ padding: '1.75rem 1.75rem 1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <h3 style={{ color: '#0A0A0A', fontWeight: 800, fontSize: '1rem', lineHeight: 1.4, marginBottom: '0.75rem' }}
                        className="group-hover:text-teal transition-colors">
                        {post.title}
                      </h3>
                      <p style={{ color: '#6B7280', fontWeight: 300, fontSize: '0.875rem', lineHeight: 1.75, flex: 1, marginBottom: '1.5rem' }}>
                        {post.excerpt.length > 115 ? post.excerpt.slice(0, 115) + '…' : post.excerpt}
                      </p>
                      {/* Footer row */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.25rem', borderTop: '1px solid #F3F4F6' }}>
                        <div>
                          <p style={{ color: '#666666', fontSize: '0.72rem', lineHeight: 1.5 }}>
                            {new Date(post.date).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </p>
                          <p style={{ color: '#666666', fontSize: '0.72rem', fontWeight: 300, lineHeight: 1.5 }}>{readTime} min read</p>
                        </div>
                        <span style={{ color: '#00796D', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}
                          className="group-hover:text-dark-teal transition-colors">
                          Read →
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {totalPages > 1 && <nav className={styles.pager} aria-label="Article pages"><ol className={styles.pagination}>
        {filter.page > 1 && <li><Link prefetch={false} className={styles.page} href={`${blogListingHref({ ...filter, page: filter.page - 1 })}#articles`} rel="prev">Previous</Link></li>}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => <li key={page}>{page === filter.page ? <span className={styles.page} aria-current="page" aria-label={`Page ${page}, current page`}>{page}</span> : <Link prefetch={false} className={styles.page} href={`${blogListingHref({ ...filter, page })}#articles`} aria-label={`Page ${page}`}>{page}</Link>}</li>)}
        {filter.page < totalPages && <li><Link prefetch={false} className={styles.page} href={`${blogListingHref({ ...filter, page: filter.page + 1 })}#articles`} rel="next">Next</Link></li>}
      </ol></nav>}

      {/* ─── EMAIL CAPTURE ────────────────────────── */}
      <section style={{ background: '#F9FAFB', paddingTop: 'clamp(4rem,8vw,7rem)', paddingBottom: 'clamp(4rem,8vw,7rem)' }}>
        <div className="max-w-screen-xl mx-auto" style={{ paddingLeft: 'clamp(1.5rem,8vw,6rem)', paddingRight: 'clamp(1.5rem,8vw,6rem)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <p style={{ color: '#00796D', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>Stay sharp</p>
          <h2 style={{ color: '#0A0A0A', fontWeight: 900, fontSize: 'clamp(1.5rem,3vw,2.25rem)', textTransform: 'uppercase', letterSpacing: '-0.01em', marginBottom: '1rem', maxWidth: '28rem' }}>
            Get new articles when they land.
          </h2>
          <p style={{ color: '#6B7280', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '32rem' }}>
            Commercial property and workplace insights for Australian business owners.
          </p>
          <BlogEmailCapture />
        </div>
      </section>

      </main>

      <Footer />
    </>
  )
}
