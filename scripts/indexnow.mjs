// Explicit post-production-deploy tool. Dry run by default. Never runs in the build.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const args=process.argv.slice(2),beforeFile=args.find(x=>x.startsWith('--before='))?.slice(9)
if(!beforeFile)throw Error('Pass --before=path/to/prior-agent-pages.json from the prior deployed release')
const before=JSON.parse(fs.readFileSync(beforeFile,'utf8')),after=JSON.parse(fs.readFileSync('src/lib/agent-pages.generated.json','utf8'))
const paths=[...new Set([...Object.keys(before),...Object.keys(after)])].filter(p=>JSON.stringify(before[p])!==JSON.stringify(after[p]))
if(paths.some(p=>!/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(p)))throw Error('Invalid content path')
const urls=paths.map(p=>'https://www.yourofficespace.au'+p)
console.log(JSON.stringify({mode:args.includes('--submit')?'submission-requested':'dry-run',urlList:urls},null,2))
if(args.includes('--submit')){
 const approved=args.find(x=>x.startsWith('--production-commit='))?.slice(20)
 const head=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()
 if(process.env.VERCEL_ENV!=='production'||!approved||approved!==head)throw Error('Requires confirmed production environment and exact deployed commit; no request sent')
 const {key}=JSON.parse(fs.readFileSync('scripts/indexnow-key.json','utf8'))
 if(urls.length){const result=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({host:'www.yourofficespace.au',key,keyLocation:`https://www.yourofficespace.au/${key}.txt`,urlList:urls})});if(![200,202].includes(result.status))throw Error(`IndexNow returned ${result.status}`);console.log(`IndexNow acknowledged ${result.status}; acknowledgement does not guarantee indexing`)}
}
