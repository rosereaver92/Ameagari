// Measure finished WebGL work separately from the normal rAF walkthrough.
// A one-pixel read forces command completion. This serializes CPU and GPU
// on purpose and cannot be interpreted as screen presentation rate.
import { launch, gpuInfo } from './browser.mjs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const file = resolve('dist/Ameagari.html');
const r = {
  htmlSHA256: createHash('sha256')
    .update(await readFile(file))
    .digest('hex'),
  runs: [],
  issues: [],
  network: [],
};
const browser = await launch();
r.browser = browser.version();
await mkdir('qa', { recursive: true });
try {
  for (const [quality, width, height] of [
    ['eco', 1920, 1080],
    ['high', 1920, 1080],
    ['high', 2560, 1440],
    ['ultra', 3840, 2160],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
      reducedMotion: 'no-preference',
      offline: true,
    });
    page.on('pageerror', (e) => r.issues.push(e.message.slice(0, 200)));
    page.on('console', (m) => {
      if (m.type() === 'warning' || m.type() === 'error') r.issues.push(m.text().slice(0, 350));
    });
    page.on('request', (req) => {
      if (/^https?:/.test(req.url())) r.network.push(new URL(req.url()).origin);
    });
    await page.goto(pathToFileURL(file).href + '?qa=1&quality=' + quality, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.ameLoaded || window.ameError, null, { timeout: 60000 });
    if (await page.evaluate(() => window.ameError)) throw Error(await page.evaluate(() => window.ameError));
    if (!r.gpu) r.gpu = await page.evaluate(gpuInfo);
    const result = await page.evaluate(async () => {
      const a = window.ame;
      a.paused = true;
      const gl = a.rig.renderer.getContext();
      const ext = gl.getExtension('EXT_disjoint_timer_query_webgl2');
      const px = new Uint8Array(4);
      const flush = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      const pause = () => new Promise((resolve) => setTimeout(resolve, 0));
      a.goto({});
      a.walker.toggleWalk();
      for (let i = 0; i < 8; i++) {
        a.frame(1 / 60);
        flush();
      }
      const info = a.info();
      a.goto({});
      a.walker.toggleWalk();
      flush();
      const samples = [];
      for (let i = 0; i < 144; i++) {
        const q = ext ? gl.createQuery() : null;
        if (ext) gl.beginQuery(ext.TIME_ELAPSED_EXT, q);
        const start = performance.now();
        const pose = a.walkFor(0.25);
        const cpu = performance.now() - start;
        if (ext) gl.endQuery(ext.TIME_ELAPSED_EXT);
        flush();
        const total = performance.now() - start;
        let gpu = null;
        if (ext) {
          for (let i = 0; i < 6 && !gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE); i++) await pause();
          if (gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE) && !gl.getParameter(ext.GPU_DISJOINT_EXT)) {
            const n = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6;
            if (n > 0 && n <= 200) gpu = n;
          }
          gl.deleteQuery(q);
        } else if (i % 8 === 7) await pause();
        if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR || window.ameError)
          throw Error('GL error during timed sample ' + i);
        samples.push({
          station: +pose.s.toFixed(3),
          cpu: +cpu.toFixed(3),
          completed: +total.toFixed(3),
          gpu: gpu == null ? null : +gpu.toFixed(4),
        });
      }
      return {
        timerExtension: !!ext,
        initializationMS: window.ameLoaded,
        render: info.viewport,
        quality: info.quality,
        drawCalls: info.drawCalls,
        trianglesPerFrame: info.trianglesPerFrame,
        textures: info.textures,
        programs: info.programs,
        samples,
      };
    });
    function stats(prop) {
      const arr = result.samples
        .map((s) => s[prop])
        .filter((x) => x !== null)
        .sort((a, b) => a - b);
      if (!arr.length) return null;
      return {
        count: arr.length,
        p50: arr[Math.floor(0.5 * arr.length)],
        p95: arr[Math.floor(0.95 * arr.length)],
        max: arr.at(-1),
      };
    }
    result.view = [width, height];
    result.submitMS = stats('cpu');
    result.completedMS = stats('completed');
    result.gpuMS = stats('gpu');
    r.runs.push(result);
    console.log(quality, result.render, 'completed', result.completedMS, 'GPU (optional)', result.gpuMS);
    assert.ok(result.samples.at(-1).station > 46.8 && result.samples[0].station < 0);
    assert.equal(result.quality, quality);
    assert.ok(result.completedMS.p50 > 0);
    await page.close();
  }
  assert.deepEqual(r.network, []);
  assert.deepEqual(r.issues, []);
} finally {
  await writeFile('qa/performance.json', JSON.stringify(r, null, 2) + '\n');
  await browser.close();
}
