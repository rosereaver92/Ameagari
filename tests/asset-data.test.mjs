import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { FloatType } from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import sharp from 'sharp';
import { grid } from '../src/lighting.js';
import { lane } from '../src/layout.js';

test('all nineteen original surface and sky inputs match the recorded byte counts and SHA-256 values', async () => {
  const manifest = JSON.parse(await readFile('tools/input-manifest.json'));
  assert.equal(new Set(manifest.map((v) => v.file)).size, 19);
  for (const item of manifest) {
    assert.match(item.file, /^\w+\.(jpg|hdr)$/);
    assert.ok(
      item.url.startsWith('https://dl.polyhaven.org/file/ph-assets/') && item.url.endsWith('/' + item.file),
    );
    const bytes = await readFile('raw/' + item.file);
    assert.equal(bytes.length, item.bytes, item.file);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), item.sha256, item.file);
  }
});

test('source panorama matches the capture manifest and retains linear HDR values', async () => {
  const data = await readFile('public/dusk.hdr');
  const manifest = JSON.parse(await readFile('tools/input-manifest.json'));
  assert.equal(manifest.length, 19);
  const hdr = manifest.find((m) => m.file.endsWith('.hdr'));
  assert.equal(createHash('sha256').update(data).digest('hex'), hdr.sha256);
  const {
    width,
    height,
    data: p,
  } = new HDRLoader()
    .setDataType(FloatType)
    .parse(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
  assert.deepEqual([width, height], [2048, 1024]);
  let high = 0,
    peak = 0;
  for (let i = 0; i < p.length; i += 4) {
    const v = Math.max(p[i], p[i + 1], p[i + 2]);
    peak = Math.max(peak, v);
    if (v > 1) high++;
  }
  assert.ok(Number.isFinite(peak) && peak > 1 && high > 1000);
});

test('every prepared colour and surface-normal pair has matching dimensions', async () => {
  const sources = JSON.parse(await readFile('tools/surface-sources.json'));
  assert.equal(sources.length, 7);
  for (const { label } of sources) {
    const size = label === 'asphalt' ? 2048 : 1024;
    // The cedar scan is twice as tall as it is wide in both source maps.
    const inputHeight = label === 'bark' ? 2048 : size;
    for (const suffix of label === 'asphalt' ? ['', '-n', '-arh'] : ['', '-n']) {
      const path = 'public/surface/' + label + suffix + '.webp';
      const { width, height, channels } = await sharp(path).metadata();
      assert.deepEqual([width, height, channels], [size, inputHeight, 3], path);
    }
  }
});

test('lighting array covers every slice, gathers cool sky above roofs and warm bounce in the lane', async () => {
  const raw = gunzipSync(await readFile('public/radiance.bin'));
  const { width: w, height: h, depth: d, step, origin } = grid;
  const block = w * h * 4;
  assert.equal(raw.length, w * h * d * 12);
  for (let i = 0; i < d; i++) {
    const moments = raw.subarray((i * 3 + 2) * block, (i * 3 + 3) * block);
    assert.ok(
      moments.some((c) => c > 64),
      'No directional data in slice ' + i,
    );
  }
  let cold = 0,
    warm = 0,
    atEye = 0,
    high = 0;
  for (let s = -8; s < 47; s += 0.5) {
    const x = Math.floor((lane(s) - origin[0]) / step);
    const z = Math.floor((-s - origin[2]) / step);
    const i = (z * 3 * h * w + 4 * w + x) * 4;
    const roof = i + 23 * w * 4;
    if (raw[roof + 2] > raw[roof]) cold++;
    if (raw[i + 3] > raw[i + block + 1]) warm++;
    atEye += raw[i + 2];
    high += raw[roof + 2];
  }
  assert.ok(cold > 90 && warm > 55 && high > 1.15 * atEye, JSON.stringify({ cold, warm, ratio: high / atEye }));
});

test('the fine ground field darkens all four tyre contacts and leaves their pedestrian bypass clear', async () => {
  const { data, info } = await sharp('public/contact.webp')
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  assert.deepEqual([info.width, info.height], [1024, 4096]);
  function value(s, x) {
    const i = Math.floor((12 + lane(s) + x) / 0.0234375);
    const j = Math.floor((72 - s) / 0.0234375);
    return data[j * info.width + i];
  }
  for (const s of [28.93, 31.1]) {
    assert.ok(value(s, -1.1) > 219);
    for (const x of [-0.19, 1.085]) {
      let min = 255;
      for (let u = s - 0.13; u < s + 0.14; u += 0.03)
        for (let j = x - 0.15; j < x + 0.16; j += 0.03) {
          min = Math.min(min, value(u, j));
        }
      assert.ok(min <= 69, 'Missing tyre shadow ' + x + ', ' + s + ' m');
    }
  }
});
