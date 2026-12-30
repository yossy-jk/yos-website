import agentPages from '@/lib/agent-pages.generated.json'
import { BLOG_CLUSTERS } from '@/lib/blog-clusters'
import { blogListingFilter, blogListingHref, blogQueryFromUrl } from '@/lib/blog-listing'
import { prefersMarkdown } from '@/lib/markdown-negotiation'
/**
 * YOS dashboard route protection.
 *
 * Protects:
 *   /dashboard/* (excluding /dashboard/login) — redirects to /dashboard/login if unauthenticated
 *
 * API routes are protected at the route handler level via `requireAuth()` from @/lib/auth.
 * We don't protect them in middleware because some routes (health-intake POST) have their
 * own auth scheme that must stay intact.
 */
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createHmac, timingSafeEqual } from 'crypto'
import { verifySignedSessionToken } from '@/lib/auth-session'

const LEGACY_COOKIE_NAME = 'yos_dash_session'
const V2_COOKIE_NAME = 'yos_dash_session_v2'

/** Verify the legacy HMAC session format retained during the v2 transition. */
function verifyToken(token: string, secret: string): boolean {
  const parts = token.split('.')
  if (parts.length !== 2) return false
  const [expStr, mac] = parts
  const expiresAt = Number(expStr)
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now() / 1000) return false
  const expected = createHmac('sha256', secret).update(String(expiresAt)).digest('hex')
  if (mac.length !== expected.length) return false
  try {
    return timingSafeEqual(Buffer.from(mac, 'hex'), Buffer.from(expected, 'hex'))
  } catch {
    return false
  }
}

/** Optimistic verification for the auth-v2 session. API handlers still resolve
 * the user from Redis before returning protected data. */
function verifyV2Token(token: string, secret: string): boolean {
  return Boolean(verifySignedSessionToken(token, secret))
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Only generated, indexable content participates. All private/API routes bypass this block.
  const pages = agentPages as Record<string, { markdown: string }>
  const page = pages[pathname]
  const alias = pathname === '/index.md' ? '/' : pathname.endsWith('.md') ? pathname.slice(0, -3) : null
  // A filtered or paginated archive has different content from the generated
  // first-page Markdown. Keep its canonical in sync and serve its actual HTML.
  if (['GET', 'HEAD'].includes(req.method) && (pathname === '/blog' || alias === '/blog')) {
    const archivePath = blogListingHref(blogListingFilter(blogQueryFromUrl(req.nextUrl.searchParams), BLOG_CLUSTERS))
    if (pathname === '/blog' && req.nextUrl.searchParams.getAll('topic').length === 1 && req.nextUrl.searchParams.get('topic') === 'commercial-cleaning-newcastle') {
      return NextResponse.redirect(new URL(archivePath, req.url), 308)
    }
    if (archivePath !== '/blog') {
      if (alias !== null) return new NextResponse('Not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } })
      const response = NextResponse.next()
      response.headers.set('Vary', 'Accept')
      response.headers.set('Link', `<https://www.yourofficespace.au${archivePath}>; rel="canonical"`)
      return response
    }
  }
  if (['GET', 'HEAD'].includes(req.method) && (page || alias !== null)) {
    const selected = page || (alias !== null ? pages[alias] : undefined)
    if (alias !== null && !selected) return new NextResponse('Not found', { status: 404 })
    const canonicalPath = alias !== null ? alias : pathname
    const canonical = `https://www.yourofficespace.au${canonicalPath === '/' ? '' : canonicalPath}`
    const response = alias !== null || prefersMarkdown(req.headers.get('accept'))
      ? NextResponse.rewrite(new URL(`/_agent-content${selected!.markdown}`, req.url))
      : NextResponse.next()
    response.headers.set('Vary', 'Accept')
    response.headers.set('Link', `<${canonical}>; rel="canonical", <${selected!.markdown}>; rel="alternate"; type="text/markdown"`)
    if (alias !== null || prefersMarkdown(req.headers.get('accept'))) response.headers.set('Content-Type', 'text/markdown; charset=utf-8')
    if (alias !== null) response.headers.set('X-Robots-Tag', 'noindex')
    return response
  }

  // Only protect /dashboard/* (not the login page itself)
  if (!pathname.startsWith('/dashboard')) return NextResponse.next()
  if (pathname.startsWith('/dashboard/login')) return NextResponse.next()

  const secret = process.env.AUTH_COOKIE_SECRET
  if (!secret || secret.length < 32) {
    // Misconfigured — fail closed
    return NextResponse.redirect(new URL('/dashboard/login', req.url))
  }

  const legacySession = req.cookies.get(LEGACY_COOKIE_NAME)?.value
  const v2Session = req.cookies.get(V2_COOKIE_NAME)?.value
  const authenticated = Boolean(
    (legacySession && verifyToken(legacySession, secret)) ||
    (v2Session && verifyV2Token(v2Session, secret))
  )
  if (!authenticated) {
    return NextResponse.redirect(new URL('/dashboard/login', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api/|_next/|_agent-content/|.*\\.(?:png|jpg|jpeg|webp|avif|svg|ico|pdf|txt|xml|css|js|woff2)$).*)'],
}
