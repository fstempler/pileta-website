import { chromium } from 'playwright-core'
import { preview } from 'vite'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
mkdirSync('qa-output', { recursive: true })
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
})
try {
  const page = await browser.newPage({})
  const errors = []
  page.on('pageerror', (error) => errors.push(error))
  page.on('requestfailed', (r) =>
    console.log(r.url().slice(0, 55), r.failure()),
  )
  await page.goto(server.resolvedUrls.local[0], { waitUntil: 'networkidle' })
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((i) => (i.loading = 'eager'))
    await document.fonts.ready
  })
  assert(
    await page.evaluate(() =>
      ['Panchang', 'Roundo', 'DM Sans'].every((name) =>
        Array.from(document.fonts).some(
          (f) => f.family === name && f.status === 'loaded',
        ),
      ),
    ),
  )
  for (const width of [
    1440, 390, 1922, 320, 360, 375, 430, 740, 741, 768, 1024, 1241, 1280, 1366,
    1920,
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await page.waitForTimeout(300)
    const info = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      heights: Array.from(
        document.querySelectorAll('section,header,footer'),
      ).map((e) => e.offsetHeight),
      overflow: Array.from(document.querySelectorAll('h1,h2,h3,a,p'))
        .filter((e) => e.scrollWidth > e.clientWidth + 2 && e.clientWidth)
        .map((e) => e.innerText),
      broken: [...document.images]
        .filter((i) => !i.naturalWidth)
        .map((i) => i.src),
    }))
    console.log(width, info)
    assert.equal(info.width, width)
    assert.deepEqual(info.broken, [])
    assert.deepEqual(info.overflow, [])
    if ([1440, 390, 1922].includes(width))
      await page.screenshot({
        path: 'qa-output/site' + width + '.png',
        fullPage: true,
      })
  }
  await page.locator('header a').last().click()
  await page.waitForTimeout(1800)
  const nav = page.locator('header')
  const navBox = await nav.boundingBox()
  assert.equal(navBox.y, 0)
  assert(Math.abs((await page.locator('#contacto').boundingBox()).y - navBox.height) < 2)
  const fixed = page.locator('a > span').filter({ hasText: /^piletaestudio$/ })
  for (const width of [1920, 1440, 741]) {
    await page.setViewportSize({ width, height: 900 })
    await fixed.evaluate(el => el.scrollIntoView({ block: 'center' }))
    await page.waitForTimeout(350)
    for (const [label, address] of [
      ['Mail', 'hola@piletaestudio.com'],
      ['Instagram', '@piletaestudio'],
      ['LinkedIn', 'linkedin.com/company/piletaestudio'],
    ]) {
      await page.getByRole('link', { name: label, exact: true }).first().hover()
      const box = await fixed.boundingBox()
      assert(Math.abs(box.x + box.width / 2 - width / 2) < 1)
      assert.equal(await fixed.locator('..').textContent(), address)
      assert(await fixed.evaluate(el => Array.from(el.parentElement.children).every(child => {
        const rect = child.getBoundingClientRect()
        return rect.left >= 0 && rect.right <= innerWidth
      })))
    }
    await page.mouse.move(0, 0)
    assert.equal(await fixed.locator('..').textContent(), 'piletaestudio')
    assert.equal((await nav.boundingBox()).y, 0)
  }
  await page.getByRole('button', { name: 'Pausar galería' }).click()
  assert(
    await page.getByRole('button', { name: 'Reproducir galería' }).isVisible(),
  )
  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert(await page.locator('button').isHidden())
  await page.setViewportSize({ width: 390, height: 800 })
  await nav.locator('a').last().click()
  await page.waitForTimeout(150)
  assert.equal((await nav.boundingBox()).y, 0)
  assert(Math.abs((await page.locator('#contacto').boundingBox()).y - 86) < 2)
  await nav.locator('a').first().click()
  assert.equal(await page.evaluate(() => scrollY), 0)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  server.httpServer.close()
}
