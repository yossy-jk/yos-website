#!/usr/bin/env node

import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import puppeteer from 'puppeteer'

const host = '127.0.0.1'
const port = process.env.RESPONSIVE_PORT || '3101'
const configuredBaseUrl = process.env.RESPONSIVE_BASE_URL
const baseUrl = configuredBaseUrl || `http://${host}:${port}`
const widths = [320, 390, 768, 820, 1024, 1280, 1440]
const headlessScrollbarTolerance = 8
const routes = ['/', '/tenant-rep', '/office-fitout', '/business-communications-newcastle', '/furniture', '/cleaning', '/about', '/contact', '/resources', '/resources/fitout-estimator', '/flourish', '/flourish/office-plant-hire-newcastle', '/flourish/office-electrical-test-and-tag', '/flourish/office-fire-compliance', '/flourish/office-first-aid-compliance']
const executablePath = [
  process.env.PUPPETEER_EXECUTABLE_PATH,
  process.env.CHROME_PATH,
  '/opt/homebrew/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean).find(existsSync)
let server

async function waitForServer(url, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, { redirect: 'manual' })
      if (response.status < 500) return
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 250))
  }
  throw new Error(`Timed out waiting for ${url}`)
}

try {
  if (!configuredBaseUrl) {
    server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', host, '--port', port], { stdio: ['ignore', 'pipe', 'pipe'] })
    server.stderr.on('data', chunk => process.stderr.write(chunk))
    await waitForServer(baseUrl)
  }

  const browser = await puppeteer.launch({ headless: true, ...(executablePath ? { executablePath } : {}), args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'] })
  const failures = []
  try {
    for (const route of routes) {
      for (const width of widths) {
        const page = await browser.newPage()
        await page.evaluateOnNewDocument(() => sessionStorage.setItem('yos-service-guide-dismissed', '1'))
        await page.setViewport({ width, height: 900, deviceScaleFactor: 1 })
        try {
          const response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle2', timeout: 30_000 })
          if (!response || response.status() >= 400) throw new Error(`HTTP ${response?.status() ?? 'unknown'}`)
          await page.evaluate(() => document.fonts.ready)
          const result = await page.evaluate(() => ({
            viewport: window.innerWidth,
            layoutViewport: document.documentElement.clientWidth,
            pageWidth: document.documentElement.scrollWidth,
            h1Count: document.querySelectorAll('h1').length,
            logoLoaded: [...document.images].some(image => image.alt === 'Your Office Space' && image.complete && image.naturalWidth > 0),
            brokenImages: [...document.images].filter(image => image.complete && image.naturalWidth === 0).map(image => image.currentSrc || image.src),
            clippedElements: [...document.querySelectorAll('main *')].filter(element => {
              const style = getComputedStyle(element)
              if (style.display === 'none' || style.visibility === 'hidden' || style.position === 'fixed') return false
              const rect = element.getBoundingClientRect()
              return rect.width > 0 && (rect.left < -1 || rect.right > document.documentElement.clientWidth + 1)
            }).slice(0, 10).map(element => `${element.tagName.toLowerCase()}.${String(element.className).split(' ').slice(0, 2).join('.')}`),
            overlappingServiceCards: [...document.querySelectorAll('.home-service-card')].filter(card => {
              const bounds = card.getBoundingClientRect()
              const number = card.querySelector('.home-service-number')?.getBoundingClientRect()
              const label = card.querySelector('.home-service-label')?.getBoundingClientRect()
              const copy = card.querySelector('.home-service-content')?.getBoundingClientRect()
              return number && label && copy && (label.top < number.bottom || copy.bottom > bounds.bottom + 1 || label.top < bounds.top)
            }).map(card => card.textContent.trim().slice(0, 40)),
            homeServiceColumns: (() => {
              const grid = document.querySelector('.home-service-grid')
              return grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length : null
            })(),
            top: window.scrollY,
          }))
          // Puppeteer's Linux Chrome can reserve a narrow vertical-scrollbar gutter
          // at the 768px breakpoint, making window.innerWidth smaller than the
          // requested viewport even when the page itself is not horizontally clipped.
          const reservedScrollbarGutter = Math.max(0, result.viewport - result.layoutViewport)
          const overflow = Math.max(0, result.pageWidth - result.viewport - reservedScrollbarGutter)
          const mobileServiceFailure = route === '/' && width <= 390 && result.homeServiceColumns !== 2
          if (overflow > headlessScrollbarTolerance || result.h1Count !== 1 || !result.logoLoaded || result.top !== 0 || result.brokenImages.length || result.clippedElements.length || result.overlappingServiceCards.length || mobileServiceFailure) {
            failures.push(`${route} @ ${width}px: overflow=${overflow}px, h1=${result.h1Count}, logo=${result.logoLoaded}, scrollY=${result.top}, brokenImages=${result.brokenImages.length}, clipped=${result.clippedElements.join('|') || 'none'}, serviceColumns=${result.homeServiceColumns ?? 'n/a'}, overlappingServices=${result.overlappingServiceCards.join('|') || 'none'}`)
          } else {
            console.log(`PASS ${route} @ ${width}px`)
          }
        } finally {
          await page.close()
        }
      }
    }
  } finally {
    await browser.close()
  }
  if (failures.length) throw new Error(`Responsive integrity failures:\n${failures.join('\n')}`)
  console.log(`Responsive integrity gate passed on ${routes.length * widths.length} route/viewport combinations.`)
} finally {
  if (server && !server.killed) server.kill('SIGTERM')
}
