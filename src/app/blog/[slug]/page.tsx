import layoutStyles from './article-layout.module.css'
import { relatedPosts as selectRelatedPosts } from '@/lib/related-posts'
import { getBlogCluster } from '@/lib/blog-clusters'
import { ArticleTopicLink } from '@/components/BlogTopicGuides'
import { articleInlineTokens } from '@/lib/article-inline'
import { articleEnquiry } from '@/lib/article-enquiry'
import { EDITORIAL_AUTHORS } from '@/lib/editorial-authors'
import PreferredSource from '@/components/PreferredSource'
import ArticleProjectRoutes from '@/components/ArticleProjectRoutes'
import ArticleNextSteps from '@/components/ArticleNextSteps'
import BlogVideo from '@/components/BlogVideo'
import { safeContentDate } from '@/lib/sitemap-content'
import ContentBreadcrumbs from '@/components/ContentBreadcrumbs'
import { ORGANIZATION_SCHEMA } from '@/lib/site-schema'
import { SEARCH_EXCLUDED_BLOG_SLUGS } from '@/lib/search-policy'
import { markdownAddress } from '@/lib/markdown-address'
import { absoluteAssetUrl } from '@/lib/page-seo'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import BookingCTA from '@/components/BookingCTA'
import ContactForm from '@/components/ContactForm'
import { getPublicPosts, getAllPublicPostsAsync, getPostBySlugAsync, DIVISION_LABELS, DIVISION_COLORS, DIVISION_HERO_IMAGES } from '@/lib/blog'
import type { Division, BlogPost } from '@/lib/blog'

export async function generateStaticParams() {
  return getPublicPosts().map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlugAsync(slug)
  if (!post) return {}
  return {
    title: post.metaTitle || `${post.title} | Your Office Space`,
    description: post.metaDescription || post.excerpt,
    alternates: { canonical: `https://www.yourofficespace.au/blog/${post.slug}`, ...(!SEARCH_EXCLUDED_BLOG_SLUGS.some(excluded => excluded === post.slug) ? { types: { 'text/markdown': markdownAddress(`https://www.yourofficespace.au/blog/${post.slug}`) } } : {}) },
    robots: SEARCH_EXCLUDED_BLOG_SLUGS.some(slug => slug === post.slug) ? { index: false, follow: true } : undefined,
    openGraph: {

  images: [{ url: absoluteAssetUrl(post.heroImage || DIVISION_HERO_IMAGES[post.division]), alt: post.heroImageAlt || post.title }],
title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      url: `https://www.yourofficespace.au/blog/${post.slug}`,
      siteName: 'Your Office Space',
      locale: 'en_AU',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      images: [absoluteAssetUrl(post.heroImage || DIVISION_HERO_IMAGES[post.division])],
    },
  }
}

// Internal link map. keyword → href
const INTERNAL_LINKS: Record<string, string> = {
  'tenant representation': '/tenant-rep',
  'tenant rep': '/tenant-rep',
  'tenant representative': '/tenant-rep',
  'commercial cleaning': '/cleaning',
  'office cleaning': '/cleaning',
  'furniture and fitout': '/furniture',
  'furniture & fitout': '/furniture',
  'office fitout': '/office-fitout',
  'fitout': '/office-fitout',
  'leaseintel': '/lease-health-check',
  'lease review': '/lease-health-check',
  'lease risk': '/resources/lease-review',
  'lease comparison': '/resources/lease-comparison',
  'fitout estimator': '/resources/fitout-estimator',
  'fitout cost estimator': '/resources/fitout-estimator',
  'make-good': '/blog/make-good-obligations-commercial-lease-cost',
  'make good': '/blog/make-good-obligations-commercial-lease-cost',
}

function applyInternalLinks(text: string, currentSlug: string): React.ReactNode[] {
  // Sort by length descending so longer phrases match first
  const keywords = Object.keys(INTERNAL_LINKS).sort((a, b) => b.length - a.length)
  const parts: React.ReactNode[] = []
  let remaining = text
  let key = 0

  while (remaining.length > 0) {
    let matched = false
    const lowerRemaining = remaining.toLowerCase()

    for (const keyword of keywords) {
      const idx = lowerRemaining.indexOf(keyword.toLowerCase())
      if (idx === 0) {
        const href = INTERNAL_LINKS[keyword]
        // Skip if this would link to the current post
        if (!href.includes(currentSlug)) {
          parts.push(
            <Link key={key++} href={href} className="text-action-teal font-medium no-underline hover:text-dark-teal transition-colors border-b border-teal/30 hover:border-teal">
              {remaining.slice(0, keyword.length)}
            </Link>
          )
          remaining = remaining.slice(keyword.length)
          matched = true
          break
        }
      }
    }

    if (!matched) {
      // Check if any keyword starts within next few chars
      let nextMatch = remaining.length
      const lowerR = remaining.toLowerCase()
      for (const keyword of keywords) {
        const idx = lowerR.indexOf(keyword.toLowerCase(), 1)
        if (idx > 0 && idx < nextMatch) nextMatch = idx
      }
      const text = remaining.slice(0, nextMatch)
      if (parts.length > 0 && typeof parts[parts.length - 1] === 'string') {
        parts[parts.length - 1] = (parts[parts.length - 1] as string) + text
      } else {
        parts.push(text)
      }
      remaining = remaining.slice(nextMatch)
    }
  }

  return parts
}

function inlineRender(text: string, slug: string, exactCopy = false): React.ReactNode[] {
  return articleInlineTokens(text).map((token, i) => {
    if (token.kind === 'bold') return <strong key={i} className={layoutStyles.article01}>{token.text}</strong>
    if (token.kind === 'link') {
      const download = /^\/(?!\/).*\.(?:pdf|csv|txt)(?:[?#]|$)/i.test(token.href) && /\bdownload\b/i.test(token.text)
      if (download) return <a key={i} href={token.href} download className="text-action-teal font-semibold underline underline-offset-4">{token.text}</a>
      return <Link key={i} href={token.href} className="text-action-teal font-semibold underline underline-offset-4">{token.text}</Link>
    }
    return <span key={i}>{exactCopy ? token.text : applyInternalLinks(token.text, slug)}</span>
  })
}

function renderBody(body: string, slug: string, exactCopy = false, bodyButton?: { label: string; href: string }, bodyImages: BlogPost['bodyImages'] = [], bodyButtons: BlogPost['bodyButtons'] = [], toolButtons: BlogPost['toolButtons'] = []) {
  const lines = body.split('\n')
  const elements: React.ReactNode[] = []
  let key = 0
  let listBuffer: string[] = []
  let numberedBuffer: string[] = []
  let tableBuffer: string[] = []
  let tableNumber = 0

  const flushList = () => {
    if (listBuffer.length === 0) return
    elements.push(
      <ul key={key++} className={layoutStyles.article02}>
        {listBuffer.map((item, i) => (
          <li key={i} className={layoutStyles.article03}>
            <span className={layoutStyles.article04} />
            <span className={layoutStyles.article05}>
              {inlineRender(item, slug, exactCopy)}
            </span>
          </li>
        ))}
      </ul>
    )
    listBuffer = []
  }

  const flushNumbered = () => {
    if (numberedBuffer.length === 0) return
    elements.push(
      <ol key={key++} className={layoutStyles.article06}>
        {numberedBuffer.map((item, i) => (
          <li key={i} className={layoutStyles.article07}>
            <span className={layoutStyles.article08}>
              {i + 1}
            </span>
            <span className={layoutStyles.article09}>
              {inlineRender(item, slug, exactCopy)}
            </span>
          </li>
        ))}
      </ol>
    )
    numberedBuffer = []
  }

  const flushTable = () => {
    if (tableBuffer.length === 0) return
    // Parse markdown table. first row = headers, second row = separator, rest = data
    const rows = tableBuffer.map(r =>
      r.split('|').map(c => c.trim()).filter((_, i, a) => i > 0 && i < a.length - 1)
    )
    const headers = rows[0] || []
    const dataRows = rows.slice(2) // skip separator row
    const tableLabel = `Article table ${++tableNumber}: ${headers.filter(Boolean).join(", ")}`
    elements.push(
      <div key={key++} tabIndex={0} role="region" aria-label={tableLabel} className={layoutStyles.article10}>
        <table className={layoutStyles.article11}>
          {headers.some(Boolean) && <thead>
            <tr className={layoutStyles.article12}>
              {headers.map((h, i) => {
                const HeaderCell = h ? 'th' : 'td'
                return <HeaderCell scope={h ? 'col' : undefined} key={i} className={layoutStyles.article13}>
                  {h}
                </HeaderCell>
              })}
            </tr>
          </thead>}
          <tbody>
            {dataRows.map((row, ri) => (
              <tr key={ri} style={{ background: ri % 2 === 0 ? 'white' : '#F9FAFB', borderBottom: '1px solid #F3F4F6' }}>
                {row.map((cell, ci) => {
                  const Cell = !headers.some(Boolean) && ci === 0 ? 'th' : 'td'
                  return <Cell scope={Cell === 'th' ? 'row' : undefined} key={ci} style={{ padding: '0.875rem 1.1rem', color: ci === 0 ? '#111827' : '#4B5563', fontWeight: ci === 0 ? 600 : 300, lineHeight: 1.6, verticalAlign: 'top' }}>
                    {inlineRender(cell, slug, exactCopy)}
                  </Cell>
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
    tableBuffer = []
  }

  const flushAll = () => { flushList(); flushNumbered(); flushTable() }

  for (const line of lines) {
    const image = bodyImages?.find(image => line === `![${image.alt}](${image.src})` && image.src.startsWith('/images/blog/'))
    if (image) {
      flushAll()
      elements.push(<figure key={key++} className={layoutStyles.article14}><Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 1024px) 100vw, 780px" style={{ width: '100%', maxWidth: image.width, height: 'auto', borderRadius: '0.75rem', marginInline: 'auto' }} /><figcaption className={layoutStyles.article15}>{image.caption}</figcaption></figure>)
      continue
    }
    if ((bodyImages?.length || bodyButtons?.length) && line.startsWith('> ')) {
      flushAll()
      elements.push(<blockquote key={key++} className={layoutStyles.article16}>{inlineRender(line.slice(2), slug, exactCopy)}</blockquote>)
      continue
    }
    const primaryButton = bodyButtons?.find(button => line === `[BUTTON: ${button.label}]` && /^\/(?!\/)/.test(button.href))
    const toolButton = toolButtons?.find(button => line === `[${button.label}](${button.href})` && /^\/(?!\/)/.test(button.href))
    if (primaryButton || toolButton) {
      flushAll()
      const button = (primaryButton || toolButton)!
      elements.push(<Link key={key++} href={button.href} style={primaryButton ? { padding: '1rem 1.75rem', margin: '1rem 0', minHeight: 48, maxWidth: '100%', lineHeight: 1.5, textAlign: 'center', overflowWrap: 'anywhere' } : undefined} className={primaryButton ? "inline-flex items-center justify-center rounded-lg bg-action-teal text-white font-bold px-7 py-4 my-4 focus-visible:outline-2 focus-visible:outline-offset-4" : "inline-flex items-center justify-center rounded-lg border-2 border-action-teal text-action-teal font-bold px-6 py-3 my-4 focus-visible:outline-2 focus-visible:outline-offset-4"}>{button.label}</Link>)
      continue
    }
    if (bodyButtons?.length && line === '---') {
      flushAll()
      elements.push(<hr key={key++} className="my-8 border-gray-200" />)
      continue
    }
    if (bodyButton && line === `[BUTTON: ${bodyButton.label}]` && /^\/(?!\/)/.test(bodyButton.href)) {
      flushAll()
      elements.push(<Link key={key++} href={bodyButton.href} className="inline-flex items-center justify-center rounded-lg bg-action-teal text-white font-bold px-7 py-4 my-6 focus-visible:outline-2 focus-visible:outline-offset-4">{bodyButton.label}</Link>)
      continue
    }
    if (exactCopy && line.startsWith('*') && !line.startsWith('**') && line.endsWith('*')) {
      flushAll()
      elements.push(<p key={key++} className={layoutStyles.article17}><em>{inlineRender(line.slice(1, -1), slug, true)}</em></p>)
      continue
    }
    // Table row
    if (line.trim().startsWith('|')) {
      flushList(); flushNumbered()
      tableBuffer.push(line)
      continue
    }

    // Separator row for table (---|---). already buffered above
    // Headings
    if (line.startsWith('## ')) {
      flushAll()
      elements.push(
        <h2 key={key++} style={{ fontSize: 'clamp(1.35rem,2.5vw,1.75rem)', fontWeight: 900, color: '#0A0A0A', textTransform: exactCopy ? 'none' : 'uppercase', letterSpacing: '-0.01em', lineHeight: 1.15, marginTop: '3.5rem', marginBottom: '1.25rem', paddingTop: '0.5rem', borderTop: '2px solid #F3F4F6' }}>
          {line.replace('## ', '')}
        </h2>
      )
    } else if (line.startsWith('### ')) {
      flushAll()
      elements.push(
        <h3 key={key++} className={layoutStyles.article18}>
          {line.replace('### ', '')}
        </h3>
      )
    // Bullet list
    } else if (line.startsWith('- ')) {
      flushTable(); flushNumbered()
      listBuffer.push(line.slice(2))
    // Numbered list (1. or 1) format)
    } else if (/^\d+[.)\s]/.test(line)) {
      flushTable(); flushList()
      numberedBuffer.push(line.replace(/^\d+[.)\s]+/, ''))
    // Empty line
    } else if (line.trim() === '') {
      flushAll()
      elements.push(<div key={key++} className={layoutStyles.article19} />)
    // Paragraph
    } else {
      flushAll()
      elements.push(
        <p key={key++} className={layoutStyles.article20}>
          {inlineRender(line, slug, exactCopy)}
        </p>
      )
    }
  }
  flushAll()
  return elements
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlugAsync(slug)
  if (!post) notFound()

  const enquiry = articleEnquiry(post.slug, post.division)

  const allPosts = await getAllPublicPostsAsync()
  const relatedPosts = selectRelatedPosts(allPosts, post, 3, slug => getBlogCluster(slug)?.id)

  const authorProfile = EDITORIAL_AUTHORS[post.author]
  const publicationDate = safeContentDate(post.date)
  const readTime = Math.max(2, Math.round(post.body.split(' ').length / 200))

  const heroImage = post.heroImage || DIVISION_HERO_IMAGES[post.division as Division]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    datePublished: publicationDate,
    dateModified: safeContentDate(post.updatedDate) || publicationDate,
    author: post.author ? { '@type': post.author === 'Your Office Space' ? 'Organization' : 'Person', name: post.author, ...(authorProfile ? { '@id': `https://www.yourofficespace.au${authorProfile.path}` } : {}), url: `https://www.yourofficespace.au${authorProfile?.path || '/about'}` } : undefined,
    publisher: ORGANIZATION_SCHEMA,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://www.yourofficespace.au/blog/${post.slug}` },
    image: absoluteAssetUrl(heroImage),
    keywords: post.tags?.join(', '),
    articleSection: post.categoryLabel || DIVISION_LABELS[post.division as Division],
    ...(post.video ? { video: { '@id': `https://www.yourofficespace.au/blog/${post.slug}#article-video` } } : {}),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {post.video && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        '@id': `https://www.yourofficespace.au/blog/${post.slug}#article-video`,
        name: post.video.name,
        description: post.video.description,
        thumbnailUrl: absoluteAssetUrl(post.video.poster),
        contentUrl: absoluteAssetUrl(post.video.src),
        uploadDate: post.video.uploadDate,
        duration: post.video.duration,
        transcript: post.video.transcript.join(' '),
        inLanguage: 'en-AU',
        publisher: ORGANIZATION_SCHEMA,
      }).replace(/</g, '\\u003c') }} />}
      {post.faqs && post.faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: post.faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) }).replace(/</g, '\u003c') }} />}
      <Nav />

      <main id="main-content" tabIndex={-1}>

      {/* ── HERO ─────────────────────────────────── */}
      <section className={"relative bg-near-black overflow-hidden" + ' ' + layoutStyles.article21} >
        {!post.exactCopy && <Image
          src={post.heroImage || DIVISION_HERO_IMAGES[post.division as Division]}
          alt={post.heroImageAlt || post.title}
          fill
          className={post.heroImagePosition === 'top' ? 'object-cover object-top' : 'object-cover object-center'}
          priority
        />}
        {/* Dark gradient overlay. heavier at bottom */}
        <div className={"absolute inset-0" + ' ' + layoutStyles.article22}  />

        <div className="relative flex min-h-[inherit] items-end">
          <div className={"w-full" + ' ' + layoutStyles.article23} >
            {/* Division + meta */}
            <ContentBreadcrumbs section="Blog" sectionPath="/blog" title={post.title} path={`/blog/${post.slug}`} />
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className={`text-xs font-bold px-3 py-1 rounded-sm tracking-widest uppercase ${DIVISION_COLORS[post.division as Division]}`}>
                {post.categoryLabel || DIVISION_LABELS[post.division as Division]}
              </span>
              <span className="text-white/40 text-xs">
                {publicationDate ? new Date(publicationDate).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Australia/Sydney' }) : 'Publication date not recorded'}
              </span>
              <span className="text-white/40 text-xs">·</span>
              <span className="text-white/40 text-xs">{readTime} min read</span>
              <span className="text-white/40 text-xs">·</span>
              <span className="text-white/40 text-xs">{post.author ? `by ${post.author}` : 'Published by Your Office Space'}</span>
            </div>

            {/* Title */}
            <h1 className={"text-white font-black leading-tight tracking-tight" + ' ' + layoutStyles.article24}
              >
              {post.title}
            </h1>
          </div>
        </div>
      </section>

      {post.exactCopy && <div className="bg-white"><Image src={heroImage} alt={post.heroImageAlt || post.title} width={post.bodyImages?.find(image => image.src === heroImage)?.width || 1200} height={post.bodyImages?.find(image => image.src === heroImage)?.height || 630} priority sizes="(max-width: 1200px) 100vw, 1200px" className="w-full h-auto max-w-[1200px] mx-auto" /></div>}

      {/* ── ARTICLE BODY ─────────────────────────── */}
      <section className={"bg-white" + ' ' + layoutStyles.article25} >
        <div className={"max-w-screen-xl mx-auto" + ' ' + layoutStyles.article26} >
          <div className={"grid grid-cols-1 lg:grid-cols-[1fr_320px]" + ' ' + layoutStyles.article27} >

            {/* ── MAIN CONTENT ── */}
            <article>
              {post.video && <BlogVideo video={post.video} />}
              {/* Excerpt / lead */}
              {!post.exactCopy && <p className={layoutStyles.article28}>
                {post.excerpt}
              </p>}

              {!post.exactCopy && <ArticleProjectRoutes slug={post.slug} />}

              {/* Body */}
              <div className={layoutStyles.article29}>
                {renderBody(post.body, slug, post.exactCopy, post.bodyButton, post.bodyImages, post.bodyButtons, post.toolButtons)}
              </div>

              {post.sources && post.sources.length > 0 && <section className="article-sources border-t border-gray-200" aria-labelledby="article-sources-heading">
                <h2 id="article-sources-heading" className="text-near-black text-2xl font-bold mb-4">Official guidance and further reading</h2>
                <ul className="space-y-5">{post.sources.map(source => <li key={source.url}>
                  <a href={source.url} className="text-action-teal underline underline-offset-4 font-semibold">{source.title}</a>
                  {source.note && <p className="text-charcoal leading-relaxed mt-2">{source.note}</p>}
                </li>)}</ul>
              </section>}
              {!post.exactCopy && <ArticleTopicLink slug={post.slug} />}
              {!post.exactCopy && <ArticleNextSteps slug={post.slug} division={post.division} />}
              {/* Tags */}
              {post.tags.length > 0 && (
                <div className={layoutStyles.article30}>
                  {post.tags.map(tag => (
                    <span key={tag} className={layoutStyles.article31}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* CTA block */}
              {!post.exactCopy && <div className={layoutStyles.article32}>
                <div>
                  <p className={layoutStyles.article33}>
                    Your next step
                  </p>
                  <h2 id="article-enquiry-heading" className={layoutStyles.article34}>
                    {enquiry.title}
                  </h2>
                  <p className={layoutStyles.article35}>
                    {enquiry.intro}
                  </p>
                </div>
                <div>
                  <BookingCTA label={enquiry.action} variant="primary" href="#blog-contact-form" />
                </div>
                {/* Inline contact form */}
                <div id="blog-contact-form" tabIndex={-1} role="region" aria-labelledby="article-enquiry-heading" className={"enquiry-form-card" + ' ' + layoutStyles.article36} >
                  <ContactForm entryPage={`/blog/${post.slug}`} initialService={enquiry.service} submitLabel={enquiry.submit} messagePlaceholder={enquiry.placeholder} />
                </div>
              </div>

              }
              {!post.exactCopy && <PreferredSource />}

              {/* Back link */}
              <div className={layoutStyles.article37}>
                <Link href="/blog"
                  className={"hover:text-dark-teal transition-colors" + ' ' + layoutStyles.article38}>
                  ← All articles
                </Link>
              </div>
            </article>

            {/* ── SIDEBAR ── */}
            <aside className={layoutStyles.article39}>
              {/* About the author */}
              <div className={layoutStyles.article40}>
                <p className={layoutStyles.article41}>About the author</p>
                <div className={layoutStyles.article42}>
                  <div className={layoutStyles.article43}>
                    <span className={layoutStyles.article44}>{post.author === 'Your Office Space' ? 'YOS' : post.author?.split(/\s+/).map(part => part[0]).slice(0, 2).join('') || 'YOS'}</span>
                  </div>
                  <div>
                    <p className={layoutStyles.article45}>{post.author || 'Your Office Space'}</p>
                    <p className={layoutStyles.article46}>{authorProfile?.role || 'Your Office Space'}</p>
                  </div>
                </div>
                <p className={layoutStyles.article47}>
                  {authorProfile?.bio || 'Practical workplace guidance from Your Office Space.'}
                </p>
              </div>

              <p className={layoutStyles.article48}><Link href={authorProfile?.path || '/about'} className="text-action-teal underline underline-offset-4">Meet {authorProfile ? post.author : 'the YOS team'}</Link></p>
              <p className={layoutStyles.article48}><Link href="/about/how-we-work#content-standards" className="text-action-teal underline underline-offset-4">How to check our guides and project evidence</Link></p>
              {/* Service links relevant to division */}
              <div className={layoutStyles.article49}>
                <p className={layoutStyles.article50}>Our services</p>
                {[
                  { label: 'Tenant Representation', href: '/tenant-rep', desc: 'Lease negotiation on your side' },
                  { label: 'Commercial FitOut & Project Management', href: '/office-fitout', desc: 'Workplace brief through handover' },
                  { label: 'Office & Commercial Furniture', href: '/furniture', desc: 'Selected, supplied and installed' },
                  { label: 'Commercial Cleaning', href: '/cleaning', desc: 'Accountable workplace cleaning' },
                ].map(s => (
                  <Link key={s.href} href={s.href}
                    className={"group" + ' ' + layoutStyles.article51}>
                    <p  className={"group-hover:text-teal transition-colors" + ' ' + layoutStyles.article52}>{s.label}</p>
                    <p className={layoutStyles.article53}>{s.desc}</p>
                  </Link>
                ))}
              </div>

              {/* Related articles */}
              {relatedPosts.length > 0 && (
                <div className={layoutStyles.article54}>
                  <p className={layoutStyles.article55}>Related articles</p>
                  {relatedPosts.map((rp, i) => (
                    <Link key={rp.slug} href={`/blog/${rp.slug}`} style={{ display: 'block', textDecoration: 'none', paddingBottom: i < relatedPosts.length - 1 ? '1rem' : 0, marginBottom: i < relatedPosts.length - 1 ? '1rem' : 0, borderBottom: i < relatedPosts.length - 1 ? '1px solid #F3F4F6' : 'none' }}
                      className="group">
                      <span className={(`text-xs font-bold px-2 py-0.5 rounded-sm tracking-widest uppercase ${DIVISION_COLORS[rp.division as Division]}`) + ' ' + layoutStyles.article56} >
                        {getBlogCluster(rp.slug)?.shortLabel || DIVISION_LABELS[rp.division as Division]}
                      </span>
                      <p  className={"group-hover:text-teal transition-colors" + ' ' + layoutStyles.article57}>
                        {rp.title}
                      </p>
                    </Link>
                  ))}
                </div>
              )}

              {/* Tools CTA */}
              <div className={layoutStyles.article58}>
                <p className={layoutStyles.article59}>Free tools</p>
                {[
                  { label: 'Lease Risk Checker', href: '/resources/lease-review' },
                  { label: 'Lease Comparison Tool', href: '/resources/lease-comparison' },
                  { label: 'Fitout Cost Estimator', href: '/resources/fitout-estimator' },
                  { label: 'Rental Yield Calculator', href: '/resources/rental-yield-calculator' },
                ].map(t => (
                  <Link key={t.href} href={t.href}
                    className={"hover:text-teal transition-colors" + ' ' + layoutStyles.article60}>
                    → {t.label}
                  </Link>
                ))}
              </div>
            </aside>

          </div>
        </div>
      </section>

      </main>

      <Footer />
    </>
  )
}
