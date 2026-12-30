import assert from 'node:assert/strict'

// Form/navigation QA uses a visitor who explicitly closes the first-visit notice.
// First-visit and consent interactions have their own regression checks.
export async function dismissPrivacyNotice(page) {
  if (!['127.0.0.1', 'localhost'].includes(new URL(page.url()).hostname)) return false
  // Respect the active modal and its inert background; do not click through it.
  if (await page.$('[aria-modal="true"]')) return false
  let close
  try { close = await page.waitForSelector('button[aria-label="Close privacy notice without allowing advertising"]', { visible: true, timeout: 1000 }) }
  catch (error) { if (error.name === 'TimeoutError') return false; throw error }
  const readAdvertising = () => { try { return localStorage.getItem('yos_advertising_choices_v1') } catch { return null } }
  const before = await page.evaluate(readAdvertising)
  // The homepage guide can open while the notice selector is resolving.
  // Never click through its newly inert background or wait for a blocked click.
  if (await page.$('[aria-modal="true"]')) return false
  await close.click()
  await page.waitForFunction(() => !document.querySelector('#privacy-entry-heading') || Boolean(document.querySelector('[aria-modal="true"]')))
  if (await page.$('#privacy-entry-heading')) return false
  assert.equal(await page.evaluate(readAdvertising), before, 'Closing the notice must not grant advertising permission')
  return true
}
