import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import ts from 'typescript'

function fixture(origin = 'https://www.yourofficespace.au', consent = null, gpc = false) {
  const scripts = []
  const window = {
    dataLayer: [{ existing: 'preserved' }],
    location: { origin, pathname: '/furniture', search: '?email=fixture%40example.invalid&utm_source=tag_test' },
    navigator: { globalPrivacyControl: gpc },
  }
  const context = { window, document: { title: 'Furniture', createElement: () => ({}), head: { appendChild: script => scripts.push(script) } }, process: { env: {} }, URLSearchParams }
  function load(path, require) {
    const exports = {}
    const source = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
    runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, { ...context, exports, require })
    return exports
  }
  const analytics = load('src/lib/analytics.ts', () => ({ getAnalyticsConsent: () => consent }))
  const component = load('src/components/GoogleAnalytics.tsx', name => name === 'react' ? { useEffect: callback => callback() } : analytics)
  return { window, scripts, analytics, mount: component.default }
}

test('Google tag uses one requested loader, preserves the queue and sends one sanitised initial page view', () => {
  const f = fixture()
  f.mount(); f.mount()
  assert.equal(f.scripts.length, 1)
  assert.equal(f.scripts[0].src, 'https://www.googletagmanager.com/gtm.js?id=GTM-TQQ9MD23')
  assert.equal(f.scripts[0].async, true)
  assert.equal(f.window.dataLayer[0].existing, 'preserved')
  const events = f.window.dataLayer.slice(1).map(args => Array.from(args))
  assert.equal(events[0][0], 'consent')
  assert.equal(events[0][1], 'default')
  assert.equal(events[0][2].ad_storage, 'denied')
  assert.equal(events[0][2].ad_user_data, 'denied')
  assert.equal(events[0][2].ad_personalization, 'denied')
  assert.equal(events[1][0], 'js')
  assert.equal(events.filter(e => e[0] === 'config').length, 1)
  assert.equal(events.find(e => e[0] === 'config')[1], 'G-XMS2HEWJRH')
  assert.equal(events.find(e => e[0] === 'config')[2].send_page_view, false)
  assert.equal(events.filter(e => e[1] === 'page_view').length, 1)
  assert.equal(events.find(e => e[1] === 'page_view')[2].page_location, 'https://www.yourofficespace.au/furniture?utm_source=tag_test')
  f.analytics.trackConversion('generate_lead', { service: 'Furniture' })
  const last = Array.from(f.window.dataLayer.at(-1))
  assert.equal(last[1], 'generate_lead')
  assert.equal(last[2].service, 'Furniture')
  assert.equal(last[2].page_location, 'https://www.yourofficespace.au/furniture')
})

test('preview and local origins never load the Google tag', () => {
  for (const origin of ['http://localhost:3000', 'https://yos-preview.vercel.app']) {
    const f = fixture(origin); f.mount()
    assert.equal(f.scripts.length, 0)
    assert.equal(f.window.dataLayer.length, 1)
  }
})

test('the existing analytics permission and private-route gates remain restrictive', () => {
  for (const [choice, gpc] of [['declined', false], [null, true]]) {
    const f = fixture(undefined, choice, gpc)
    assert.equal(f.analytics.analyticsAllowed(), false)
    f.analytics.trackConversion('generate_lead')
    assert.equal(f.window.dataLayer.length, 1)
  }
  const f = fixture()
  for (const path of ['/dashboard', '/api/enquiry', '/tenant-rep/payment', '/tenant-rep/brief', '/checklist-unsubscribe']) assert.equal(f.analytics.publicAnalyticsPath(path), undefined)
})
