import fs from 'node:fs'
import {createHash} from 'node:crypto'
import path from 'node:path'
import { parse } from 'parse5'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import net from 'node:net'
const base='https://www.yourofficespace.au'
export const children=n=>n.childNodes||[]
export const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value||''
export const all=(n,p)=>[...(p(n)?[n]:[]),...children(n).flatMap(x=>all(x,p))]
export function text(n){if(n.nodeName==='#text')return n.value;const value=children(n).map(text).join(' ');return /^(?:h[1-6]|p|div|section|article|li|ul|ol|dt|dd|td|th|tr|table|label|summary|button|select|option|br)$/.test(n.tagName)?' '+value+' ':value}
const excluded=new Set(['script','style','nav','footer','noscript','svg','input','textarea'])
function skip(n){return excluded.has(n.tagName)||attr(n,'aria-hidden')==='true'||n.attrs?.some(a=>a.name==='hidden')}
export function clean(n){if(skip(n))return null;const copy={...n,childNodes:children(n).map(clean).filter(Boolean)};for(const child of copy.childNodes)child.parentNode=copy;return copy}
function render(n){
 if(n.nodeName==='#text')return n.value.replace(/\s+/g,' ').replace(/([\\`*_#>\[\]])/g,'\\$1')
 const tag=n.tagName,inside=children(n).map(render).join(' ')
 if(/^h[1-6]$/.test(tag))return '\n\n'+'#'.repeat(Number(tag[1]))+' '+inside.trim().replace(/\s+/g,' ')+'\n\n'
 if(tag==='a'){const href=attr(n,'href');if(!href||!inside.trim())return inside;const url=new URL(href,base).href;if(/\n\s*#{1,6} /.test(inside))return inside.replace(/^(\s*#{1,6} )(.+)$/gm,(_,h,t)=>h+'['+t.trim()+']('+url+')');return `[${inside.trim()}](${url})`}
 if(tag==='img'){const alt=attr(n,'alt');return alt?`\n\n![${alt}](${new URL(attr(n,'src'),base).href})\n\n`:''}
 if(tag==='br')return '\n'
 if(tag==='li')return '\n'+(n.parentNode?.tagName==='ol'?`${children(n.parentNode).filter(x=>x.tagName==='li').indexOf(n)+1}. `:'- ')+inside.trim()+'\n'
 if(tag==='tr')return '\n| '+children(n).filter(x=>['th','td'].includes(x.tagName)).map(x=>render(x).trim().replaceAll('|','\\|')).join(' | ')+' |'
 if(tag==='table'){const rows=children(n).flatMap(x=>x.tagName==='tr'?[x]:children(x).filter(y=>y.tagName==='tr'));if(!rows.length)return inside;return '\n\n'+render(rows[0])+'\n| '+children(rows[0]).filter(x=>['th','td'].includes(x.tagName)).map(()=>'---').join(' | ')+' |'+rows.slice(1).map(render).join('')+'\n\n'}
 if(['p','section','article','div','ul','ol','dl','dt','dd','details','summary','figure','figcaption','label','fieldset','legend'].includes(tag))return '\n\n'+inside.trim()+'\n\n'
 if(tag==='strong'||tag==='b')return '**'+inside+'**'
 return inside
}
export function markdown(html){const doc=parse(html),main=all(doc,n=>n.tagName==='main')[0];assert(main,'Missing main');const cleaned=clean(main);return {doc,main:cleaned,body:render(cleaned).replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()}}
export function parity(main,body){
 // Compare all visible words, not just selected financial facts. Markdown control characters do not count.
 const normal=s=>s.normalize('NFKC').replace(/\\([\\`*_\[\]])/g,'$1').replace(/[^\p{L}\p{N}%$@+]+/gu,' ').trim().split(/\s+/)
 const visible=text(main),withoutLinks=body.replace(/!\[(?:\\.|[^\]])*\]\([^)]*\)/g,'').replace(/\]\([^)]*\)/g,']').replace(/^\s*(?:\d+\. |[-#| ]+)/gm,'')
 // Extract exact headings and value tokens independently, preserving repeats and order.
 const headings=all(main,n=>/^h[1-6]$/.test(n.tagName)).map(n=>normal(text(n)).join(' '))
 const mdHeadings=[...body.matchAll(/^\s*(?:(?:\d+\.|-) )?#{1,6} (.+)$/gm)].map(x=>normal(x[1].replace(/\[([^\]]*)\]\([^)]*\)/g,'$1')).join(' '))
 assert.deepEqual(mdHeadings,headings,'Heading mismatch')
 const facts=s=>[...s.matchAll(/\$[\d,]+(?:\.\d+)?|\d+(?:\.\d+)?%|[\w.+-]+@[\w.-]+\.[a-z]{2,}|\b20\d{2}(?:-\d{2}-\d{2})?\b|\b0[23478][\d ()-]{7,}\d\b/gi)].map(x=>normal(x[0]).join(' '))
 assert.deepEqual(facts(withoutLinks),facts(visible),'Price, percentage, contact or date mismatch')
 const sourceWords=normal(visible),mdWords=normal(withoutLinks)
 // Every source word must remain in order; Markdown adds list numbers/table separators only.
 let cursor=0;for(const word of sourceWords){while(cursor<mdWords.length&&mdWords[cursor]!==word)cursor++;assert(cursor<mdWords.length,`Missing visible word: ${word}`);cursor++}
}
if(process.argv[1]===new URL(import.meta.url).pathname){
 const sitemap=fs.readFileSync('.next/server/app/sitemap.xml.body','utf8')
 const entries=[...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(x=>({url:x[1].match(/<loc>(.*?)<\/loc>/)?.[1],date:x[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1]}))
 const dir='public/_agent-content';fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true})
 const registry={},report=[]
 const probe=net.createServer();await new Promise(resolve=>probe.listen(0,'127.0.0.1',resolve));const port=probe.address().port;await new Promise(resolve=>probe.close(resolve))
 const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port',String(port)],{stdio:'ignore',env:{...process.env,VERCEL_ENV:'preview'}})
 try {
 let ready=false;for(let i=0;i<120;i++){try{const r=await fetch(`http://127.0.0.1:${port}/sitemap.xml`);if(r.ok){ready=true;break}}catch{}await new Promise(resolve=>setTimeout(resolve,250))}assert(ready,'Isolated build server did not start')
 for(const entry of entries){
  const pathname=new URL(entry.url).pathname,filename=pathname==='/'?'index':pathname.slice(1)
  const file=path.join('.next/server/app',filename+'.html');
  const html=fs.existsSync(file)?fs.readFileSync(file,'utf8'):await (async()=>{const r=await fetch(`http://127.0.0.1:${port}${pathname}`,{headers:{Accept:'text/html'}});assert(r.ok,`Local capture failed: ${pathname}`);return r.text()})(),{doc,main,body}=markdown(html)
  if(all(doc,n=>n.tagName==='meta'&&attr(n,'name')==='robots').some(n=>/noindex/.test(attr(n,'content'))))continue
  const title=text(all(doc,n=>n.tagName==='title')[0]||{}),canonical=attr(all(doc,n=>n.tagName==='link'&&attr(n,'rel')==='canonical')[0]||{},'href')
  assert(canonical.replace(/\/$/,'')===entry.url.replace(/\/$/,''),`Canonical mismatch: ${pathname}`)
  assert(entry.date,`Missing truthful lastmod: ${pathname}`)
  assert(all(doc,n=>n.tagName==='link'&&attr(n,'rel')==='alternate'&&attr(n,'type')==='text/markdown').length,`Missing HTML Markdown alternate: ${pathname}`)
  try {parity(main,body)} catch(error) { console.error(`Parity failed: ${pathname}`);fs.writeFileSync("/tmp/yos-w3-parity.md",body);throw error }
  const target=path.join(dir,filename+'.md');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,`Title: ${title}\nCanonical: ${canonical}\nLast updated: ${entry.date.slice(0,10)}\nPublished by Your Office Space.\n\n${body}\n`)
  registry[pathname]={markdown:pathname==='/'?'/index.md':pathname+'.md',title,summary:text(all(main,n=>n.tagName==='p'&&text(n).trim().length>80&&text(n).trim().length<400)[0]||{}).trim().replace(/\s+/g,' '),contentSha256:createHash('sha256').update(body).digest('hex'),description:attr(all(doc,n=>n.tagName==='meta'&&attr(n,'name')==='description')[0]||{},'content'),date:entry.date};report.push({path:pathname,parity:'passed'})
 }
 const previous=fs.existsSync('src/lib/agent-pages.generated.json')?JSON.parse(fs.readFileSync('src/lib/agent-pages.generated.json','utf8')):{}
 if(process.argv.includes('--check-registry'))assert.deepEqual(registry,previous,'Build changed page registry; rerun generation before final build')
 fs.writeFileSync('src/lib/agent-pages.generated.json',JSON.stringify(registry,null,2)+'\n')
 fs.mkdirSync('docs/website',{recursive:true});fs.writeFileSync('docs/website/W3_PARITY_RESULTS.json',JSON.stringify(report,null,2)+'\n')
 console.log(`Markdown parity passed for ${report.length} sitemap pages`)
 } finally {server.kill();await new Promise(resolve=>server.once('exit',resolve))}
}
