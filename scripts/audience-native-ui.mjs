// Isolated native-library QA. YOS requests are served from a local build and all measurement
// endpoints are intercepted. No test lead, membership or page-view request reaches a provider.
import assert from 'node:assert/strict'
import puppeteer from 'puppeteer'
import { existsSync } from 'node:fs'
const base = process.env.AUDIENCE_QA_BASE || 'http://127.0.0.1:3128'
const origin = 'https://www.yourofficespace.au'
const executablePath = [process.env.PUPPETEER_EXECUTABLE_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean).find(path => existsSync(path))
const browser = await puppeteer.launch({ headless: true, executablePath, args: ['--no-sandbox'] })
const results = []
try {
  for (const source of ['none', 'google', 'meta', 'gpc', 'withdraw']) {
    const context = await browser.createBrowserContext()
    const page = await context.newPage()
    // Representative regular-browser UA for isolated SDK QA; measurement remains blocked.
    // Meta intentionally suppresses the default HeadlessChrome test UA.
    await page.setUserAgent((await browser.userAgent()).replace('HeadlessChrome/', 'Chrome/'))
    const requests = [], errors = []
    await page.evaluateOnNewDocument((source) => {
      localStorage.setItem('yos_analytics_consent', 'declined')
      localStorage.setItem('yos_privacy_notice_v1', JSON.stringify({ version: 1, seenAt: Date.now() }))
      if (source !== 'none' && !localStorage.getItem('yos_advertising_choices_v1')) localStorage.setItem('yos_advertising_choices_v1', JSON.stringify({ version: 1, savedAt: Date.now(), google: source === 'google', meta: ['meta', 'gpc', 'withdraw'].includes(source) }))
      if (source === 'gpc') Object.defineProperty(navigator, 'globalPrivacyControl', { get: () => true })
    }, source)
    page.on('pageerror', e => errors.push(e.message))
    page.on('console', msg => { if (msg.type() === 'error' && /Content Security Policy/.test(msg.text())) errors.push(msg.text()) })
    await page.setRequestInterception(true)
    page.on('request', async request => {
      const url = new URL(request.url())
      try {
        if (url.origin === origin) {
          if (request.method() !== 'GET') return request.abort()
          const response = await fetch(base + url.pathname + url.search)
          const headers = Object.fromEntries(response.headers)
          delete headers['content-encoding']; delete headers['content-length']; delete headers['transfer-encoding']
          return request.respond({ status: response.status, headers, body: Buffer.from(await response.arrayBuffer()) })
        }
        if (request.resourceType() === 'script' && ['www.googletagmanager.com', 'www.google-analytics.com', 'connect.facebook.net'].includes(url.hostname)) {
          const response = await fetch(request.url())
          return request.respond({ status: response.status, contentType: 'text/javascript', body: await response.text() })
        }
        if (/google|doubleclick|facebook|fbcdn/.test(url.hostname)) requests.push({ host: url.hostname, path: url.pathname, parameters: { ...Object.fromEntries(url.searchParams), ...Object.fromEntries(new URLSearchParams(request.postData() || '')) } })
        return request.abort()
      } catch (error) { console.error(JSON.stringify({ source, requestHost: url.hostname, error: error.message })); return request.abort() }
    })
    const query = source === 'google' ? '?gclid=synthetic_test_click_12345&gad_source=1&gad_campaignid=24685116907' : '?utm_source=meta&utm_medium=paid_social&utm_campaign=furniture_2027'
    await page.goto(origin + '/furniture/newcastle-maitland' + query, { waitUntil: 'domcontentloaded', timeout: 180000 })
    if (!['none', 'gpc'].includes(source)) await page.waitForFunction((source) => document.querySelector(source === 'google' ? 'script[src*="gtm.js"]' : 'script[src*="fbevents.js"]'), { timeout: 120000 }, source)
    const emissionDeadline = Date.now() + 120000
    while (!['none', 'gpc'].includes(source) && Date.now() < emissionDeadline && !requests.some(r => source === 'google' ? /17900242122/.test(r.path) : r.host === 'www.facebook.com' && r.path.startsWith('/tr') && r.parameters.ev === 'PageView')) await new Promise(resolve => setTimeout(resolve, 250))
    await new Promise(resolve => setTimeout(resolve, 1000))
    const state = await page.evaluate(() => ({ href: location.href, consent: localStorage.getItem('yos_advertising_choices_v1'), scripts: [...document.scripts].map(s => s.src).filter(Boolean), body: document.body.innerText.slice(-300), marker: sessionStorage.getItem('yos_consented_ad_visit_v1'), google: [...document.scripts].filter(script => script.src.includes('gtm.js')).length, meta: [...document.scripts].filter(script => script.src.includes('fbevents.js')).length }))
    console.error(JSON.stringify({source, googleScripts: state.google, metaScripts: state.meta, errorCount: errors.length, requests: requests.map(r => ({host:r.host,path:r.path,event:r.parameters.ev}))}))
    if (['none', 'gpc'].includes(source)) { assert.equal(state.google, 0); assert.equal(state.meta, 0); assert.equal(state.marker, null) }
    else if (source === 'google') { assert.equal(state.google, 1); assert.equal(state.meta, 0); assert.ok(requests.some(r => /17900242122/.test(r.path)), 'Native Google Ads membership request must be emitted') }
    else { assert.equal(state.meta, 1); assert.equal(state.google, 0); assert.ok(requests.some(r => r.host === 'www.facebook.com' && r.path.startsWith('/tr') && r.parameters.id === '2106158563431119' && r.parameters.ev === 'PageView'), 'Native Meta page-view request must be emitted') }
    assert.equal(requests.filter(r => /google-analytics.com/.test(r.host) && r.path.includes('collect')).length, 0, 'Ads permission must not override analytics opt-out')
    if (source === 'withdraw') {
      const before = requests.filter(r => r.path.startsWith('/tr')).length
      await page.click('button::-p-text(Privacy settings)')
      const boxes = await page.$$('section[aria-labelledby="advertising-choices-heading"] input')
      await Promise.all([page.waitForNavigation({waitUntil:'networkidle2'}), boxes[1].click()])
      await new Promise(resolve => setTimeout(resolve, 1000))
      assert.equal(await page.evaluate(() => document.querySelectorAll('script[src*="fbevents.js"]').length), 0)
      assert.equal(requests.filter(r => r.path.startsWith('/tr')).length, before)
    }
    assert.deepEqual(errors, [])
    results.push({ source, state, interceptedMeasurementRequests: requests.map(r => ({ host: r.host, path: r.path })) })
    await context.close()
  }
  console.log(JSON.stringify({ synthetic: true, providerMeasurementBlocked: true, results }, null, 2))
} finally { await browser.close() }
