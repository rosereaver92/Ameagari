// End-to-end verification with the exact double-click file. No debug URL,
// API, preserveDrawingBuffer, user profile, or network access.
import { launch, gpuInfo } from './browser.mjs';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import assert from 'node:assert/strict';

const out = 'qa/accept';
await mkdir(out, { recursive: true });
const browser = await launch();
const viewport = { width: 1920, height: 1080 };
const context = await browser.newContext({
  viewport,
  acceptDownloads: true,
  offline: true,
  reducedMotion: 'reduce',
});
const page = await context.newPage();
const r = { browser: browser.version(), viewport, checks: [], errors: [], warnings: [], network: [] };
const check = (condition, label) => {
  assert.ok(condition, label);
  r.checks.push(label);
  console.log('PASS', label);
};
const key = (code) => page.keyboard.press(code);
const wait = (ms) => page.waitForTimeout(ms);
const attr = (id, what) => page.locator('#' + id).getAttribute(what);
const event = (predicate, timeout = 5000) => page.waitForFunction(predicate, null, { timeout });
page.on('pageerror', (e) => r.errors.push(e.message.slice(0, 200)));
page.on('console', (m) => {
  if (['warning', 'error'].includes(m.type())) r[m.type() + 's'].push(m.text().slice(0, 450));
});
page.on('request', (req) => {
  if (/^https?:/.test(req.url())) r.network.push(new URL(req.url()).origin);
});
const still = async (label) =>
  page.screenshot({ path: out + '/' + label + '.jpg', quality: 94, animations: 'disabled' });
try {
  const path = resolve('dist', 'Ameagari.html');
  r.htmlSHA256 = createHash('sha256')
    .update(await readFile(path))
    .digest('hex');
  await page.goto(pathToFileURL(path).href, { waitUntil: 'domcontentloaded' });
  await event(() => window.ameLoaded || window.ameError, 60000);
  check(
    await page.evaluate(() => window.ameLoaded > 0 && !window.ame && !window.ameError),
    'Normal offline file opens with no QA hooks',
  );
  r.hardware = await page.evaluate(gpuInfo);
  r.startTimeMS = await page.evaluate(() => window.ameLoaded);
  await page.locator('#loader').waitFor({ state: 'hidden', timeout: 7000 });
  await still('welcome');
  await key('c');
  await page.selectOption('#lens', '30');
  await wait(230);
  check(
    (await page.locator('#lens').inputValue()) === '30',
    'Street focal length is selectable in the normal file',
  );
  await page.selectOption('#lens', '0');
  check(
    (await page.locator('#steady').isChecked()) && !(await page.locator('#grain').isChecked()),
    'Reduced motion starts steady with no film grain',
  );
  await page.locator('#wet').uncheck();
  await wait(240);
  await still('dry-setting');
  await page.locator('#wet').check();
  await page.locator('#bounce').uncheck();
  await wait(150);
  await page.locator('#bounce').check();
  check(
    (await page.locator('#wet').isChecked()) && (await page.locator('#bounce').isChecked()),
    'Water film and indirect bounce controls can be restored',
  );
  await page.locator('#automatic').uncheck();
  await page.locator('#bias').focus();
  await key('ArrowRight');
  await key('ArrowRight');
  check((await page.locator('#biasLabel').textContent()) === '+0.2 EV', 'Manual exposure responds to keyboard');
  await key('ArrowLeft');
  await key('ArrowLeft');
  await page.locator('#automatic').check();
  const resolutions = [];
  for (const name of ['eco', 'balanced', 'high', 'ultra', 'high']) {
    await page.selectOption('#quality', name);
    await wait(300);
    resolutions.push(await page.locator('#scene').evaluate((c) => [c.width, c.height]));
  }
  r.resolutions = resolutions;
  check(
    resolutions[0][0] < resolutions[1][0] &&
      resolutions[1][0] < resolutions[2][0] &&
      resolutions.at(-1)[0] === viewport.width,
    'Render resolution changes live and returns to native',
  );
  await page.locator('#steady').uncheck();
  await page.locator('#grain').check();
  await key('Escape');
  check(!(await page.locator('#panel').isVisible()), 'Escape closes the camera panel');
  await key('h');
  check(await page.evaluate(() => document.body.classList.contains('clean')), 'H hides controls');
  await key('h');
  check(await page.evaluate(() => !document.body.classList.contains('clean')), 'H restores controls');
  if (await page.evaluate(() => document.fullscreenEnabled)) {
    await key('f');
    await event(() => !!document.fullscreenElement);
    await key('f');
    await event(() => !document.fullscreenElement);
    check(true, 'Full screen opens and closes');
  }
  await key('m');
  await event(() => document.querySelector('#sound').getAttribute('aria-pressed') === 'true');
  await key('m');
  await event(() => document.querySelector('#sound').getAttribute('aria-pressed') === 'false');
  check(true, 'Optional Web Audio switches on and off');
  await page.mouse.click(840, 600);
  await event(
    () =>
      !!document.pointerLockElement || document.querySelector('#notice').textContent.includes('Drag to look'),
  );
  r.capture = await page.evaluate(() => document.pointerLockElement?.id || 'drag');
  if (r.capture === 'scene') {
    await page.mouse.move(904, 588, { steps: 9 });
    await page.evaluate(() => document.exitPointerLock());
    await event(() => document.pointerLockElement === null);
    check(true, 'Click locks mouse and releasing lock restores navigation');
  } else check(r.capture === 'drag', 'Browser without pointer lock offers drag');
  await key('r');
  await wait(350);
  const eventDownload = page.waitForEvent('download', { timeout: 10000 });
  await key('p');
  const file = await eventDownload;
  await file.saveAs(out + '/capture.png');
  const pic = sharp(out + '/capture.png');
  const { format, width, height } = await pic.metadata(),
    channels = (await pic.stats()).channels;
  check(
    format === 'png' && width === 1920 && height === 1080 && channels[0].stdev > 22,
    'Photo is a visible 1920 × 1080 PNG on the normal canvas',
  );
  await key('t');
  await wait(430);
  await still('turn-back');
  await key('r');
  await wait(260);
  await page.locator('#guide').click();
  check((await attr('guide', 'aria-pressed')) === 'true', 'On-screen control starts the walk');
  const start = Date.now();
  await page.evaluate(() => {
    const tick = (t) => {
      if (!window.rafLog) window.rafLog = [];
      window.rafLog.push(t);
      if (document.querySelector('#guide').getAttribute('aria-pressed') === 'true') requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await wait(4500);
  check(
    await page.locator('#hud').evaluate((h) => getComputedStyle(h).opacity === '0'),
    'Controls fade away while walking',
  );
  await event(() => document.querySelector('#guide').getAttribute('aria-pressed') === 'false', 92000);
  r.walkSeconds = (Date.now() - start) / 1000;
  check(
    r.walkSeconds > 34 &&
      (await page
        .locator('#notice')
        .textContent()
        .then((t) => t.includes('End of the walk'))),
    'A complete real-time walk reaches its destination',
  );
  const times = await page.evaluate(() => window.rafLog);
  const diffs = times
    .slice(1)
    .map((t, i) => t - times[i])
    .filter((t) => t > 0)
    .sort((a, b) => a - b);
  const q = (f) => Number(diffs[Math.floor(f * diffs.length)].toFixed(3));
  r.frameIntervals = {
    count: diffs.length,
    p50Ms: q(0.5),
    p95Ms: q(0.95),
    p99Ms: q(0.99),
    maxMs: q(0.999999),
    meanFPS: Number(((1000 * (times.length - 1)) / (times.at(-1) - times[0])).toFixed(2)),
    over50ms: diffs.filter((t) => t > 50).length,
  };
  console.log(r.frameIntervals);
  await writeFile(out + '/raf-times.json', JSON.stringify(times));
  await still('walk-complete');
  await key('Space');
  await wait(790);
  check((await attr('guide', 'aria-pressed')) === 'true', 'Space sets off in the return direction');
  await key('w');
  await wait(250);
  check((await attr('guide', 'aria-pressed')) === 'false', 'Manual input interrupts the return walk');
  check(r.network.length === 0, 'No HTTP or HTTPS requests on the full trip');
  check(!r.errors.length && !r.warnings.length, 'No runtime, browser or WebGL errors or warnings');
} catch (error) {
  r.failure = error.message.slice(0, 700);
  await still('at-failure').catch(() => {});
  throw error;
} finally {
  await writeFile(out + '/report.json', JSON.stringify(r, null, 2) + '\n');
  await browser.close();
}
