import { getAllPublicPostsAsync } from '@/lib/blog'
import { getAllCaseStudies } from '@/lib/case-studies'
import { SEARCH_PAGES } from '@/lib/search-pages'
import pages from '@/lib/search-pages.generated.json'
import { SEARCH_EXCLUDED_PATHS, SEARCH_EXCLUDED_BLOG_SLUGS } from '@/lib/search-policy'
import { publicCopy } from '@/lib/public-copy'
import { CATALOGUES } from '@/lib/catalogues'
import { normaliseSearch, isSearchablePost } from '@/lib/site-search'
import type { SearchResult } from '@/lib/site-search'
export const revalidate = 3600
export async function GET() {
  const posts=(await getAllPublicPostsAsync()).filter(isSearchablePost)
  const items: SearchResult[]=[...SEARCH_PAGES.filter(p=>!/^\/(?:blog|case-studies|videos)\//.test(p.href)),...pages,
    ...CATALOGUES.map(c=>({title:c.title,description:c.description,href:`/catalogues/${c.id}`,category:'Catalogue'})),
    ...posts.filter(p=>!SEARCH_EXCLUDED_BLOG_SLUGS.includes(p.slug as typeof SEARCH_EXCLUDED_BLOG_SLUGS[number])).map(p=>({title:p.title,description:p.excerpt,href:`/blog/${p.slug}`,category:'Article',keywords:(p.tags||[]).join(' '),content:p.body.replace(/https?:\/\/\S+|<[^>]*>|[#*_[\]`]/g,' ').slice(0,20000)})),
    ...getAllCaseStudies().map(p=>({title:p.title,description:p.excerpt,href:`/case-studies/${p.slug}`,category:'Case study',keywords:[p.client,p.location,...p.tags].join(' '),content:[p.challenge,p.solution,p.outcome,...(p.sections||[]).flatMap(s=>[s.heading,...s.paragraphs,...s.bullets||[]])].join(' ')})),
    ...posts.filter(p=>p.video?.watchSlug).map(p=>({title:p.video!.name,description:p.video!.description,href:`/videos/${p.video!.watchSlug}`,category:'Video',content:p.video!.transcript.join(' ')}))]
  const unique=new Map<string,SearchResult>()
  for(const item of items){if(SEARCH_EXCLUDED_PATHS.includes(item.href as typeof SEARCH_EXCLUDED_PATHS[number]))continue;const prior=unique.get(item.href);const merged=prior && !['Article','Case study','Video'].includes(item.category)?{...prior,description:item.description,keywords:[prior.keywords,item.title,item.description].filter(Boolean).join(' ')}:item;unique.set(item.href,{...merged,title:publicCopy(merged.title),description:publicCopy(merged.description),...(merged.content?{content:[...new Set(normaliseSearch(publicCopy(merged.content)).split(' '))].join(' ')}:{})})}
  return Response.json({items:[...unique.values()]},{headers:{'Cache-Control':'public, max-age=300, s-maxage=3600','X-Robots-Tag':'noindex'}})
}
