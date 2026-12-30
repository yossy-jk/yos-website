import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import ts from 'typescript'
const policyCode = readFileSync('src/lib/audience-policy.ts', 'utf8')
function moduleFrom(source, context = {}, require = () => ({})) {
  const exports = {}
  runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, { exports, require, URL, Date, ...context })
  return exports
}
const policy = moduleFrom(policyCode)
const landing = 'https://www.yourofficespace.au/furniture/newcastle-maitland'
const google = landing + '?gclid=synthetic_test_click_12345'
const meta = landing + '?utm_source=meta&utm_medium=paid_social&utm_campaign=furniture_2027'
function fixture(href, choices = { google: false, meta: false }, production = true) {
  const scripts = [], commands = [], storage = new Map(), local = new Map()
  const location = new URL(href); let reloads = 0
  location.reload = () => { reloads++ }
  const window = { location, gtag: (...args) => commands.push(args) }
  const document = { referrer: '', createElement: () => ({}), head: { appendChild: script => scripts.push(script) } }
  const store = map => ({ getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value), removeItem: key => map.delete(key) })
  const deps = {
    './advertising-preferences': { currentAdvertisingChoices: () => choices, subscribeAdvertisingConsent: () => () => {} },
    './analytics': { analyticsAllowed: () => false, productionMeasurementOrigin: () => production, publicAnalyticsPath: path => path.startsWith('/api') || path.startsWith('/dashboard') ? undefined : path },
    '@/components/GoogleAnalytics': { ensureGoogleRuntime: permission => commands.push(['runtime', permission]) },
    './audience-policy': policy,
  }
  const runtime = moduleFrom(readFileSync('src/lib/audience-runtime.ts', 'utf8'), { window, location, document, sessionStorage: store(storage), localStorage: store(local) }, name => { assert.ok(deps[name], name); return deps[name] })
  return { runtime, window, document, commands, scripts, storage, local, choices, get reloads() { return reloads } }
}
test('only exact campaign entries qualify; arbitrary queries, personal fields, fragments and lookalike domains fail closed', () => {
  assert.equal(policy.audienceEntrySource(google), 'google')
  assert.equal(policy.audienceEntrySource(meta), 'meta')
  for (const href of [landing, meta + '&email=test@example.invalid', meta + '#private', google + '&project=searching', google + '&gclid=second_click', 'https://yourofficespace.au.evil.invalid/furniture/newcastle-maitland?gclid=synthetic_test_click_12345', meta.replace('furniture_2027', 'other')]) assert.equal(policy.audienceEntrySource(href), null, href)
})
test('visit records contain no click ID or raw URL and reject invalid, expired and future state', () => {
  const at = Date.now()
  const raw = JSON.stringify({ version: 1, source: 'meta', at, sent: true, email: 'discard@example.invalid' })
  assert.deepEqual(Object.keys(policy.readAudienceVisit(raw)).sort(), ['at', 'sent', 'source', 'version'])
  assert.equal(policy.readAudienceVisit(raw, at + policy.AUDIENCE_VISIT_MS), null)
  assert.equal(policy.readAudienceVisit(raw, at - 1), null)
  assert.equal(policy.readAudienceVisit('invalid'), null)
})
test('no consent, wrong provider consent, organic visits and previews load no advertising code or markers', () => {
  for (const f of [fixture(google), fixture(meta, { google: true, meta: false }), fixture(landing, { google: true, meta: true }), fixture(meta, { google: true, meta: true }, false)]) {
    f.runtime.syncAudienceMembership()
    assert.equal(f.scripts.length, 0); assert.equal(f.commands.length, 0); assert.equal(f.storage.size, 0)
  }
})
test('Google-only visit queues one remarketing-only membership, with no lead, revenue or personalisation of analytics', () => {
  const f = fixture(google, { google: true, meta: false })
  f.runtime.syncAudienceMembership(); f.runtime.syncAudienceMembership()
  assert.deepEqual(f.commands[0], ['runtime', 'denied'])
  const events = f.commands.filter(command => command[0] === 'event')
  assert.equal(events.length, 1)
  assert.equal(events[0][2].send_to, 'AW-17900242122/oTTjCI-bhtgdEMqJwNdC')
  assert.equal(events[0][2].aw_remarketing_only, true)
  assert.equal(events[0][2].page_location, landing)
  assert.equal(events[0][2].value, undefined)
  assert.equal(events[0][2].currency, undefined)
  assert.equal(f.scripts.length, 0)
  assert.ok(![...f.storage.values()].join('').includes('synthetic_test_click'))
})
test('Meta-only visit uses only its verified dataset once and disables automatic configuration before init', () => {
  const f = fixture(meta, { google: false, meta: true })
  f.runtime.syncAudienceMembership(); f.runtime.syncAudienceMembership()
  assert.equal(f.commands.length, 0)
  assert.equal(f.scripts.length, 1)
  assert.equal(f.scripts[0].src, 'https://connect.facebook.net/en_US/fbevents.js')
  const queue = f.window.fbq.queue
  assert.deepEqual([...queue[0]], ['consent', 'grant'], 'A revoked native queue must not block its later grant and page view')
  assert.equal(queue.some(command => command[0] === 'consent' && command[1] === 'revoke'), false)
  assert.equal(queue.filter(command => command[0] === 'trackSingle').length, 1)
  assert.equal(queue.find(command => command[0] === 'trackSingle')[1], '2106158563431119')
  assert.ok(queue.findIndex(command => command[0] === 'set') < queue.findIndex(command => command[0] === 'init'))
  assert.equal(queue.find(command => command[0] === 'set')[2], false)
})
test('Meta rejects query-bearing referrers; accepted enquiries and rejected delivery paths cannot manufacture audience conversions', () => {
  const f = fixture(meta, { google: false, meta: true })
  f.document.referrer = 'https://www.yourofficespace.au/contact?email=test@example.invalid'
  f.runtime.syncAudienceMembership(); assert.equal(f.scripts.length, 0)
  f.document.referrer = ''
  f.runtime.markAcceptedFurnitureEnquiry(); f.runtime.syncAudienceMembership()
  assert.equal(f.scripts.length, 0); assert.equal(f.commands.length, 0)
  assert.equal(f.storage.size, 0)
  assert.equal([...f.local.values()][0], '1')
})
test('withdrawal revokes the active provider, removes the visit marker and reloads instead of leaving its SDK running', () => {
  for (const [href, source] of [[google, 'google'], [meta, 'meta']]) {
    const choices = { google: source === 'google', meta: source === 'meta' }
    const f = fixture(href, choices); f.runtime.syncAudienceMembership()
    choices[source] = false; f.runtime.syncAudienceMembership()
    assert.equal(f.reloads, 1); assert.equal(f.storage.size, 0)
    if (source === 'meta') assert.equal(f.window.fbq.queue.at(-1)[1], 'revoke')
    else assert.equal(f.commands.at(-1)[2].ad_storage, 'denied')
  }
})
test('Meta download completion rechecks withdrawal before releasing native consent', () => {
  const choices = { google: false, meta: true }
  const f = fixture(meta, choices)
  f.runtime.syncAudienceMembership()
  f.scripts[0].onload()
  assert.equal(f.window.fbq.queue.at(-1)[1], 'grant')
  choices.meta = false
  f.scripts[0].onload()
  assert.equal(f.window.fbq.queue.at(-1)[1], 'revoke')
})


test('Google aggregate ad parameters qualify only with a valid click context and cannot cross into Meta', () => {
  const aggregate = '&gad_source=1&gad_campaignid=24685116907'
  assert.equal(policy.audienceEntrySource(google + aggregate), 'google')
  assert.equal(policy.audienceEntrySource(google.replace('gclid=', 'gbraid=') + aggregate), 'google')
  for (const suffix of ['&gad_source=email@example.invalid', '&gad_campaignid=private_project', '&gad_source=', '&gad_campaignid=123456789012345678901', '&gad_source=1&gad_source=2']) {
    assert.equal(policy.audienceEntrySource(google + suffix), null)
  }
  assert.equal(policy.audienceEntrySource(landing + '?gad_source=1&gad_campaignid=24685116907'), null)
  assert.equal(policy.audienceEntrySource(meta + aggregate), null)
})
