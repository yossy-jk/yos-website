export function markdownAddress(canonical: string): string {
  const url = new URL(canonical)
  url.pathname = url.pathname === '/' ? '/index.md' : `${url.pathname.replace(/\/$/, '')}.md`
  url.search = ''
  url.hash = ''
  return url.href
}
