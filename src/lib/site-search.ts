export type SearchResult = { title: string; description: string; href: string; category: string; keywords?: string; content?: string }
export function normaliseSearch(value: string): string {
  return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/fit[ -]+out/g, 'fitout').replace(/not[ -]+for[ -]+profit|non[ -]+profit|\bnfp\b/g, 'nonprofit').replace(/\b(?:desks|chairs|tables|leases|buyers|cleaners|panels|workstations)\b/g, word => word.slice(0, -1)).replace(/[^a-z0-9]+/g, ' ').trim()
}
const STOP = new Set(['a','an','the','in','for','of','and','to','with','how','do','i','can','we','your','our','is','it'])
function near(a: string,b: string): boolean {
  if(a.length<4||Math.abs(a.length-b.length)>1)return false
  let i=0,j=0,errors=0
  while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++errors>1)return false;if(a.length===b.length&&a[i]===b[j+1]&&a[i+1]===b[j]){i+=2;j+=2;continue}if(a.length>=b.length)i++;if(a.length<=b.length)j++}
  return errors+(a.length-i)+(b.length-j)<=1
}
export function searchSite(items: SearchResult[], query: string): SearchResult[] {
  const q=normaliseSearch(query).slice(0,160), terms=q.split(' ').filter(t=>t&&!STOP.has(t))
  if(!terms.length)return q?[]:items.filter(i=>['Service','Tool','Page'].includes(i.category)).slice(0,8)
  return items.map(item=>{
    const title=normaliseSearch(item.title),desc=normaliseSearch(item.description),keys=normaliseSearch(item.keywords||''),body=normaliseSearch(item.content||'')
    const words=`${title} ${desc} ${keys} ${body}`.split(' ')
    let score=title.includes(q)?80:0
    for(const term of terms){if(title.split(' ').includes(term))score+=25;else if(title.includes(term))score+=15;else if(keys.includes(term))score+=12;else if(desc.includes(term))score+=8;else if(body.includes(term))score+=2;else if(words.some(w=>near(term,w)))score+=1;else return {item,score:0}}
    if(item.category==='Service')score+=4
    return {item,score}
  }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.item.title.localeCompare(b.item.title)).map(r=>r.item)
}
// Only a fixed topic vocabulary is allowed in analytics. Unrecognised text is never sent raw.
const TOPICS = new Set('office furniture fitout fit out newcastle hunter central coast sydney cleaning cleaner commercial business property tenant representation representative lease leasing renewal negotiation strategy nonprofit nfp not for profit support free plan space size cost costs price pricing budget calculator estimator rental yield cap rate buy buying buyers agency boardroom table chair desk workstation storage acoustic acoustics panel panels screen training meeting room delivery installation install reception electric height adjustable sit stand humanscale thinkingworks thinking works freedom liberty jojo custom powder coating colour video guide checklist case study recovery station maitland lake macquarie contact phone email plant hire fire first aid test tag compliance jobs careers designer design project management refurbishment approvals make good landlord works rent finance insurance christmas shutdown 2027 2026'.split(' '))
export function safeSearchTerm(query: string): string {
  if(/[@:/\\]/.test(query) || query.replace(/\D/g, '').length >= 5)return '[private search]'
  return normaliseSearch(query).split(' ').filter(Boolean).slice(0,12).map(word=>TOPICS.has(word)||STOP.has(word)?word:'[unrecognised]').join(' ').slice(0,100)
}

/** Live publishing storage can contain legacy empty records. Never index them. */
export function isSearchablePost(post: unknown): boolean {
  if (!post || typeof post !== 'object') return false
  const value = post as Record<string, unknown>
  return typeof value.slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug)
    && typeof value.title === 'string' && value.title.trim().length > 0
    && typeof value.body === 'string' && value.body.trim().length > 0
}
