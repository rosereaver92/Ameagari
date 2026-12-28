import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import sharp from 'sharp';
import assert from 'node:assert/strict';

const output = resolve('dist/Light-study.html');
const input = 'qa/offline/';
const report = JSON.parse(await readFile(input + 'report.json'));
assert.ok(
  !report.quick && !report.mobile && report.offline && report.errors.length === 0 && report.checks.length >= 18,
);
const bake = JSON.parse(await readFile('qa/bake.json'));
const digest = createHash('sha256')
  .update(await readFile('dist/Ameagari.html'))
  .digest('hex');
assert.equal(digest, report.htmlSHA256, 'Capture and standalone file differ. Re-run npm run qa:file.');
const entries = [
  [
    'Rain',
    'dry',
    'home',
    'Dry aggregate',
    'After rain',
    'The asphalt is the same mesh in both views. The water mask changes its albedo, micro-normal, roughness and reflection. Look near the inspection cover and under the blue patch of sky.',
  ],
  [
    'Reflections',
    'no-reflection',
    'home',
    'Mirror off',
    'Reflected street',
    'Only the reflected camera contribution changes. Direct specular glints remain. Fine aggregate blurs the street and still water resolves the trees and cables.',
  ],
  [
    'Bounce',
    'no-bounce',
    'home',
    'Indirect bounce off',
    'Indirect bounce on',
    'Look in the shade under the balcony and across the concrete blocks. The view and exposure are held fixed. The direct lamps and sky term are active on both sides.',
  ],
  [
    'Misted air',
    'no-scattering',
    'home',
    'Clear air around lights',
    'Single scattering',
    'Light through the damp air is integrated up to the nearest visible surface. The optical bloom and general distance haze remain in both views.',
  ],
  [
    'Lamps',
    'no-lamps',
    'wet-glints',
    'Direct lights off',
    'Lights on',
    'The direct fixtures, emissive intensity and air glow change together. The reflected camera sees the same switch. The static light volume remains active, including stored bounce.',
  ],
  [
    'Grounding',
    'no-contact',
    'tyres',
    'Contact field off',
    'Contact field on',
    'Look at the underside of the car and the foot of the gatepost. The fine ground visibility field adds local shadow to the broad lighting.',
  ],
];
const views = [
  ['turn', 'Under the wires'],
  ['left', 'Behind the gate'],
  ['curb', 'Planting and drains'],
  ['car', 'The low beams'],
  ['sky', 'Summer cloud'],
  ['rain', '27 cm above the water'],
  ['reverse', 'Looking back'],
  ['walk-06', 'At the far bend'],
  ['return-end', 'Southern turn'],
  ['home', 'Opening · Wide body camera'],
  ['lens-30', 'Same position · 30 mm'],
  ['lens-50', 'Same position · 50 mm'],
];
const assets = {},
  hashes = {},
  validation = [];
const names = [...new Set([...entries.flatMap((row) => [row[1], row[2]]), ...views.map((row) => row[0])])];
await mkdir('dist', { recursive: true });
for (const key of names) {
  const file = await readFile(input + key + '.png');
  const hash = createHash('sha256').update(file).digest('hex');
  hashes[key] = hash;
  const webp = await sharp(file).resize(1600).webp({ quality: 92, effort: 5 }).toBuffer();
  assets[key] = 'data:image/webp;base64,' + webp.toString('base64');
}
for (const [title, disabled, enabled] of entries) {
  assert.ok(
    report.exposures[disabled] > 0 && report.exposures[disabled] === report.exposures[enabled],
    'Exposure mismatch',
  );
  const [a, b] = await Promise.all(
    [disabled, enabled].map((key) =>
      sharp(input + key + '.png')
        .removeAlpha()
        .raw()
        .toBuffer(),
    ),
  );
  assert.equal(a.length, b.length);
  let changed = 0,
    delta = 0,
    roadDelta = 0,
    n = 0;
  for (let i = 0; i < a.length; i += 3) {
    const d = 0.2126 * (b[i] - a[i]) + 0.7152 * (b[i + 1] - a[i + 1]) + 0.0722 * (b[i + 2] - a[i + 2]);
    delta += Math.abs(d);
    if (Math.abs(d) >= 3) changed++;
    const x = ((i / 3) % 1920) / 1920,
      y = Math.floor(i / 3 / 1920) / 1080;
    if (y > 0.67 && Math.abs(x - 0.5) < (y - 0.55) * 0.76) {
      roadDelta += Math.abs(d);
      n++;
    }
  }
  const stat = {
    title,
    disabled,
    enabled,
    exposure: report.exposures[enabled],
    changedPct: (100 * changed) / (a.length / 3),
    meanAbsoluteLumaDelta: delta / (a.length / 3),
    roadAbsoluteLumaDelta: roadDelta / n,
  };
  assert.ok(stat.changedPct > 0.1, 'Insufficient difference in ' + title);
  validation.push(stat);
}
const summary = {
  htmlSHA256: digest,
  hashes,
  validation,
  width: 1920,
  height: 1080,
  linear: report.linear,
  probes: bake.grid.width * bake.grid.height * bake.grid.depth,
  rays: bake.sampleCount,
  clipping: report.metrics.home.whitePct,
};
const data = JSON.stringify({ entries, views, assets, summary });
const page = await readFile('tools/proof.html', 'utf8');
await writeFile(
  output,
  page.replace('/*STUDY_DATA*/null', () => data),
);
await writeFile('qa/differences.json', JSON.stringify(summary, null, 2) + '\n');
console.log('Saved', output, 'with', names.length, 'captures and', validation.length, 'comparisons');
console.table(validation.map((x) => [x.title, x.changedPct.toFixed(2), x.roadAbsoluteLumaDelta.toFixed(2)]));
