// Compare the delivered HTML in Chrome against the three frames produced by
// the optional local Firefox check. Both advance the walker with the same
// time steps. Measure visible brightness differences after JPEG decoding.
import { launch } from './browser.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import sharp from 'sharp';
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const dir = 'qa/firefox/';
const ff = JSON.parse(await readFile(dir + 'report.json', 'utf8'));
const path = resolve('dist/Ameagari.html');
const htmlSHA256 = hash(await readFile(path));
assert.ok(ff.passed && ff.htmlSHA256 === htmlSHA256);
const browser = await launch();
const r = { htmlSHA256, firefox: ff.browser, chrome: browser.version(), issues: [], samples: [] };
try {
  const page = await browser.newPage({
    viewport: { width: 1152, height: 648 },
    offline: true,
    reducedMotion: ff.reduced ? 'reduce' : 'no-preference',
    deviceScaleFactor: 1,
  });
  page.on('pageerror', (e) => r.issues.push(e.message.slice(0, 250)));
  page.on('console', (m) => {
    if (['error', 'warning'].includes(m.type())) r.issues.push(m.text().slice(0, 250));
  });
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) r.issues.push(new URL(req.url()).origin);
  });
  await page.goto(pathToFileURL(path).href + '?qa=1&quality=high', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.ameLoaded || window.ameError, null, { timeout: 60000 });
  if (await page.evaluate(() => window.ameError)) throw Error(await page.evaluate(() => window.ameError));
  const shots = await page.evaluate(() => {
    const a = window.ame;
    a.paused = true;
    a.goto({});
    const photos = [];
    const shoot = (t) =>
      photos.push({
        time: t,
        station: a.pose().s,
        pose: a.pose(),
        steady: a.walker.steady,
        grain: a.rig.post.settings.grain,
        view: document.getElementById('scene').toDataURL('image/jpeg', 0.94).split(',')[1],
      });
    shoot(0);
    a.walker.toggleWalk();
    for (let i = 0; i < 37; i++) {
      a.walkFor(1);
      if (i === 16 || i === 36) shoot(i + 1);
    }
    return photos;
  });
  assert.equal(shots.length, 3);
  r.reduced = ff.reduced;
  r.steady = shots[0].steady;
  r.grain = shots[0].grain;
  r.poses = shots.map((s) => s.pose);
  assert.equal(shots[0].steady, ff.steady);
  assert.equal(shots[0].grain, ff.grain);
  for (const [idx, p] of r.poses.entries())
    for (const key of ['x', 's', 'eye', 'sway', 'pitch', 'yaw', 'roll'])
      assert.ok(Math.abs(p[key] - ff.poses[idx][key]) < 0.0001, 'Camera mismatch, frame ' + idx + ' ' + key);
  assert.ok(Math.abs(shots.at(-1).station - ff.position.s) < 0.001);
  for (const [idx, shot] of shots.entries()) {
    const bytes = Buffer.from(shot.view, 'base64'),
      original = await readFile(dir + idx + '.jpg');
    assert.equal(hash(original), ff.captures[idx].sha256);
    await writeFile(dir + 'chrome-' + idx + '.jpg', bytes);
    const samples = await Promise.all(
      [bytes, original].map(async (data) => {
        const image = sharp(data);
        const { width, height } = await image.metadata();
        assert.deepEqual([width, height], ff.initial);
        return await image.removeAlpha().toColourspace('srgb').raw().toBuffer();
      }),
    );
    const [a, b] = samples;
    let sum = 0,
      high = 0,
      square = 0;
    const n = a.length / 3;
    for (let i = 0; i < a.length; i += 3) {
      const v = Math.abs(
        0.2126 * (a[i] - b[i]) + 0.7152 * (a[i + 1] - b[i + 1]) + 0.0722 * (a[i + 2] - b[i + 2]),
      );
      sum += v;
      square += v * v;
      if (v > 10) high++;
    }
    r.samples.push({
      time: shot.time,
      station: shot.station,
      pixels: n,
      chromeSHA256: hash(bytes),
      firefoxSHA256: hash(original),
      meanAbsoluteLumaDelta: sum / n,
      rms: Math.sqrt(square / n),
      aboveTenPct: (100 * high) / n,
    });
  }
  console.table(
    r.samples.map(({ time, station, meanAbsoluteLumaDelta, rms, aboveTenPct }) => ({
      time,
      station,
      meanAbsoluteLumaDelta,
      rms,
      aboveTenPct,
    })),
  );
  assert.deepEqual(r.issues, []);
  assert.ok(
    r.samples.every((x) => x.meanAbsoluteLumaDelta < 8 && x.aboveTenPct < 20),
    'The two browsers disagree. Inspect the three pairs.',
  );
  r.passed = true;
} finally {
  await writeFile(dir + 'match.json', JSON.stringify(r, null, 2) + '\n');
  await browser.close();
}
