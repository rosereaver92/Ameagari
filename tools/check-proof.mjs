import { launch } from './browser.mjs';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const browser = await launch();
const report = { issues: [], network: [], screens: [] };
report.studySHA256 = createHash('sha256')
  .update(await readFile('dist/Light-study.html'))
  .digest('hex');
await mkdir('qa/comparison', { recursive: true });
try {
  for (const [name, width, height] of [
    ['desktop', 1440, 900],
    ['phone', 390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      offline: true,
      hasTouch: name === 'phone',
    });
    page.on('pageerror', (e) => report.issues.push(e.message.slice(0, 200)));
    page.on('console', (m) => {
      if (['warning', 'error'].includes(m.type())) report.issues.push(m.text().slice(0, 350));
    });
    page.on('request', (req) => {
      if (/^https?:/.test(req.url())) report.network.push(new URL(req.url()).origin);
    });
    await page.goto(pathToFileURL(resolve('dist/Light-study.html')).href);
    const tabs = page.locator('#tabs button');
    assert.equal(await tabs.count(), 6);
    const compared = [];
    for (const i of [1, 2, 3, 4, 5, 0]) {
      const button = tabs.nth(i);
      if (name === 'phone') await button.tap();
      else await button.click();
      await page.evaluate(async () => {
        for (const t of ['before', 'after']) await document.getElementById(t).decode();
      });
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      compared.push(await button.textContent());
    }
    await page.locator('#compare').focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('#compare').inputValue(), '45');
    const box = await page.locator('#stage').boundingBox();
    assert.ok(Math.abs(box.width / box.height - 16 / 9) < 0.001);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 1, 'Horizontal overflow');
    await page.mouse.click(box.x + box.width * 0.65, box.y + box.height * 0.16);
    const right = Number(await page.locator('#compare').inputValue());
    assert.ok(right > 59 && right < 72);
    await page.screenshot({ path: 'qa/comparison/' + name + '.jpg', quality: 92, fullPage: true });
    const thumbs = page.locator('#gallery button');
    const count = await thumbs.count();
    assert.equal(count, 12);
    for (let i = 0; i < count; i++) {
      await thumbs.nth(i).click();
      await page.locator('#big').evaluate((img) => img.decode());
      assert.equal(await page.locator('#modal').isVisible(), true);
      if (i % 2) await page.keyboard.press('Escape');
      else await page.locator('#close').click();
      assert.equal(await page.locator('#modal').isVisible(), false);
    }
    report.screens.push({ name, width, height, overflow, compared, count, right });
    console.log('PASS', name, '6 comparisons and', count, 'large views');
    await page.close();
  }
  assert.deepEqual(report.issues, []);
  assert.deepEqual(report.network, []);
} finally {
  await writeFile('qa/comparison/report.json', JSON.stringify(report, null, 2) + '\n');
  await browser.close();
}
