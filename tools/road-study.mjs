// Read the shader's water mask and roughness directly at grade. Ground
// shadows and distance fog are disabled during measurement to preserve values.
import { launch } from './browser.mjs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

function survey() {
  const app = window.ame;
  app.paused = true;
  const { ctx, renderer, post, uniforms } = app.rig;
  const rt = post.sceneRT;
  const { width: w, height: h } = rt;
  uniforms.uFogDist.value = 0;
  uniforms.uGround.value = 0;
  const surface = ctx.road.material.userData.surface;
  const half = new Float32Array(65536);
  for (let i = 0; i < 65536; i++) {
    const e = (i >> 10) & 31;
    half[i] = (i & 32768 ? -1 : 1) * (e ? 1 + (i & 1023) / 1024 : (i & 1023) / 512) * 2 ** (e - 15);
  }
  const frame = () => new Uint16Array(4 * w * h);
  const [mask, rain, dry] = [frame(), frame(), frame()];
  const grab = (a) => renderer.readRenderTargetPixels(rt, 0, 0, w, h, a);
  const buckets = { puddle: [], wetPavement: [], dryingPavement: [], rainDisabled: [] };
  const counts = [];
  for (let i = 0; i < 28; i++) {
    const station = -8 + 2 * i;
    surface.uRain.value = 1;
    surface.uSurfaceView.value = 2;
    app.goto({ s: station, lateral: 0, eye: 1.625, yaw: 0, pitch: -Math.PI * 0.5 });
    grab(mask);
    surface.uSurfaceView.value = 1;
    app.draw(0, false);
    grab(rain);
    surface.uRain.value = 0;
    app.draw(0, false);
    grab(dry);
    let sampled = 0,
      pooled = 0;
    for (let y = 2; y < h; y += 4)
      for (let x = 2; x < w; x += 4) {
        const n = (y * w + x) * 4;
        if (Math.abs(half[mask[n + 2]] - 0.13) > 0.0005 || rain[n] !== rain[n + 1] || dry[n] !== dry[n + 1])
          continue;
        const pool = half[mask[n]],
          damp = half[mask[n + 1]],
          rough = half[rain[n]];
        buckets.rainDisabled.push(half[dry[n]]);
        sampled++;
        if (pool > 0.99) {
          buckets.puddle.push(rough);
          pooled++;
        } else if (pool < 0.01 && damp > 0.7) buckets.wetPavement.push(rough);
        else if (pool < 0.01 && damp < 0.25) buckets.dryingPavement.push(rough);
      }
    counts.push({ station, sampled, pooled });
  }
  const stats = {};
  for (const [name, values] of Object.entries(buckets)) {
    values.sort((a, b) => a - b);
    const q = (n) => values[Math.floor(n * values.length)];
    stats[name] = { n: values.length, p05: q(0.05), median: q(0.5), p95: q(0.95) };
  }
  return { stats, counts, sampleGrid: [w, h], pixelStep: 4 };
}
const file = resolve('dist/Ameagari.html');
const r = {
  htmlSHA256: createHash('sha256')
    .update(await readFile(file))
    .digest('hex'),
  issues: [],
  network: [],
};
const browser = await launch();
try {
  const page = await browser.newPage({
    viewport: { width: 640, height: 480 },
    offline: true,
    deviceScaleFactor: 1,
  });
  page.on('pageerror', (e) => r.issues.push(e.message.slice(0, 180)));
  page.on('console', (m) => {
    if (['warning', 'error'].includes(m.type())) r.issues.push(m.text().slice(0, 250));
  });
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) r.network.push(new URL(req.url()).origin);
  });
  await page.goto(pathToFileURL(file).href + '?qa=1', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.ameLoaded || window.ameError, null, { timeout: 60000 });
  if (await page.evaluate(() => window.ameError)) throw Error(await page.evaluate(() => window.ameError));
  Object.assign(r, await page.evaluate(survey));
  console.table(r.stats);
  const { puddle, wetPavement, dryingPavement, rainDisabled } = r.stats;
  assert.ok(Object.values(r.stats).every((x) => x.n > 400 && x.p05 > 0 && x.p95 < 1));
  assert.ok(
    puddle.p95 < 0.08 &&
      wetPavement.median > puddle.median * 2 &&
      wetPavement.median < dryingPavement.median &&
      rainDisabled.median > 0.6,
  );
  assert.deepEqual(r.issues, []);
  assert.deepEqual(r.network, []);
  r.passed = true;
} finally {
  await mkdir('qa', { recursive: true });
  await writeFile('qa/roughness.json', JSON.stringify(r, null, 2) + '\n');
  await browser.close();
}
