/** Content negotiation only. Never inspect user agent or IP. */
export function prefersMarkdown(accept: string | null): boolean {
  if (!accept) return false
  const ranges = accept.toLowerCase().split(',').map(part => {
    const [type, ...parameters] = part.trim().split(';')
    const qParameter = parameters.map(x => x.trim()).find(x => x.startsWith('q='))
    const q = qParameter ? Number(qParameter.slice(2)) : 1
    return { type, q: Number.isFinite(q) && q >= 0 && q <= 1 ? q : 0 }
  })
  const markdown = ranges.find(x => x.type === 'text/markdown')
  if (!markdown || markdown.q === 0) return false
  const html = ranges.find(x => x.type === 'text/html') || ranges.find(x => x.type === 'text/*') || ranges.find(x => x.type === '*/*')
  return markdown.q >= (html?.q ?? 0)
}
