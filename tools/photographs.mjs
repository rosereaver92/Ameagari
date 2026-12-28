import { launch, gpuInfo } from './browser.mjs';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import sharp from 'sharp';
import assert from 'node:assert/strict';

const poses = {
  '01-Wakaba': {},
  '02-Nyudo': { s: 2.33, lateral: 0.06, pitch: 0.459, yaw: -0.044 },
  '03-Under-the-eaves': { s: 1.75, lateral: 0.09, yaw: 0.785, pitch: -0.068, eye: 1.43 },
  '04-The-bend': { s: 8.64, pitch: -0.046, yaw: -0.095 },
  '05-Headlights': { s: 24.73, lateral: -1.105, pitch: -0.117, yaw: -0.271, eye: 1.32 },
  '06-Puddle': { s: 0.26, lateral: 0.15, pitch: -0.13, yaw: 0.021, eye: 0.275 },
  '07-Homeward': { s: 11.2, lateral: -0.16, pitch: 0.043, yaw: 3.046 },
  '08-The-drain': { s: 4.15, lateral: -0.05, pitch: -0.689, yaw: -0.706, eye: 1.467 },
};
const out = 'dist/Stills';
const file = resolve('dist', 'Ameagari.html');
const browser = await launch();
await mkdir(out, { recursive: true });
const r = {
  browser: browser.version(),
  htmlSHA256: createHash('sha256')
    .update(await readFile(file))
    .digest('hex'),
  issues: [],
  external: [],
  stills: [],
};
try {
  const page = await browser.newPage({
    viewport: { width: 3840, height: 2160 },
    deviceScaleFactor: 1,
    offline: true,
    reducedMotion: 'no-preference',
  });
  page.on('pageerror', (e) => r.issues.push(e.message.slice(0, 200)));
  page.on('console', (m) => {
    if (['warning', 'error'].includes(m.type())) r.issues.push(m.text().slice(0, 350));
  });
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) r.external.push(new URL(req.url()).origin);
  });
  await page.goto(pathToFileURL(file).href + '?qa=1&quality=ultra', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.ameLoaded || window.ameError, null, { timeout: 60000 });
  if (await page.evaluate(() => window.ameError)) throw Error(await page.evaluate(() => window.ameError));
  await page.evaluate(() => {
    window.ame.paused = true;
  });
  r.gpu = await page.evaluate(gpuInfo);
  for (const [name, pose] of Object.entries(poses)) {
    const shot = await page.evaluate((p) => {
      const a = window.ame;
      a.goto(p);
      const info = a.info();
      return {
        pose: info.pose,
        exposure: info.exposure,
        size: info.viewport,
        linear: a.rig.post.inspectRadiance(),
        data: document.getElementById('scene').toDataURL('image/jpeg', 0.97).split(',')[1],
      };
    }, pose);
    const buffer = Buffer.from(shot.data, 'base64');
    delete shot.data;
    const { width, height } = await sharp(buffer).metadata();
    assert.equal(width, 3840);
    assert.equal(height, 2160);
    shot.name = name;
    shot.sha256 = createHash('sha256').update(buffer).digest('hex');
    shot.bytes = buffer.length;
    r.stills.push(shot);
    await writeFile(out + '/' + name + '.jpg', buffer);
    console.log(name, shot.size, shot.linear.maximum, shot.linear.invalid);
    assert.ok(buffer.length > 140000 && shot.linear.invalid === 0);
  }
  assert.deepEqual(r.external, []);
  assert.deepEqual(r.issues, []);
} finally {
  await writeFile('qa/stills.json', JSON.stringify(r, null, 2) + '\n');
  await browser.close();
}
