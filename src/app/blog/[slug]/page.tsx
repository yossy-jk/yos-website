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
    alternates: { canonical: `https://www.yourofficespace.au/blog/${post.slug}` },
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
    if (token.kind === 'bold') return <strong key={i} style={{ fontWeight: 700, color: '#111827' }}>{token.text}</strong>
    if (token.kind === 'link') return <Link key={i} href={token.href} className="text-action-teal font-semibold underline underline-offset-4">{token.text}</Link>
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
      <ul key={key++} style={{ margin: '1.5rem 0 2rem', padding: 0, listStyle: 'none' }}>
        {listBuffer.map((item, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.875rem' }}>
            <span style={{ flexShrink: 0, width: '3px', height: '1.4em', background: '#00B5A5', borderRadius: '2px', marginTop: '0.2em', display: 'block' }} />
            <span style={{ color: '#4B5563', fontSize: '1.0625rem', lineHeight: 1.8, fontWeight: 300 }}>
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
      <ol key={key++} style={{ margin: '1.5rem 0 2rem', padding: 0, listStyle: 'none', counterReset: 'yos-counter' }}>
        {numberedBuffer.map((item, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', marginBottom: '1rem', counterIncrement: 'yos-counter' }}>
            <span style={{ flexShrink: 0, minWidth: '1.75rem', height: '1.75rem', background: 'var(--color-action-teal)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800, marginTop: '0.15em' }}>
              {i + 1}
            </span>
            <span style={{ color: '#4B5563', fontSize: '1.0625rem', lineHeight: 1.8, fontWeight: 300, flex: 1 }}>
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
      <div key={key++} tabIndex={0} role="region" aria-label={tableLabel} style={{ overflowX: 'auto', margin: '2rem 0 2.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '400px' }}>
          {headers.some(Boolean) && <thead>
            <tr style={{ background: '#0A0A0A' }}>
              {headers.map((h, i) => {
                const HeaderCell = h ? 'th' : 'td'
                return <HeaderCell scope={h ? 'col' : undefined} key={i} style={{ padding: '0.875rem 1.1rem', textAlign: 'left', color: 'white', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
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
      elements.push(<figure key={key++} style={{ margin: '2rem 0' }}><Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 1024px) 100vw, 780px" style={{ width: '100%', maxWidth: image.width, height: 'auto', borderRadius: '0.75rem', marginInline: 'auto' }} /><figcaption style={{ color: '#4B5563', fontSize: '0.875rem', lineHeight: 1.6, marginTop: '0.75rem' }}>{image.caption}</figcaption></figure>)
      continue
    }
    if ((bodyImages?.length || bodyButtons?.length) && line.startsWith('> ')) {
      flushAll()
      elements.push(<blockquote key={key++} style={{ margin: '2rem 0', padding: '1.25rem 1.5rem', borderLeft: '4px solid #00867b', background: '#eef8f6', color: '#374151', lineHeight: 1.8 }}>{inlineRender(line.slice(2), slug, exactCopy)}</blockquote>)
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
      elements.push(<p key={key++} style={{ fontSize: '1.0625rem', color: '#4B5563', lineHeight: 1.85, fontWeight: 300 }}><em>{inlineRender(line.slice(1, -1), slug, true)}</em></p>)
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
        <h3 key={key++} style={{ fontSize: 'clamp(1.1rem,2vw,1.35rem)', fontWeight: 800, color: '#111827', letterSpacing: '-0.005em', lineHeight: 1.25, marginTop: '2.5rem', marginBottom: '0.875rem' }}>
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
      elements.push(<div key={key++} style={{ height: '0.875rem' }} />)
    // Paragraph
    } else {
      flushAll()
      elements.push(
        <p key={key++} style={{ fontSize: '1.0625rem', color: '#4B5563', lineHeight: 1.85, fontWeight: 300, marginBottom: '0.5rem' }}>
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
    author: post.author ? { '@type': post.author === 'Your Office Space' ? 'Organization' : 'Person', name: post.author, url: `https://www.yourofficespace.au${authorProfile?.path || '/about'}` } : undefined,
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
      <section className="relative bg-near-black overflow-hidden" style={{ minHeight: 'clamp(24rem,48vw,38rem)' }}>
        {!post.exactCopy && <Image
          src={post.heroImage || DIVISION_HERO_IMAGES[post.division as Division]}
          alt={post.heroImageAlt || post.title}
          fill
          className={post.heroImagePosition === 'top' ? 'object-cover object-top' : 'object-cover object-center'}
          priority
        />}
        {/* Dark gradient overlay. heavier at bottom */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.96) 30%, rgba(10,10,10,0.6) 70%, rgba(10,10,10,0.3) 100%)' }} />

        <div className="relative flex min-h-[inherit] items-end">
          <div className="w-full" style={{ maxWidth: '52rem', paddingLeft: 'clamp(1.5rem,8vw,6rem)', paddingRight: 'clamp(1.5rem,8vw,6rem)', paddingBottom: 'clamp(2.5rem,5vw,4rem)', paddingTop: '8rem' }}>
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
            <h1 className="text-white font-black leading-tight tracking-tight"
              style={{ fontSize: 'clamp(1.75rem,4.5vw,3.5rem)', maxWidth: '44rem', textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
              {post.title}
            </h1>
          </div>
        </div>
      </section>

      {post.exactCopy && <div className="bg-white"><Image src={heroImage} alt={post.heroImageAlt || post.title} width={post.bodyImages?.find(image => image.src === heroImage)?.width || 1200} height={post.bodyImages?.find(image => image.src === heroImage)?.height || 630} priority sizes="(max-width: 1200px) 100vw, 1200px" className="w-full h-auto max-w-[1200px] mx-auto" /></div>}

      {/* ── ARTICLE BODY ─────────────────────────── */}
      <section className="bg-white" style={{ paddingTop: 'clamp(3.5rem,7vw,6rem)', paddingBottom: 'clamp(4rem,8vw,8rem)' }}>
        <div className="max-w-screen-xl mx-auto" style={{ paddingLeft: 'clamp(1.5rem,8vw,6rem)', paddingRight: 'clamp(1.5rem,8vw,6rem)' }}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]" style={{ gap: 'clamp(3rem,6vw,6rem)', alignItems: 'start' }}>

            {/* ── MAIN CONTENT ── */}
            <article>
              {post.video && <BlogVideo video={post.video} />}
              {/* Excerpt / lead */}
              {!post.exactCopy && <p style={{ fontSize: 'clamp(1.1rem,2vw,1.3rem)', color: '#374151', lineHeight: 1.8, fontWeight: 300, marginBottom: '3rem', paddingBottom: '3rem', borderBottom: '1px solid #F3F4F6' }}>
                {post.excerpt}
              </p>}

              {!post.exactCopy && <ArticleProjectRoutes slug={post.slug} />}

              {/* Body */}
              <div style={{ maxWidth: '68ch' }}>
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
                <div style={{ marginTop: '3.5rem', paddingTop: '2rem', borderTop: '1px solid #F3F4F6', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {post.tags.map(tag => (
                    <span key={tag} style={{ background: '#F9FAFB', color: '#6B7280', fontSize: '0.75rem', padding: '0.35rem 0.875rem', borderRadius: '2rem', fontWeight: 500, border: '1px solid #E5E7EB' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* CTA block */}
              {!post.exactCopy && <div style={{ marginTop: '4rem', background: '#0A0A0A', borderRadius: '1rem', padding: 'clamp(2rem,4vw,3rem)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <p style={{ color: '#00B5A5', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.625rem' }}>
                    Your next step
                  </p>
                  <h2 id="article-enquiry-heading" style={{ color: 'white', fontSize: 'clamp(1.1rem,2vw,1.4rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.01em', lineHeight: 1.2, marginBottom: '0.875rem' }}>
                    {enquiry.title}
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem', lineHeight: 1.75, fontWeight: 300, maxWidth: '36rem' }}>
                    {enquiry.intro}
                  </p>
                </div>
                <div>
                  <BookingCTA label={enquiry.action} variant="primary" href="#blog-contact-form" />
                </div>
                {/* Inline contact form */}
                <div id="blog-contact-form" tabIndex={-1} role="region" aria-labelledby="article-enquiry-heading" className="enquiry-form-card" style={{ marginTop: '1.5rem', background: 'white', borderRadius: '1rem', padding: 'clamp(1.5rem,4vw,2.5rem)' }}>
                  <ContactForm entryPage={`/blog/${post.slug}`} initialService={enquiry.service} submitLabel={enquiry.submit} messagePlaceholder={enquiry.placeholder} />
                </div>
              </div>

              }
              {!post.exactCopy && <PreferredSource />}

              {/* Back link */}
              <div style={{ marginTop: '2.5rem' }}>
                <Link href="/blog" style={{ color: '#00796D', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none', letterSpacing: '0.05em' }}
                  className="hover:text-dark-teal transition-colors">
                  ← All articles
                </Link>
              </div>
            </article>

            {/* ── SIDEBAR ── */}
            <aside style={{ position: 'sticky', top: '6rem' }}>
              {/* About the author */}
              <div style={{ background: '#F9FAFB', borderRadius: '0.875rem', padding: '1.75rem', marginBottom: '1.5rem', border: '1px solid #E5E7EB' }}>
                <p style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#666666', marginBottom: '1rem' }}>About the author</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '0.875rem' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#00796D', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ color: 'white', fontSize: '1rem', fontWeight: 900 }}>{post.author === 'Your Office Space' ? 'YOS' : post.author?.split(/\s+/).map(part => part[0]).slice(0, 2).join('') || 'YOS'}</span>
                  </div>
                  <div>
                    <p style={{ fontWeight: 800, color: '#0A0A0A', fontSize: '0.9rem' }}>{post.author || 'Your Office Space'}</p>
                    <p style={{ color: '#6B7280', fontSize: '0.78rem', fontWeight: 300 }}>{authorProfile?.role || 'Your Office Space'}</p>
                  </div>
                </div>
                <p style={{ fontSize: '0.825rem', color: '#6B7280', lineHeight: 1.75, fontWeight: 300 }}>
                  {authorProfile?.bio || 'Practical workplace guidance from Your Office Space.'}
                </p>
              </div>

              <p style={{ marginBottom: 24 }}><Link href={authorProfile?.path || '/about'} className="text-action-teal underline underline-offset-4">Meet {authorProfile ? post.author : 'the YOS team'}</Link></p>
              {/* Service links relevant to division */}
              <div style={{ background: '#0A0A0A', borderRadius: '0.875rem', padding: '1.75rem', marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00B5A5', marginBottom: '1.25rem' }}>Our services</p>
                {[
                  { label: 'Tenant Representation', href: '/tenant-rep', desc: 'Lease negotiation on your side' },
                  { label: 'Commercial FitOut & Project Management', href: '/office-fitout', desc: 'Workplace brief through handover' },
                  { label: 'Office & Commercial Furniture', href: '/furniture', desc: 'Selected, supplied and installed' },
                  { label: 'Commercial Cleaning', href: '/cleaning', desc: 'Accountable workplace cleaning' },
                ].map(s => (
                  <Link key={s.href} href={s.href} style={{ display: 'block', marginBottom: '0.875rem', textDecoration: 'none' }}
                    className="group">
                    <p style={{ color: 'white', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.2rem' }} className="group-hover:text-teal transition-colors">{s.label}</p>
                    <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.75rem', fontWeight: 300 }}>{s.desc}</p>
                  </Link>
                ))}
              </div>

              {/* Related articles */}
              {relatedPosts.length > 0 && (
                <div style={{ border: '1px solid #E5E7EB', borderRadius: '0.875rem', padding: '1.75rem' }}>
                  <p style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#666666', marginBottom: '1.25rem' }}>Related articles</p>
                  {relatedPosts.map((rp, i) => (
                    <Link key={rp.slug} href={`/blog/${rp.slug}`} style={{ display: 'block', textDecoration: 'none', paddingBottom: i < relatedPosts.length - 1 ? '1rem' : 0, marginBottom: i < relatedPosts.length - 1 ? '1rem' : 0, borderBottom: i < relatedPosts.length - 1 ? '1px solid #F3F4F6' : 'none' }}
                      className="group">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-sm tracking-widest uppercase ${DIVISION_COLORS[rp.division as Division]}`} style={{ fontSize: '0.6rem', marginBottom: '0.5rem', display: 'inline-block' }}>
                        {getBlogCluster(rp.slug)?.shortLabel || DIVISION_LABELS[rp.division as Division]}
                      </span>
                      <p style={{ color: '#111827', fontSize: '0.85rem', fontWeight: 700, lineHeight: 1.4, marginTop: '0.375rem' }} className="group-hover:text-teal transition-colors">
                        {rp.title}
                      </p>
                    </Link>
                  ))}
                </div>
              )}

              {/* Tools CTA */}
              <div style={{ marginTop: '1.5rem', background: '#F0FDFB', border: '1px solid #00B5A520', borderRadius: '0.875rem', padding: '1.75rem' }}>
                <p style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796D', marginBottom: '0.875rem' }}>Free tools</p>
                {[
                  { label: 'Lease Risk Checker', href: '/resources/lease-review' },
                  { label: 'Lease Comparison Tool', href: '/resources/lease-comparison' },
                  { label: 'Fitout Cost Estimator', href: '/resources/fitout-estimator' },
                  { label: 'Rental Yield Calculator', href: '/resources/rental-yield-calculator' },
                ].map(t => (
                  <Link key={t.href} href={t.href} style={{ display: 'block', color: '#374151', fontSize: '0.825rem', fontWeight: 500, textDecoration: 'none', marginBottom: '0.625rem' }}
                    className="hover:text-teal transition-colors">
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
