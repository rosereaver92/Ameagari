import { launch, gpuInfo } from './browser.mjs';
import { serve } from './serve.mjs';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import sharp from 'sharp';

const args = new Set(process.argv.slice(2));
const offline = args.has('--file');
const mobile = args.has('--mobile');
const quick = args.has('--quick');
const local = offline ? null : await serve();
const out = 'qa/' + (mobile ? 'mobile' : offline ? 'offline' : 'live');
const folder = resolve(out);
await mkdir(folder, { recursive: true });
const browser = await launch();
const viewport = mobile ? { width: 412, height: 876 } : { width: 1920, height: 1080 };
const page = await browser.newPage({
  viewport,
  deviceScaleFactor: 1,
  hasTouch: mobile,
  isMobile: mobile,
  acceptDownloads: true,
});
const result = {
  browser: browser.version(),
  htmlSHA256: offline
    ? createHash('sha256')
        .update(await readFile('dist/Ameagari.html'))
        .digest('hex')
    : undefined,
  offline,
  viewport,
  mobile,
  quick,
  warnings: [],
  errors: [],
  external: [],
  checks: [],
  metrics: {},
  exposures: {},
};
const wait = (ms) => page.waitForTimeout(ms);
const check = (condition, label) => {
  assert.ok(condition, label);
  result.checks.push(label);
  console.log('PASS', label);
};
const info = () => page.evaluate(() => window.ame.info());
page.on('pageerror', (err) => result.errors.push(err.stack.slice(0, 1200)));
page.on('console', (m) => {
  if (m.type() === 'error' || m.type() === 'warning') {
    const value = m.text().slice(0, 1600);
    console.log(m.type(), value);
    (m.type() === 'warning' ? result.warnings : result.errors).push(value);
  }
});
page.on('request', (req) => {
  if (/^https?:/.test(req.url()) && !(local && req.url().startsWith(local.url)))
    result.external.push(new URL(req.url()).origin);
});
page.on('requestfailed', (req) => result.errors.push('Failed ' + req.url().slice(0, 96)));
async function shot(name, ui = false) {
  const filename = folder + '/' + name + '.png';
  if (await page.evaluate(() => window.ame.paused)) result.exposures[name] = (await info()).exposure;
  let data;
  if (ui) data = await page.screenshot({ path: filename, animations: 'disabled' });
  else {
    data = Buffer.from(
      await page.locator('#scene').evaluate((c) => c.toDataURL('image/png').split(',')[1]),
      'base64',
    );
    await writeFile(filename, data);
  }
  const pixels = await sharp(data).removeAlpha().raw().toBuffer();
  const values = Array(256).fill(0);
  let dark = 0,
    white = 0,
    high = 0,
    avg = 0;
  for (let i = 0; i < pixels.length; i += 3) {
    const R = pixels[i],
      G = pixels[i + 1],
      B = pixels[i + 2];
    const y = Math.round(0.2126 * R + 0.7152 * G + 0.0722 * B);
    values[y]++;
    avg += y;
    if (Math.max(R, G, B) <= 5) dark++;
    if (Math.min(R, G, B) >= 250) white++;
    if (Math.max(R, G, B) >= 254) high++;
  }
  const N = pixels.length / 3,
    fix = (n) => Number(n.toFixed(4));
  let sum = 0;
  const dist = values.map((n) => {
    sum += n;
    return sum / N;
  });
  result.metrics[name] = {
    mean: fix(avg / N),
    blackPct: fix((dark * 100) / N),
    whitePct: fix((white * 100) / N),
    oneChannelHighPct: fix((high * 100) / N),
    lumaPercentiles: [0.01, 0.1, 0.5, 0.9, 0.99].map((q) => dist.findIndex((n) => n >= q)),
  };
}
async function drag(x0, y0, x1, y1, touch = false) {
  if (touch) {
    const cdp = await page.context().newCDPSession(page);
    const tap = (type, x, y) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 0 }] });
    await tap('touchStart', x0, y0);
    for (let i = 1; i <= 5; i++) await tap('touchMove', x0 + ((x1 - x0) * i) / 5, y0 + ((y1 - y0) * i) / 5);
    await wait(430);
    await tap('touchEnd', x1, y1);
    await cdp.detach();
  } else {
    await page.mouse.move(x0, y0);
    await page.mouse.down();
    await page.mouse.move(x1, y1, { steps: 9 });
    await page.mouse.up();
  }
}
async function tryLenses() {
  const views = [];
  // Wait for the walker's inertia after releasing the touch controls.
  if (mobile) await wait(650);
  const origin = (await info()).pose;
  for (const lens of [30, 50, 0]) {
    await page.selectOption('#lens', String(lens));
    await wait(210);
    const v = await info();
    const angle =
      2 * Math.atan(Math.tan((v.verticalFov * Math.PI) / 360) * Math.max(1, viewport.width / viewport.height));
    views.push({ lens: v.lensMM, verticalFov: v.verticalFov, longEdgeDegrees: (angle * 180) / Math.PI });
    assert.ok(Math.abs(v.pose.s - origin.s) < 0.01 && Math.abs(v.pose.x - origin.x) < 0.01);
    if (lens) await shot('lens-' + lens);
  }
  result.lenses = views;
  check(
    views.every(
      ({ lens, longEdgeDegrees }, i) =>
        lens === [30, 50, 0][i] &&
        (lens
          ? Math.abs(longEdgeDegrees - (360 / Math.PI) * Math.atan(18 / lens)) < 0.001
          : longEdgeDegrees > 80),
    ),
    '30 mm and 50 mm match a 36 mm gate without changing eye position, then return to wide',
  );
}
try {
  const url = offline ? pathToFileURL(resolve('dist/Ameagari.html')).href : local.url;
  if (offline) await page.context().setOffline(true);
  await page.goto(url + '?qa=1', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.ameLoaded || window.ameError, null, { timeout: 60000 });
  const failure = await page.evaluate(() => window.ameError);
  if (failure) throw Error(failure);
  await wait(910);
  result.hardware = await page.evaluate(gpuInfo);
  result.startTimeMS = await page.evaluate(() => window.ameLoaded);
  result.initial = await info();
  console.log(result.startTimeMS, result.initial);
  await shot('opening-ui', true);
  await shot('opening');
  result.linear = await page.evaluate(() => window.ame.rig.post.inspectRadiance());
  console.log('HDR', result.linear);
  check(
    result.linear.maximum > 1.5 && result.linear.aboveOne > 40 && result.linear.invalid === 0,
    'Pre-display HDR buffer has finite, unclamped highlights',
  );
  check(result.initial.houses === 22 && result.initial.emitters > 60, 'All homes and lights initialized');
  check(
    result.metrics.opening.mean > 22 && result.metrics.opening.whitePct < 3,
    'Opening image has visible detail and limited white clipping',
  );
  if (mobile) {
    await drag(83, 629, 83, 540, true);
    await wait(250);
    const walked = await info();
    check(walked.pose.s > result.initial.pose.s + 0.3, 'Touch joystick advances');
    await drag(350, 436, 219, 465, true);
    await wait(260);
    check((await info()).pose.yaw > walked.pose.yaw + 0.22, 'Touch drag pans camera');
    await shot('touch-turn');
    await page.locator('#guide').tap();
    await wait(420);
    check((await info()).pose.guide === 1, 'Touch Auto walk button starts walking');
    await page.locator('#guide').tap();
    check((await info()).pose.guide === 0, 'Touch Auto walk button stops walking');
    await page.locator('#adjust').tap();
    await wait(210);
    await shot('settings-ui', true);
    check(await page.locator('#panel').isVisible(), 'Phone camera panel opens');
    await tryLenses();
  } else {
    await page.keyboard.down('w');
    await wait(1570);
    await page.keyboard.up('w');
    await wait(290);
    result.walked = await info();
    check(result.walked.pose.s > result.initial.pose.s + 1, 'Physical W key changes distance');
    await shot('step-forward');
    await drag(1200, 480, 858, 560);
    await wait(290);
    result.turned = await info();
    check(result.turned.pose.yaw > result.walked.pose.yaw + 0.49, 'Pointer drag pans view');
    await shot('drag-look');
    await page.keyboard.press('r');
    await wait(250);
    await page.keyboard.press('c');
    await wait(180);
    await shot('settings-ui', true);
    await tryLenses();
    await page.locator('#steady').check();
    check(await page.evaluate(() => window.ame.walker.steady), 'Steady camera takes effect');
    await page.locator('#steady').uncheck();
    await page.locator('#close').click();
    await page.keyboard.press('Space');
    await wait(620);
    check((await info()).pose.guide === 1, 'Space starts the guided walk');
    await page.keyboard.press('Space');
    await wait(150);
    check((await info()).pose.guide === 0, 'Space stops the guided walk');
    const download = page.waitForEvent('download', { timeout: 10000 });
    await page.keyboard.press('p');
    const file = await download;
    check(file.suggestedFilename().endsWith('.png'), 'Photo button produces a PNG');
    await file.saveAs(folder + '/photo-button.png');
  }
  if (!quick && !mobile) {
    await page.keyboard.press('r');
    await page.evaluate(() => (window.ame.timing.length = 0));
    await page.keyboard.press('Space');
    await wait(5200);
    const samples = await page.evaluate(() => window.ame.timing.slice(12).sort((a, b) => a - b));
    result.performance = {
      n: samples.length,
      medianMs: samples[Math.floor(samples.length * 0.5)],
      p95Ms: samples[Math.floor(samples.length * 0.95)],
      meanFps: (1000 * samples.length) / samples.reduce((x, y) => x + y, 0),
    };
    console.log('frame time', result.performance);
    await shot('on-the-move');
    await page.keyboard.press('Space');
    await page.evaluate(() => {
      window.ame.paused = true;
      window.ame.goto({});
      window.ame.walker.toggleWalk();
    });
    for (const [name, seconds] of [
      ['walk-01', 6.5],
      ['walk-02', 8.4],
      ['walk-03', 4.4],
      ['walk-04', 3.3],
      ['walk-05', 6.6],
      ['walk-06', 9.5],
    ]) {
      const p = await page.evaluate((n) => window.ame.walkFor(n), seconds);
      result[name] = p;
      await shot(name);
    }
    check(
      result['walk-06'].s > 46 && result['walk-06'].guide === 0,
      'Auto walk passes the car and ends inside the lane',
    );
    await page.evaluate(() => window.ame.walker.toggleWalk());
    const back = await page.evaluate(() => window.ame.walkFor(49));
    check(back.s < -8.7 && back.guide === 0, 'Return walk clears car and stops inside opposite limit');
    await shot('return-end');
    const views = {
      turn: { s: 8.6, pitch: 0.03, yaw: -0.085 },
      reverse: { s: 11, yaw: 3.04, pitch: 0.02 },
      left: { s: 4.44, yaw: 0.94, pitch: -0.04, eye: 1.58, lateral: -0.34 },
      mirror: { s: 2.7, yaw: -0.66, pitch: 0.47 },
      car: { s: 25.1, yaw: -0.38, pitch: -0.15, eye: 1.34, lateral: -1.1 },
      rear: { s: 33.8, yaw: -2.61, pitch: -0.23, eye: 1.45, lateral: -1.24 },
      rain: { s: 0.41, yaw: 0.1, pitch: -0.082, eye: 0.27, lateral: 0.11 },
      curb: { s: 4.26, yaw: -0.68, pitch: -0.74 },
      sky: { s: 2.8, pitch: 0.61, yaw: -0.04 },
      far: { s: 44, pitch: 0.018, yaw: 0.25 },
      road: { s: -0.55, yaw: -0.16, pitch: -0.461 },
      home: { s: -0.72, pitch: 0.036, yaw: -0.063, lateral: 0.018 },
    };
    result.linearViews = {};
    for (const [name, pose] of Object.entries(views)) {
      result.linearViews[name] = await page.evaluate((p) => {
        window.ame.goto(p);
        return window.ame.rig.post.inspectRadiance();
      }, pose);
      await shot(name);
    }
    check(
      Object.values(result.linearViews).every((b) => b.invalid === 0 && b.maximum > 1),
      'All reference views have finite HDR radiance',
    );
    await page.evaluate(() => {
      const a = window.ame;
      a.rig.post.settings.scattering = 0;
      a.draw(0, false);
    });
    await shot('no-scattering');
    await page.evaluate(() => {
      window.ame.rig.post.settings.scattering = 1;
      window.ame.rig.uniforms.uBounce.value = 0;
      window.ame.draw(0, false);
    });
    await shot('no-bounce');
    await page.evaluate(() => {
      window.ame.rig.uniforms.uBounce.value = 1.13;
      window.ame.rig.ctx.road.material.userData.surface.uReflect.value = 0;
      window.ame.draw(0, false);
    });
    await shot('no-reflection');
    await page.evaluate(() => {
      const a = window.ame;
      a.rig.ctx.road.material.userData.surface.uReflect.value = 1;
      a.rig.ctx.road.material.userData.surface.uRain.value = 0;
      a.draw(0, false);
    });
    await shot('dry');
    await page.evaluate(() => {
      const a = window.ame;
      a.rig.ctx.road.material.userData.surface.uRain.value = 1;
      a.rig.ctx.road.material.userData.surface.uSurfaceView.value = 1;
      a.draw(0, false);
    });
    await shot('roughness');
    await page.evaluate(() => {
      const a = window.ame;
      a.rig.ctx.road.material.userData.surface.uSurfaceView.value = 0;
      a.rig.uniforms.uLightingView.value = 2;
      a.draw();
    });
    await shot('bounce-debug');
    await page.evaluate(() => {
      const a = window.ame;
      a.rig.uniforms.uLightingView.value = 0;
      a.goto({ s: 25.85, yaw: -0.31, pitch: -0.39, eye: 1.04, lateral: -0.8 });
    });
    await shot('tyres');
    await page.evaluate(() => {
      const a = window.ame;
      a.rig.uniforms.uGround.value = 0;
      a.draw(0, false);
    });
    await shot('no-contact');
    await page.evaluate(() => {
      const a = window.ame;
      a.rig.uniforms.uGround.value = 1;
      a.goto({ s: 0.82, yaw: 0.01, pitch: -0.39 });
    });
    await shot('wet-glints');
    await page.evaluate(() => {
      const a = window.ame;
      a.rig.uniforms.uLampsOn.value = 0;
      a.rig.uniforms.uSourceGain.value = 0;
      for (const h of a.rig.halos) h.visible = false;
      a.draw(0, false);
    });
    await shot('no-lamps');
    await page.evaluate(() => {
      const a = window.ame;
      a.rig.uniforms.uLampsOn.value = 1;
      a.rig.uniforms.uSourceGain.value = 1;
      for (const h of a.rig.halos) h.visible = true;
    });
    await page.evaluate(() => {
      const a = window.ame;
      a.rig.uniforms.uLightingView.value = 0;
      a.goto({ s: 4, pitch: 1.1 });
    });
    const sky = await info();
    await page.evaluate(() => {
      const a = window.ame;
      a.walker.teleport({ s: 5, pitch: -0.52, yaw: 0.81 });
      a.draw(0.016, false);
    });
    const first = await info();
    await page.evaluate(() => {
      for (let i = 0; i < 18; i++) window.ame.draw(0.1, false);
    });
    const adapted = await info();
    result.adaptation = [sky, first, adapted].map((v) => ({
      exposure: v.exposure,
      goal: v.goal,
      logLuminance: v.logLuminance,
    }));
    check(
      first.goal > sky.goal + 0.2 && first.exposure < first.goal && adapted.exposure > first.exposure,
      'Exposure responds gradually from sky to shadow',
    );
    check(
      result.metrics.home.mean > result.metrics['no-scattering'].mean + 0.1,
      'Light scattering adds to the fixed-exposure frame',
    );
    check(
      result.metrics['no-contact'].mean > result.metrics.tyres.mean + 0.018,
      'Ground visibility darkens the shadows at the tyres',
    );
    check(
      result.metrics['wet-glints'].mean > result.metrics['no-lamps'].mean + 0.35,
      'Practical lights contribute to the wet road view',
    );
    check(
      result.metrics.home.mean > result.metrics['no-reflection'].mean + 0.2,
      'Live reflection contributes to the fixed-exposure frame',
    );
    check(
      result.metrics.home.mean > result.metrics['no-bounce'].mean + 0.35,
      'Removing bounce darkens the fixed-exposure frame',
    );
    const pairs = [
      ['home', 'dry'],
      ['home', 'no-reflection'],
      ['home', 'no-scattering'],
      ['home', 'no-bounce'],
      ['wet-glints', 'no-lamps'],
      ['tyres', 'no-contact'],
    ];
    check(
      pairs.every(([a, b]) => result.exposures[a] > 0 && result.exposures[a] === result.exposures[b]),
      'All six effect comparisons use identical exposure within each pair',
    );
  }
  check(result.errors.length === 0, 'No runtime, asset or shader errors');
  check(result.warnings.length === 0, 'No browser or WebGL warnings');
  check(result.external.length === 0, 'No external requests');
} finally {
  await writeFile(folder + '/report.json', JSON.stringify(result, null, 2) + '\n');
  await browser.close();
  local?.server.close();
}
