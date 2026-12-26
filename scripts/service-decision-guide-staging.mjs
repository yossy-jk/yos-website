import assert from 'node:assert/strict'

const rawBaseUrl = process.env.STAGING_BASE_URL
assert.ok(rawBaseUrl, 'Set STAGING_BASE_URL to the exact preview deployment origin.')

const baseUrl = new URL(rawBaseUrl)
assert.match(baseUrl.protocol, /^https?:$/)
assert.ok(
  !['yourofficespace.au', 'www.yourofficespace.au'].includes(baseUrl.hostname),
  'Refusing to run the staging smoke test against production.',
)

const local = ['127.0.0.1', 'localhost'].includes(baseUrl.hostname)
const routes = [
  ['/furniture', 'Before you order office furniture', '/case-studies/cardiff-reception-makeover-office-furniture-newcastle'],
  ['/office-fitout', 'Before you appoint your fitout team', '/case-studies/dbt-boardroom-refresh'],
  ['/tenant-rep', 'Before you commit to your next lease', '/case-studies/recovery-station-east-maitland-tenant-representation'],
  ['/cleaning', 'Before you compare cleaning quotes', '/case-studies/ginger-grain-builders-clean-nelson-bay'],
]

const h1Pattern = /<h1(?:\s[^>]*)?>[\s\S]*?<\/h1>/gi
const canonicalPattern = /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i

for (const [path, heading, evidencePath] of routes) {
  const url = new URL(path, baseUrl)
  const response = await fetch(url, {
    method: 'GET',
    redirect: 'manual',
    headers: { accept: 'text/html', 'cache-control': 'no-cache' },
    signal: AbortSignal.timeout(20_000),
  })

  assert.equal(response.status, 200, `${path} returned ${response.status}; preview authentication or deployment may be blocking the test`)
  assert.match(response.headers.get('content-type') || '', /text\/html/i)
  if (!local) {
    assert.match(response.headers.get('x-robots-tag') || '', /noindex/i, `${path} preview must remain noindex`)
  }

  const html = await response.text()
  assert.equal((html.match(h1Pattern) || []).length, 1, `${path} must render exactly one H1`)
  assert.ok(html.includes(heading), `${path} is missing its approved decision guide`)
  assert.ok(html.includes(`href="${evidencePath}"`), `${path} is missing its approved evidence link`)
  const canonical = html.match(canonicalPattern)?.[1]
  assert.ok(canonical, `${path} is missing a canonical link`)
  assert.equal(new URL(canonical).pathname, path, `${path} canonical points elsewhere`)
}

console.log(`Read-only staging smoke passed for ${routes.length} service pages at ${baseUrl.origin}`)
