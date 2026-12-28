// Launch a fresh, signed-out browser. Check the ordinary hosted entry with real
// keyboard and pointer events, keeping its inspection API disabled.
import { launch } from './browser.mjs';
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { extname } from 'node:path';
import assert from 'node:assert/strict';
import sharp from 'sharp';
const live = process.argv.includes('--live');
const full = process.argv.includes('--full');
const host = 'https://rosereaver92.github.io/Ameagari/';
const prefix = new URL(host).pathname;
const dir = 'qa/pages/' + (live ? 'public' : 'local');
const hash = (b) => createHash('sha256').update(b).digest('hex');
const files = new Map();
for (const file of await readdir('dist/pages', { recursive: true, withFileTypes: true })) {
  if (!file.isFile() || file.name.startsWith('.')) continue;
  const path = (file.parentPath.endsWith('surface') ? 'surface/' : '') + file.name;
  files.set(path, await readFile('dist/pages/' + path));
}
assert.equal(files.size, 22);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
};
let server,
  base = host;
if (!live) {
  server = createServer((req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    const key = path === prefix ? 'index.html' : path.slice(prefix.length);
    if (!path.startsWith(prefix) || !files.has(key)) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.writeHead(200, { 'Content-Type': mime[extname(key)] || 'application/octet-stream' });
    res.end(files.get(key));
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  base = 'http://127.0.0.1:' + server.address().port + prefix;
}
await mkdir(dir, { recursive: true });
const browser = await launch();
const report = {
  live,
  full,
  browser: browser.version(),
  at: new Date().toISOString(),
  checks: [],
  devices: [],
  errors: [],
  warnings: [],
};
const check = (ok, label) => {
  assert.ok(ok, label);
  report.checks.push(label);
  console.log('PASS', label);
};
try {
  for (const mobile of [false, true]) {
    const kind = mobile ? 'Touch' : 'Desktop';
    const viewport = mobile ? { width: 412, height: 876 } : { width: 1600, height: 900 };
    const ctx = await browser.newContext({
      viewport,
      hasTouch: mobile,
      isMobile: mobile,
      deviceScaleFactor: 1,
      reducedMotion: 'no-preference',
    });
    const page = await ctx.newPage();
    const results = { kind, viewport, files: [], metrics: [] };
    report.devices.push(results);
    const waits = [];
    const wait = (n) => page.waitForTimeout(n);
    page.on('pageerror', (e) => report.errors.push(e.message.slice(0, 180)));
    page.on('console', (m) => {
      if (['warning', 'error'].includes(m.type()))
        report[m.type() === 'error' ? 'errors' : 'warnings'].push(m.text().slice(0, 180));
    });
    page.on('requestfailed', (r) => report.errors.push('Transfer failed ' + new URL(r.url()).pathname));
    page.on('response', (res) => {
      if (!res.url().startsWith(base)) {
        report.errors.push('Outside site ' + new URL(res.url()).origin);
        return;
      }
      const key = res.url().slice(base.length) || 'index.html';
      waits.push(
        (async () => {
          if (!files.has(key) || res.status() !== 200) {
            report.errors.push(key + ' status ' + res.status());
            return;
          }
          const bytes = await res.body();
          if (!bytes.equals(files.get(key))) report.errors.push('Byte mismatch in ' + key);
          results.files.push({ key, bytes: bytes.length, sha256: hash(bytes) });
        })().catch((e) => report.errors.push(key + ' ' + e.message.slice(0, 140))),
      );
    });
    const frame = async (name) => {
      const shot = await page.screenshot({ path: dir + '/' + name + '.jpg', quality: 93 });
      const pixels = await sharp(shot).resize(192, 108, { fit: 'fill' }).greyscale().raw().toBuffer();
      const average = pixels.reduce((a, b) => a + b, 0) / pixels.length;
      const deviation = Math.sqrt(pixels.reduce((a, b) => a + (b - average) ** 2, 0) / pixels.length);
      results.metrics.push({ name, average, deviation });
      assert.ok(average > 10 && average < 215 && deviation > 12, 'Unexpected blank frame ' + name);
      return pixels;
    };
    const delta = (a, b) => a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.length;
    const opened = Date.now();
    const resp = await page.goto(base, { waitUntil: 'commit', timeout: 90000 });
    check(
      resp.status() === 200 && page.url() === base,
      kind + ' opens on the walk with no sign-in or redirect',
    );
    await page.locator('#loader h1').waitFor({ state: 'attached' });
    if (!mobile) await page.screenshot({ path: dir + '/loading.jpg', quality: 92, timeout: 20000 });
    await page.waitForFunction(() => window.ameLoaded || window.ameError, null, { timeout: 150000 });
    const info = await page.evaluate(() => ({
      ready: window.ameLoaded,
      failed: window.ameError,
      inspection: !!window.ame,
      canonical: document.querySelector('[rel=canonical]').href,
      preview: document.querySelector('meta[property="og:image"]').content,
      size: [document.getElementById('scene').width, document.getElementById('scene').height],
      width: document.documentElement.scrollWidth,
    }));
    results.info = info;
    results.totalMS = Date.now() - opened;
    check(
      info.ready > 0 && !info.failed && !info.inspection && info.width <= viewport.width,
      kind + ' live canvas loaded at normal URL',
    );
    check(info.canonical === host && info.preview === host + 'preview.jpg', kind + ' share metadata');
    await page.locator('#loader').waitFor({ state: 'hidden', timeout: 12000 });
    await Promise.all(waits);
    check(
      new Set(results.files.map((f) => f.key)).size === 21 && !report.errors.length,
      kind + ' received all 21 entry and scene files intact',
    );
    const first = await frame(kind + '-opening');
    const guided = () => page.locator('#guide').getAttribute('aria-pressed');
    if (mobile) {
      const dev = await ctx.newCDPSession(page);
      async function swipe(x, y, dx, dy) {
        const contact = (type, u, v) =>
          dev.send('Input.dispatchTouchEvent', {
            type,
            touchPoints: type === 'touchEnd' ? [] : [{ id: 0, x: u, y: v }],
          });
        await contact('touchStart', x, y);
        for (let i = 1; i <= 6; i++) await contact('touchMove', x + (i * dx) / 6, y + (i * dy) / 6);
        await wait(700);
        await contact('touchEnd', x + dx, y + dy);
        await wait(320);
      }
      await swipe(83, 629, 0, -93);
      const moved = await frame('Touch-walk');
      check(delta(first, moved) > 4, 'Left pad moves the camera');
      await swipe(351, 439, -136, 34);
      check(delta(moved, await frame('Touch-pan')) > 8, 'Right drag looks around');
      await page.locator('#guide').tap();
      await wait(370);
      check((await guided()) === 'true', 'Touch guide starts');
      await page.locator('#guide').tap();
      check((await guided()) === 'false', 'Touch guide stops');
      await dev.detach();
    } else {
      await page.keyboard.down('w');
      await wait(1050);
      await page.keyboard.up('w');
      await wait(280);
      const moved = await frame('Desktop-walk');
      check(delta(first, moved) > 6, 'W moves forward');
      await page.mouse.move(1170, 450);
      await page.mouse.down();
      await page.mouse.move(830, 518, { steps: 12 });
      await page.mouse.up();
      await wait(330);
      check(delta(moved, await frame('Desktop-pan')) > 9, 'Mouse drag turns the camera');
      await page.keyboard.press('r');
      await wait(320);
      await page.keyboard.press('Space');
      await wait(530);
      check((await guided()) === 'true', 'Space starts the guided route');
      if (full) {
        await wait(17400);
        await frame('Desktop-approach');
        await page.waitForFunction(
          () => document.querySelector('#guide').getAttribute('aria-pressed') === 'false',
          null,
          { timeout: 90000 },
        );
        check(
          (await page.locator('#notice').textContent()).includes('End of the walk') &&
            delta(first, await frame('Desktop-end')) > 10,
          'The complete real-time walk reaches its destination',
        );
        await page.keyboard.press('Space');
        await wait(510);
        check((await guided()) === 'true', 'Return walk starts');
      }
      await page.keyboard.press('a');
      check((await guided()) === 'false', 'Keyboard steering takes over');
      await page.keyboard.press('c');
      check(await page.locator('#panel').isVisible(), 'Camera panel opens');
      await page.keyboard.press('Escape');
    }
    check(!report.errors.length, kind + ' no JS errors or failed requests');
    await ctx.close();
  }
  const study = await browser.newPage();
  const doc = await study.goto(base + 'Light-study.html', { timeout: 120000 });
  check(
    doc.status() === 200 && (await doc.body()).equals(files.get('Light-study.html')),
    'Lighting study delivered intact',
  );
  check(
    (await study.locator('#tabs button').count()) === 6 &&
      (await study.locator('#gallery button').count()) === 12 &&
      (await study.locator('header a').evaluate((a) => a.href)) === base,
    'Gallery has 6 comparisons, 12 views and a way back',
  );
  if (!live) {
    const unsupported = await browser.newPage({ viewport: { width: 375, height: 770 } });
    await unsupported.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...opts) {
        return kind === 'webgl2' ? null : original.call(this, kind, ...opts);
      };
    });
    await unsupported.goto(base);
    await unsupported.locator('#retry').waitFor({ state: 'visible' });
    check(await unsupported.locator('#gallery').isVisible(), 'Unavailable WebGL offers gallery and retry');
    await unsupported.screenshot({ path: dir + '/unavailable.jpg' });
    await unsupported.locator('#gallery').click();
    await unsupported.locator('#tabs button').first().waitFor();
    check(unsupported.url() === base + 'Light-study.html', 'Fallback link opens a working gallery');
  }
  check(
    report.errors.length === 0 && report.warnings.length === 0,
    'No WebGL, JS or network errors or warnings in either normal session',
  );
  report.passed = true;
} finally {
  await writeFile(dir + '/report.json', JSON.stringify(report, null, 2) + '\n');
  await browser.close();
  server?.close();
}
