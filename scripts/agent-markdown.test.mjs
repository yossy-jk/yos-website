import test from 'node:test'
import assert from 'node:assert/strict'
import {markdown,parity} from './agent-markdown.mjs'
import fs from 'node:fs'
const {prefersMarkdown}=await import('../src/lib/markdown-negotiation.ts')
test('explicit Accept quality negotiation, never user-agent based',()=>{
 for(const input of [null,'*/*','text/html','text/markdown;q=0','text/html,text/markdown;q=0.5','text/markdown;q=0.4,*/*;q=0.8','text/markdown;q=garbage'])assert.equal(prefersMarkdown(input),false,input)
 for(const input of ['text/markdown','text/html;q=0.5,text/markdown','text/html,text/markdown','text/markdown;q=0.5,text/html;q=0.5'])assert.equal(prefersMarkdown(input),true,input)
})
test('conversion retains nested headings, table facts, links, FAQs and list order',()=>{
 const {main,body}=markdown('<main><h1>Office plan</h1><a href="/furniture"><h2>Furniture</h2><p>Plan your space</p></a><ol><li>Brief</li><li>Measure</li></ol><table><tr><th>Item</th><th>Fee</th></tr><tr><td>Plan</td><td>$550</td></tr></table><details><summary>What is included?</summary><p>Phone (02) 4092 0733. Email hello@yourofficespace.au. 20% in 2026.</p></details><nav>Ignore menu</nav></main>')
 parity(main,body);assert.match(body,/1\. Brief/);assert.match(body,/2\. Measure/);assert.match(body,/\| Plan \| \$550 \|/);assert.doesNotMatch(body,/Ignore menu/)
 assert.throws(()=>parity(main,body.replace('$550','$650')))
 assert.throws(()=>parity(main,body.replace('What is included?','Different question?')))
})
test('all named bot groups repeat API exclusion',()=>{
 const content=fs.readFileSync('public/robots.txt','utf8')
 for(const part of content.split('User-agent:').slice(1)){assert.match(part,/Allow: \//);assert.match(part,/Disallow: \/api\//)}
})
