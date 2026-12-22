import fs from 'node:fs'
import assert from 'node:assert/strict'
import os from 'node:os'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
const base=process.env.AGENT_PREVIEW_URL
if(!base||!/^https?:\/\//.test(base))throw Error('AGENT_PREVIEW_URL required')
const cases=[['/tenant-rep','text/html',200,'text/html'],['/tenant-rep','text/markdown',200,'text/markdown'],['/tenant-rep.md','*/*',200,'text/markdown'],['/not-a-page.md','*/*',404,null],['/tenant-rep','text/html,text/markdown;q=0.5',200,'text/html'],['/tenant-rep','text/markdown;q=0',200,'text/html'],['/tenant-rep','text/html',200,'text/html']]
async function request(route,accept){
 if(process.env.AGENT_AUTHENTICATED_CLI!=='true'){
   const r=await fetch(base+route,{headers:{Accept:accept,'User-Agent':'Mozilla/5.0'}})
   assert(new URL(r.url).origin===new URL(base).origin,'Preview redirected away from the site; use existing authenticated Vercel access, do not disable protection')
   return {r,body:await r.text()}
 }
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'yos-agent-read-'))
 try {
   const headersFile=path.join(dir,'headers'),bodyFile=path.join(dir,'body')
   const result=spawnSync('vercel',['curl',route,'--deployment',base,'--','--silent','--header',`Accept: ${accept}`,'--dump-header',headersFile,'--output',bodyFile],{encoding:'utf8',maxBuffer:1024*1024})
   assert(result.status===0&&fs.existsSync(headersFile)&&fs.existsSync(bodyFile),'Authenticated preview GET failed; provider output withheld')
   const raw=fs.readFileSync(headersFile,'utf8'),status=Number([...raw.matchAll(/^HTTP\/[^ ]+ (\d+)/gm)].at(-1)?.[1]),headers=new Headers()
   // Never copy cookies, tokens or other authentication headers into evidence.
   for(const line of raw.split(/\r?\n/)){const match=line.match(/^(content-type|vary|x-robots-tag|link|x-vercel-cache):\s*(.*)$/i);if(match)headers.append(match[1],match[2])}
   return {r:{status,headers},body:fs.readFileSync(bodyFile,'utf8')}
 } finally {fs.rmSync(dir,{recursive:true,force:true})}
}
const results=[]
for(const [path,accept,status,type]of cases){
 const {r,body}=await request(path,accept),row={path,accept,status:r.status,contentType:r.headers.get('content-type'),vary:r.headers.get('vary'),robots:r.headers.get('x-robots-tag'),link:r.headers.get('link'),cache:r.headers.get('x-vercel-cache')}
 assert.equal(r.status,status,JSON.stringify(row));if(type)assert(row.contentType?.startsWith(type),JSON.stringify(row))
 if(status===200){assert(/(?:^|[, ])accept(?:[, ]|$)/i.test(row.vary||''),JSON.stringify(row));if(path.endsWith('.md')){assert(/noindex/i.test(row.robots||''));assert(row.link?.includes('https://www.yourofficespace.au/tenant-rep'))}else if(process.env.EXPECT_PREVIEW_NOINDEX!=='true')assert(!/noindex/i.test(row.robots||''),JSON.stringify(row))}
 if(type==='text/markdown')assert(body.startsWith('Title: '));results.push(row)
}
fs.writeFileSync('docs/website/W3_PREVIEW_PROTOCOL.json',JSON.stringify({base,testedAt:new Date().toISOString(),results},null,2)+'\n')
console.log(`Passed ${results.length} response-format checks`)
