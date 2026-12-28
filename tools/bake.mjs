import { launch, gpuInfo } from './browser.mjs';
import { serve } from './serve.mjs';
import { gunzipSync, gzipSync } from 'node:zlib';
import sharp from 'sharp';
import { filterVolume } from './denoise.mjs';
const contacts = process.argv.includes('--contacts');
import { writeFile, mkdir } from 'node:fs/promises';
const local = await serve({ entry: 'tools/bake-scene.js', template: 'tools/testbed.html' });
const browser = await launch();
try {
  const page = await browser.newPage({ viewport: { width: 256, height: 256 } });
  const parts = [];
  let errors = 0;
  page.on('console', (m) => {
    if (m.type() === 'error' || /context.*lost/i.test(m.text())) errors++;
    if (errors <= 2) console.log(m.type(), m.text().slice(0, 3200));
  });
  page.on('pageerror', (m) => {
    errors++;
    console.error(m.stack);
  });
  await page.exposeFunction(contacts ? 'sendContacts' : 'sendVolume', (data) => {
    parts.push(Buffer.from(data, 'base64'));
  });
  const gpu = await page.evaluate(gpuInfo);
  console.log(gpu);
  if (!gpu.halfFloat) throw Error('Missing float frame buffers');
  const samples = Number(process.argv[2]) || 256;
  await page.goto(local.url + '?samples=' + samples + '&contacts=' + (contacts ? 1 : 0));
  await page.waitForFunction(() => window.done, null, { timeout: 60 * 60 * 1000 });
  const meta = await page.evaluate(() => window.done);
  if (meta.error || errors) throw Error(meta.error || 'Errors during bake');
  await mkdir('qa', { recursive: true });
  if (contacts) {
    const data = Buffer.concat(parts);
    if (!meta.contacts || data.length !== 4194304) throw Error('Incomplete contact bake');
    const map = sharp(data, { raw: { width: 1024, height: 4096, channels: 1 } });
    const { min, max, mean } = (await map.stats()).channels[0];
    for (let y = 1; y < 4096; y++) {
      const end = (y + 1) * 1024;
      if (
        data.subarray(y * 1024, end).equals(data.subarray((y - 1) * 1024, y * 1024)) &&
        data[y * 1024] !== 255 &&
        y % 16 === 0
      )
        throw Error('Repeated scanline ' + y);
    }
    if (min > 100 || max < 249) throw Error('Invalid contact mask');
    const info = await map.blur(0.78).webp({ quality: 96 }).toFile('public/contact.webp');
    delete meta.sampleCount;
    Object.assign(meta, {
      size: [info.width, info.height],
      taps: Math.min(96, Math.max(24, Math.round(samples / 8))),
      min,
      max,
      mean,
      bytes: info.size,
    });
    meta.renderer = gpu.renderer;
    console.log(meta);
    await writeFile('qa/contacts.json', JSON.stringify(meta, null, 2) + '\n');
  } else {
    const data = filterVolume(gunzipSync(Buffer.concat(parts)), meta.grid);
    const gz = gzipSync(data, { level: 8 });
    const { width: w, height: h, depth: d } = meta.grid;
    if (data.length !== w * h * d * 12) throw Error('Incomplete bake');
    const probe = (x, y, z) => {
      const at = ((z * 3 * h + y) * w + x) * 4;
      const c = (idx) => data[at + idx] / 255;
      const sky = [c(0), c(1), c(2)].map((q) => Number((q * q * 1.35).toFixed(5)));
      const bounce = [c(3), c(w * h * 4), c(w * h * 4 + 1)].map((q) => Number((q * q * 1.6).toFixed(5)));
      return { sky, bounce };
    };
    meta.checks = { lane: probe(32, 3, 179), roof: probe(32, 26, 179), canopy: probe(26, 7, 179) };
    meta.denoising = '6-neighbour bilateral filter';
    meta.primaryRays = w * h * d * meta.sampleCount;
    meta.compressedBytes = gz.length;
    meta.renderer = gpu.renderer;
    console.log(meta);
    if (meta.checks.roof.sky[2] < 0.01 || meta.checks.lane.bounce[0] === 0)
      throw Error('Insufficient sky or bounce at check probes');
    await writeFile('public/radiance.bin', gz);
    await writeFile('qa/bake.json', JSON.stringify(meta, null, 2) + '\n');
  }
} finally {
  await browser.close();
  local.server.close();
}
