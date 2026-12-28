// Compare an optical prediction to actual HDR pixels, without using the road
// shader or its texture transform to form that prediction.
import { launch } from './browser.mjs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

function measure() {
  const app = window.ame;
  app.paused = true;
  const { ctx, camera, renderer, post } = app.rig;
  const lamp = ctx.sources
    .filter((x) => x.type === 'street')
    .sort((a, b) => Math.abs(a.position.z + 4.5) - Math.abs(b.position.z + 4.5))[0];
  // The local source is mounted at -204 mm, with the centre of the
  // visible shade approximately 150 mm higher (utilities.js).
  const real = lamp.position.clone();
  real.y += 0.15;
  const virtual = real.clone();
  virtual.y *= -1;
  const target = post.sceneRT,
    w = target.width,
    h = target.height;
  const radius = 40,
    size = 2 * radius;
  const read = (u, v) => {
    const bits = new Uint16Array(size * size * 4);
    renderer.readRenderTargetPixels(target, u - radius, v - radius, size, size, bits);
    return bits;
  };
  const half = (x) => {
    const e = (x >> 10) & 31;
    return (x & 32768 ? -1 : 1) * (e ? 1 + (x & 1023) / 1024 : (x & 1023) / 512) * 2 ** (e - 15);
  };
  const pxDist = (p, q) => Math.hypot((p.x - q.x) * w * 0.5, (p.y - q.y) * h * 0.5);
  const settings = ctx.road.material.userData.surface,
    rows = [];
  for (const lateral of [-0.2, -0.14, -0.08, 0, 0.08, 0.14, 0.2]) {
    app.goto({ s: -0.55, yaw: -0.16, pitch: -0.461, lateral });
    const q = virtual.clone().project(camera);
    const pos = camera.position;
    const plane = pos.clone().lerp(virtual, pos.y / (pos.y + real.y));
    const vp = settings.uMirrorVP.value;
    const pinholeResidual = pxDist(plane.clone().applyMatrix4(vp), real.clone().applyMatrix4(vp));
    const x = ((1 + q.x) * w) / 2,
      y = ((1 + q.y) * h) / 2;
    const u = Math.round(x),
      v = Math.round(y);
    const on = read(u, v);
    settings.uReflect.value = 0;
    app.draw(0, false);
    const off = read(u, v);
    settings.uReflect.value = 1;
    let m = 0,
      cx = 0,
      cy = 0,
      peak = 0,
      without = 0,
      pixels = 0;
    for (let i = 0; i < size * size; i++) {
      const r = half(on[4 * i]),
        b = half(on[4 * i + 2]);
      const r0 = half(off[4 * i]);
      const weight = Math.max(0, r - r0 - 0.075, 0);
      if (weight <= 0 || r < 1.35 * b) continue;
      m += weight;
      cx += (u - radius + (i % size) + 0.5) * weight;
      cy += (v - radius + Math.floor(i / size) + 0.5) * weight;
      peak = Math.max(peak, r);
      without = Math.max(without, r0);
      pixels++;
    }
    cx /= m;
    cy /= m;
    rows.push({
      lateral,
      sourceNDCy: real.clone().project(camera).y,
      reflectionPoint: plane.toArray(),
      pinholeResidual,
      predicted: [x, h - y],
      observed: [cx, h - cy],
      errorPx: Math.hypot(cx - x, cy - y),
      peakRed: peak,
      withoutPeakRed: without,
      pixels,
    });
  }
  return { size: [w, h], source: real.toArray(), rows };
}
const path = resolve('dist/Ameagari.html');
const report = {
  htmlSHA256: createHash('sha256')
    .update(await readFile(path))
    .digest('hex'),
  issues: [],
};
await mkdir('qa', { recursive: true });
const browser = await launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
    offline: true,
    reducedMotion: 'no-preference',
  });
  page.on('pageerror', (e) => report.issues.push(e.message.slice(0, 250)));
  await page.goto(pathToFileURL(path).href + '?qa=1', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.ameLoaded || window.ameError, null, { timeout: 60000 });
  if (await page.evaluate(() => window.ameError)) throw Error(await page.evaluate(() => window.ameError));
  Object.assign(report, await page.evaluate(measure));
  const rows = report.rows;
  report.predictedMotion = rows.at(-1).predicted[0] - rows[0].predicted[0];
  report.observedMotion = rows.at(-1).observed[0] - rows[0].observed[0];
  report.maxError = Math.max(...rows.map((x) => x.errorPx));
  console.log(
    'Glint displacement and max error in pixels',
    report.predictedMotion,
    report.observedMotion,
    report.maxError,
  );
  console.table(
    rows.map((x) => ({
      lateral: x.lateral,
      pixels: x.pixels,
      top: x.sourceNDCy.toFixed(2),
      delta: x.errorPx.toFixed(2),
      peak: x.peakRed.toFixed(2),
      without: x.withoutPeakRed.toFixed(2),
    })),
  );
  assert.deepEqual(report.issues, []);
  assert.ok(
    rows.every((x) => x.sourceNDCy > 1 && x.pinholeResidual < 0.01),
    'Lamp outside frame, mirror camera correctly aligned',
  );
  assert.ok(
    rows.every((x) => x.pixels > 40 && x.peakRed > x.withoutPeakRed * 3),
    'Warm glint only when reflected',
  );
  assert.ok(
    report.maxError < 12 &&
      Math.abs(report.observedMotion - report.predictedMotion) < 8 &&
      Math.abs(report.observedMotion) > 20,
    'Glint follows the offscreen lamp within its shade',
  );
  report.passed = true;
} finally {
  await writeFile('qa/reflection.json', JSON.stringify(report, null, 2) + '\n');
  await browser.close();
}
