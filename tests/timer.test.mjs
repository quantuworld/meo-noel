import { chromium, webkit, devices } from 'playwright'
import { setTimeout as wait } from 'node:timers/promises'

const BASE = process.env.BASE || 'http://127.0.0.1:8765/index.html'
const HIDE_MS = Number(process.env.HIDE_MS || 180000)
const iPhone = devices['iPhone 13']

const results = []
function rec(name, pass, detail = '') {
  results.push({ name, pass: !!pass, detail: String(detail || '') })
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`)
}

async function withPage(browserType, fn) {
  const browser = await browserType.launch({ headless: true })
  const page = await (await browser.newContext({ ...iPhone })).newPage()
  const errors = []
  page.on('pageerror', e => errors.push(String(e)))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  try {
    await fn(page, errors)
  } catch (e) {
    rec('timer test completed', false, e.stack || e)
  } finally {
    await browser.close()
  }
}

async function measureClock(browserType, label) {
  await withPage(browserType, async (page, errors) => {
    await page.goto(BASE)
    await page.tap('#start')
    await wait(200)
    const t0 = await page.evaluate(() => time)
    const wall0 = Date.now()
    await wait(3000)
    const t1 = await page.evaluate(() => time)
    const wall = (Date.now() - wall0) / 1000
    const game = t0 - t1
    const ratio = game / wall
    rec(`${label} round timer tracks real elapsed time`, ratio > 0.9 && ratio < 1.1, JSON.stringify({ wall: +wall.toFixed(3), game: +game.toFixed(3), ratio: +ratio.toFixed(3) }))
    rec(`${label} no console errors during clock check`, errors.length === 0, errors.join(' | '))
  })
}

async function hideForMinutes(browserType, label) {
  await withPage(browserType, async (page, errors) => {
    await page.goto(BASE)
    await page.tap('#start')
    await wait(400)
    const before = await page.evaluate(() => ({ mode, time }))
    rec(`${label} round is playing before hide`, before.mode === 'play' && before.time < 45, JSON.stringify(before))

    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true })
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' })
      document.dispatchEvent(new Event('visibilitychange'))
      window.dispatchEvent(new Event('pagehide'))
    })
    const paused = await page.evaluate(() => ({ mode, time }))
    rec(`${label} hide auto-pauses the round`, paused.mode === 'pause', JSON.stringify(paused))

    await wait(HIDE_MS)

    const hidden = await page.evaluate(() => ({ mode, time }))
    rec(
      `${label} remaining time unchanged after hidden wait`,
      hidden.mode === 'pause' && Math.abs(hidden.time - paused.time) < 0.001,
      JSON.stringify({ beforeHide: paused, afterWait: hidden, hideMs: HIDE_MS })
    )

    // Returning must not apply the hidden minutes as one giant frame.
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => false })
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' })
      document.dispatchEvent(new Event('visibilitychange'))
      window.dispatchEvent(new Event('pageshow'))
    })
    await wait(300)
    const shown = await page.evaluate(() => ({ mode, time }))
    rec(
      `${label} return from hide keeps remaining time`,
      shown.mode === 'pause' && Math.abs(shown.time - paused.time) < 0.001,
      JSON.stringify(shown)
    )
    rec(`${label} no console errors during hide test`, errors.length === 0, errors.join(' | '))
  })
}

await measureClock(chromium, 'chromium')
await measureClock(webkit, 'webkit')
await Promise.all([
  hideForMinutes(chromium, 'chromium'),
  hideForMinutes(webkit, 'webkit'),
])

const pass = results.filter(r => r.pass).length
const fail = results.filter(r => !r.pass).length
console.log(`\n==== TIMER SUMMARY total=${results.length} pass=${pass} fail=${fail} ====`)
for (const f of results.filter(r => !r.pass)) console.log(`FAIL ${f.name} — ${f.detail}`)
process.exit(fail ? 1 : 0)
