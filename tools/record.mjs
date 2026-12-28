import { launch } from './browser.mjs';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const preview = process.argv.includes('--short');
const fps = preview ? 30 : 60,
  total = preview ? 150 : 2295,
  delay = fps;
const file = preview ? 'qa/movie/check.mp4' : 'dist/Ameagari.mp4';
const viewport = preview ? { width: 1280, height: 720 } : { width: 2560, height: 1440 };
const W = preview ? 1280 : 1920,
  H = preview ? 720 : 1080;
const report = { fps, total, delay, viewport, output: [W, H], frames: [], issues: [], network: [] };
await mkdir('qa/movie', { recursive: true });
const browser = await launch();
let pipe;
try {
  const path = resolve('dist', 'Ameagari.html');
  report.htmlSHA256 = createHash('sha256')
    .update(await readFile(path))
    .digest('hex');
  const page = await browser.newPage({
    viewport,
    deviceScaleFactor: 1,
    reducedMotion: 'no-preference',
    offline: true,
  });
  page.on('pageerror', (e) => report.issues.push(e.message.slice(0, 200)));
  page.on('console', (m) => {
    if (['warning', 'error'].includes(m.type())) report.issues.push(m.text().slice(0, 350));
  });
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) report.network.push(new URL(req.url()).origin);
  });
  await page.goto(pathToFileURL(path).href + '?qa=1&quality=ultra', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.ameLoaded || window.ameError, null, { timeout: 60000 });
  if (await page.evaluate(() => window.ameError)) throw Error(await page.evaluate(() => window.ameError));
  report.start = await page.evaluate(() => {
    const a = window.ame;
    a.paused = true;
    a.goto({});
    return a.info();
  });
  const samples = [];
  await page.exposeFunction('sendFoley', (s) => {
    samples.push(Buffer.from(s, 'base64'));
  });
  await page.addScriptTag({ content: await readFile('tools/record-audio.js', 'utf8') });
  report.sound = await page.evaluate((cfg) => window.renderFoley(cfg), {
    fps,
    total: preview ? fps * 39 : total,
    delay,
  });
  const pcm = Buffer.concat(samples);
  assert.equal(pcm.length, report.sound.frames * 4);
  console.log('Foley', report.sound);
  const audioFile = 'qa/movie/ambience.pcm';
  await writeFile(audioFile, pcm);
  const filter =
    'scale=' +
    W +
    ':' +
    H +
    ':flags=lanczos:in_color_matrix=bt601:out_color_matrix=bt709:in_range=pc:out_range=tv,format=yuv420p';
  const params = [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-f',
    'image2pipe',
    '-c:v',
    'mjpeg',
    '-framerate',
    String(fps),
    '-i',
    'pipe:0',
    '-f',
    's16le',
    '-ar',
    '48000',
    '-ac',
    '2',
    '-i',
    audioFile,
    '-map',
    '0:v',
    '-map',
    '1:a',
    '-vf',
    filter,
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-threads',
    '6',
    '-crf',
    '17',
    '-profile:v',
    'high',
    '-colorspace',
    'bt709',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    '-c:a',
    'aac',
    '-b:a',
    '192k',
    '-movflags',
    '+faststart',
    '-shortest',
    file,
  ];
  const proc = spawn('ffmpeg', params, { windowsHide: true, stdio: ['pipe', 'ignore', 'inherit'] });
  const closed = once(proc, 'close');
  pipe = proc.stdin;
  let broken;
  pipe.on('error', (e) => {
    broken = e;
  });
  let last;
  const start = Date.now();
  for (let i = 0; i < total; i++) {
    if (broken) throw broken;
    const frame = await page.evaluate(
      ({ dt, begin }) => {
        const a = window.ame;
        if (begin) a.walker.toggleWalk();
        const p = a.frame(dt);
        if (window.ameError) throw Error(window.ameError);
        return { pose: p, data: document.getElementById('scene').toDataURL('image/jpeg', 0.965).split(',')[1] };
      },
      { dt: 1 / fps, begin: i === delay },
    );
    const bytes = Buffer.from(frame.data, 'base64');
    if (bytes.length < 18000) throw Error('Missing frame ' + i);
    if (!pipe.write(bytes)) await once(pipe, 'drain');
    if (i % Math.round(fps * 5) === 0 || i === total - 1) {
      console.log(
        i + '/' + total,
        frame.pose.s.toFixed(2) + ' m',
        Math.round((Date.now() - start) / 1000) + ' s',
      );
      report.frames.push({ frame: i, pose: frame.pose });
      await writeFile('qa/movie/station-' + String(i).padStart(4, '0') + '.jpg', bytes);
    }
    last = frame.pose;
  }
  pipe.end();
  const [code] = await closed;
  assert.equal(code, 0, 'FFmpeg encoding failed');
  if (!preview) assert.ok(last.s >= 46.85 && !last.guide, 'The walker stopped too early');
  assert.equal(report.network.length, 0);
  assert.deepEqual(report.issues, []);
  report.end = last;
  report.duration = total / fps;
  report.videoSHA256 = createHash('sha256')
    .update(await readFile(file))
    .digest('hex');
  await writeFile(
    preview ? 'qa/movie/test.json' : 'qa/movie/report.json',
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log('Saved', file);
} finally {
  pipe?.destroy();
  await browser.close();
}
