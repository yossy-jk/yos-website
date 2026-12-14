import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const key = readFileSync(new URL('../public/indexnow-key.txt', import.meta.url),'utf8').trim();
function run(args, env={}, matchKey=true) {
  const mock = `globalThis.fetch=async(url,options={})=>{if(options.method==='POST')return new Response('',{status:202});if(String(url).endsWith('sitemap.xml'))return new Response('<urlset><url><loc>https://www.yourofficespace.au/furniture</loc></url></urlset>');return new Response(${JSON.stringify(matchKey?key:'wrong-key')});};`;
  return spawnSync(process.execPath,['--import',`data:text/javascript,${encodeURIComponent(mock)}`,'scripts/indexnow-publish.mjs',...args],{cwd:new URL('..',import.meta.url),env:{...process.env,VERCEL_ENV:'preview',INDEXNOW_ENABLED:'',...env},encoding:'utf8'});
}
test('preview cannot submit even with opt-in set',()=>{
  const r=run(['/furniture','--submit'],{INDEXNOW_ENABLED:'true'});assert.notEqual(r.status,0);assert.match(r.stderr,/explicitly enabled production/);
});
test('dry-run reports only approved sitemap URLs without submission',()=>{
  const r=run(['/furniture']);assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/dry-run, no submission/);
});
test('other hosts, private paths and query data are rejected',()=>{
  for(const path of ['//example.com','/api/private','/furniture?email=test','/furniture#secret','/../dashboard'])assert.notEqual(run([path]).status,0,path);
});
test('enabled release still verifies the deployed key',()=>{
  const env={VERCEL_ENV:'production',INDEXNOW_ENABLED:'true'};
  assert.notEqual(run(['/furniture','--submit'],env,false).status,0);
  const r=run(['/furniture','--submit'],env);assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/Receipt is not indexing/);
});
