// Optional cross-engine check with an installed desktop Firefox and a private,
// temporary profile. The app bytes are served on loopback inside a same-origin
// iframe. The parent reads three captures and the length of the default walk.
import { spawn } from 'node:child_process';
import { readFile, writeFile, mkdir, mkdtemp } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import sharp from 'sharp';

async function inspect() {
  const probe = document.createElement('canvas').getContext('webgl2');
  const out = {
    webgl2: !!probe,
    halfFloat: !!probe?.getExtension('EXT_color_buffer_float'),
    browser: navigator.userAgent.match(/Firefox\/[\d.]+/)?.[0],
    views: [],
  };
  try {
    if (!out.webgl2 || !out.halfFloat) throw Error('WebGL 2 with float buffers unavailable in this profile');
    const frame = document.createElement('iframe');
    frame.width = 1152;
    frame.height = 648;
    frame.src = 'street?qa=1&quality=high';
    document.body.append(frame);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const app = frame.contentWindow;
    for (let i = 0; i < 450 && !app.ameLoaded && !app.ameError; i++) await wait(200);
    if (!app.ameLoaded || app.ameError) throw Error(app.ameError || 'Browser did not initialize in time');
    const a = app.ame;
    a.paused = true;
    out.ms = app.ameLoaded;
    out.reduced = app.matchMedia('(prefers-reduced-motion: reduce)').matches;
    out.steady = a.walker.steady;
    out.grain = a.rig.post.settings.grain;
    out.poses = [];
    out.initial = a.info().viewport;
    a.goto({});
    const capture = () =>
      frame.contentDocument.querySelector('canvas#scene').toDataURL('image/jpeg', 0.94).split(',')[1];
    out.poses.push(a.pose());
    out.views.push(capture());
    a.walker.toggleWalk();
    for (let i = 0; i < 37; i++) {
      out.position = a.walkFor(1);
      if (i === 16) {
        out.poses.push(a.pose());
        out.views.push(capture());
      }
      if (i % 6 === 5) await wait(1);
    }
    out.poses.push(a.pose());
    out.views.push(capture());
    out.glError = a.rig.renderer.getContext().getError();
    if (app.ameError) throw Error(app.ameError);
  } catch (e) {
    out.problem = String(e.message).slice(0, 240);
  }
  await fetch('feedback', { method: 'POST', body: JSON.stringify(out) });
}
const exe = [
  process.env.AMEAGARI_FIREFOX,
  'C:/Program Files/Mozilla Firefox/firefox.exe',
  'C:/Program Files (x86)/Mozilla Firefox/firefox.exe',
  '/usr/bin/firefox',
  '/Applications/Firefox.app/Contents/MacOS/firefox',
].find((x) => x && existsSync(x));
if (!exe) throw Error('Set AMEAGARI_FIREFOX to your installed Firefox executable');
const dir = 'qa/firefox';
await mkdir(dir, { recursive: true });
const profile = await mkdtemp(join(tmpdir(), 'ameagari-smoke-'));
const bytes = await readFile('dist/Ameagari.html');
const htmlSHA256 = createHash('sha256').update(bytes).digest('hex');
let done;
const receive = new Promise((resolve) => {
  done = resolve;
});
const path = '/' + randomUUID() + '/';
const http = createServer(async (req, res) => {
  if (req.url === path && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      '<!doctype html><html><head><link rel="icon" href="data:,"></head><body><script>(' +
        inspect.toString() +
        ')()</script></body></html>',
    );
  } else if (req.url === path + 'street?qa=1&quality=high' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(bytes);
  } else if (
    req.url === path + 'feedback' &&
    req.method === 'POST' &&
    req.headers.origin === 'http://127.0.0.1:' + http.address().port &&
    Number(req.headers['content-length']) < 8000000
  ) {
    let payload = '';
    for await (const b of req) payload += b.toString();
    res.end('OK');
    done(JSON.parse(payload));
  } else {
    res.writeHead(404);
    res.end();
  }
});
http.listen(0, '127.0.0.1');
await once(http, 'listening');
const url = 'http://127.0.0.1:' + http.address().port + path;
const child = spawn(exe, ['-no-remote', '-headless', '-profile', profile, url], {
  windowsHide: true,
  stdio: 'ignore',
});
let timeout;
try {
  const answer = await Promise.race([
    receive,
    new Promise((_, reject) => {
      timeout = setTimeout(() => reject(Error('Timed out')), 115000);
    }),
    once(child, 'exit').then(([code]) => {
      throw Error('Browser exited before sending results ' + code);
    }),
  ]);
  const { views, ...fields } = answer;
  const result = { htmlSHA256, ...fields, captures: [] };
  for (const [index, view] of views.entries()) {
    const data = Buffer.from(view, 'base64');
    const image = sharp(data, { limitInputPixels: 3000000 });
    const { width, height } = await image.metadata();
    const deviation = (await image.stats()).channels[0].stdev;
    const sha256 = createHash('sha256').update(data).digest('hex');
    await writeFile(dir + '/' + index + '.jpg', data);
    result.captures.push({ width, height, deviation, sha256 });
  }
  result.passed =
    !fields.problem &&
    fields.glError === 0 &&
    fields.position.s > 46.85 &&
    !fields.position.guide &&
    result.captures.length === 3 &&
    result.captures.every((x) => x.deviation > 20) &&
    new Set(result.captures.map((x) => x.sha256)).size === 3;
  await writeFile(dir + '/report.json', JSON.stringify(result, null, 2) + '\n');
  console.log(result);
  assert.ok(result.passed, fields.problem);
} finally {
  clearTimeout(timeout);
  if (child.exitCode === null) child.kill();
  http.closeAllConnections();
  http.close();
}
