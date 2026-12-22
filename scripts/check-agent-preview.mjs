import fs from 'node:fs'
import assert from 'node:assert/strict'
const base=process.env.AGENT_PREVIEW_URL
if(!base||!/^https?:\/\//.test(base))throw Error('AGENT_PREVIEW_URL required')
const cases=[['/tenant-rep','text/html',200,'text/html'],['/tenant-rep','text/markdown',200,'text/markdown'],['/tenant-rep.md','*/*',200,'text/markdown'],['/not-a-page.md','*/*',404,null],['/tenant-rep','text/html,text/markdown;q=0.5',200,'text/html'],['/tenant-rep','text/markdown;q=0',200,'text/html'],['/tenant-rep','text/html',200,'text/html']]
const results=[]
for(const [path,accept,status,type]of cases){
 const r=await fetch(base+path,{headers:{Accept:accept,'User-Agent':'Mozilla/5.0'}}),body=await r.text(),row={path,accept,status:r.status,contentType:r.headers.get('content-type'),vary:r.headers.get('vary'),robots:r.headers.get('x-robots-tag'),link:r.headers.get('link'),cache:r.headers.get('x-vercel-cache')}
 assert.equal(r.status,status,JSON.stringify(row));if(type)assert(row.contentType?.startsWith(type),JSON.stringify(row))
 if(status===200){assert(/(?:^|[, ])accept(?:[, ]|$)/i.test(row.vary||''),JSON.stringify(row));if(path.endsWith('.md')){assert(/noindex/i.test(row.robots||''));assert(row.link?.includes('https://www.yourofficespace.au/tenant-rep'))}else if(process.env.EXPECT_PREVIEW_NOINDEX!=='true')assert(!/noindex/i.test(row.robots||''),JSON.stringify(row))}
 if(type==='text/markdown')assert(body.startsWith('Title: '));results.push(row)
}
fs.writeFileSync('docs/website/W3_PREVIEW_PROTOCOL.json',JSON.stringify({base,testedAt:new Date().toISOString(),results},null,2)+'\n')
console.log(`Passed ${results.length} response-format checks`)
