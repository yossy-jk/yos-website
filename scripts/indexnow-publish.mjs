// Explicit release step only. Preview builds never notify search engines.
import { readFile } from 'node:fs/promises';
const origin = 'https://www.yourofficespace.au';
const key = (await readFile(new URL('../public/indexnow-key.txt', import.meta.url), 'utf8')).trim();
const args = process.argv.slice(2);
const submit = args.includes('--submit');
const paths = args.filter(arg => arg !== '--submit');
if (!paths.length) throw new Error('Supply only the public paths changed by this release.');
if (submit && (process.env.VERCEL_ENV !== 'production' || process.env.INDEXNOW_ENABLED !== 'true')) throw new Error('Submission requires an explicitly enabled production release.');
const sitemap = await fetch(`${origin}/sitemap.xml`).then(r => { if (!r.ok) throw new Error('Live sitemap unavailable'); return r.text(); });
const known = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
const urlList = [...new Set(paths.map(path => {
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('?') || path.includes('#')) throw new Error('Use canonical public paths without queries or fragments.');
  const url = new URL(path, origin);
  if (url.origin !== origin || !known.has(url.href)) throw new Error('Path must be in the live public sitemap.');
  return url.href;
}))];
const payload = { host: new URL(origin).hostname, key, keyLocation: `${origin}/indexnow-key.txt`, urlList };
if (!submit) { console.log(JSON.stringify({ mode: 'dry-run, no submission', ...payload }, null, 2)); }
else {
  const verification = await fetch(payload.keyLocation, { redirect: 'error' });
  if (!verification.ok || (await verification.text()).trim() !== key) throw new Error('Live key file has not been deployed or does not match.');
  const response = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(payload) });
  if (![200,202].includes(response.status)) throw new Error(`IndexNow returned ${response.status}; do not retry automatically.`);
  console.log(`IndexNow received ${urlList.length} changed URLs (${response.status}). Receipt is not indexing or ranking approval.`);
}
