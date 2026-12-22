import { markdownAddress } from '@/lib/markdown-address'
import BlogTopicGuides from '@/components/BlogTopicGuides'
import { getBlogCluster } from '@/lib/blog-clusters'
import { withPageSeo } from '@/lib/page-seo'
import Link from 'next/link'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import BlogEmailCapture from '@/components/BlogEmailCapture'
import { getAllPublicPostsAsync, DIVISION_LABELS, DIVISION_COLORS, DIVISION_HERO_IMAGES, SAFE_DIVISION } from '@/lib/blog'

export const metadata = withPageSeo({
  title: 'Blog | Your Office Space',
  description: 'Newcastle commercial and office FitOut, office furniture, commercial cleaning and office construction guides, plus practical leasing and buying insights.',
  alternates: { canonical: 'https://www.yourofficespace.au/blog' , types: { 'text/markdown': markdownAddress('https://www.yourofficespace.au/blog') } },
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

export default async function BlogPage() {
  const raw = await getAllPublicPostsAsync()
  const posts = (raw || []).filter(Boolean).map((x) => {
    const o = x as unknown as Record<string, unknown>
    return { ...o,
      slug: String(o.slug || ''),
      title: String(o.title || 'Untitled'),
      excerpt: String(o.excerpt || String(o.body || '').slice(0, 160)),
      body: String(o.body || o.excerpt || ''),
      date: String(o.date || new Date().toISOString().slice(0, 10)),
      division: String(o.division || 'general'),
      tags: Array.isArray(o.tags) ? o.tags : [],
    }
  }).filter((x) => x.slug) as typeof raw
  const featured = posts[0]
  const rest = posts.slice(1)

  return (
    <>
      <Nav />

      <main id="main-content" tabIndex={-1}>

      {/* ─── HERO ─────────────────────────────────── */}
      <section style={{ background: '#0A0A0A', paddingTop: 'clamp(7rem,14vw,11rem)', paddingBottom: 'clamp(3rem,6vw,5rem)' }}>
        <div className="max-w-screen-xl mx-auto" style={{ paddingLeft: 'clamp(1.5rem,8vw,6rem)', paddingRight: 'clamp(1.5rem,8vw,6rem)' }}>
          <p style={{ color: '#00B5A5', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>Insights</p>
          <h1 style={{ color: 'white', fontWeight: 900, fontSize: 'clamp(2.5rem,6vw,5rem)', lineHeight: 1.0, letterSpacing: '-0.02em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
            The YOS Blog
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 300, fontSize: '1rem', lineHeight: 1.8, maxWidth: '36rem' }}>
            Practical insights on commercial leasing, fitout, furniture, cleaning, and the property market. No fluff.
          </p>
        </div>
      </section>

      <BlogTopicGuides />

      {/* ─── FEATURED POST ────────────────────────── */}
      {featured && (
        <section style={{ background: '#0A0A0A', paddingBottom: 'clamp(4rem,8vw,6rem)' }}>
          <div className="max-w-screen-xl mx-auto" style={{ paddingLeft: 'clamp(1.5rem,8vw,6rem)', paddingRight: 'clamp(1.5rem,8vw,6rem)' }}>
            <Link href={`/blog/${featured.slug}`} style={{ textDecoration: 'none', display: 'block' }} className="group">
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
            <p style={{ color: '#00796D', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '2.5rem' }}>All articles</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: '2rem' }}>
              {rest.map(post => {
                const readTime = Math.max(2, Math.round(String(post.body || post.excerpt || '').split(' ').length / 200))
                const imgSrc = post.heroImage || DIVISION_HERO_IMAGES[SAFE_DIVISION(post.division)]
                return (
                  <Link key={post.slug} href={`/blog/${post.slug}`}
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
