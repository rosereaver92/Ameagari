// Confirm that the deliverables and independent measurements all belong
// to the same offline build. Pure Node, so it also runs in the extracted ZIP.
import { readFile, stat, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const digest = async (f) =>
  createHash('sha256')
    .update(await readFile(f))
    .digest('hex');
const json = async (f) => JSON.parse((await readFile(f, 'utf8')).replace(/^\uFEFF/, ''));
const report = (base) => json('qa/' + base + '.json');
const manifest = 'SHA256SUMS.txt';
if (existsSync(manifest)) {
  const paths = new Set();
  for (const line of (await readFile(manifest, 'ascii')).trim().split(/\r?\n/)) {
    const entry = /^([\da-f]{64}) {2}([a-zA-Z0-9._/-]+)$/.exec(line);
    assert.ok(
      entry?.[2].split('/').every((part) => part && part !== '.' && part !== '..'),
      'Unexpected file in manifest',
    );
    const [, hash, path] = entry;
    assert.ok(!paths.has(path), 'Duplicate file name');
    paths.add(path);
    assert.equal(await digest(path), hash, path + ' changed since packaging');
  }
  assert.ok(
    [
      'dist/Ameagari.html',
      'dist/Light-study.html',
      'src/main.js',
      'public/radiance.bin',
      'README.md',
      'VALIDATION.md',
    ].every((p) => paths.has(p)),
  );
  console.log('PASS', paths.size, 'file hashes matched the archive manifest.');
}
const sha = await digest('dist/Ameagari.html');
const firefox = await report('firefox/report');
const match = await report('firefox/match');
assert.ok(firefox.passed && match.passed && !match.issues.length && !firefox.glError);
assert.ok(firefox.htmlSHA256 === sha && match.htmlSHA256 === sha && match.samples.length === 3);
for (const [i, item] of match.samples.entries()) {
  assert.equal(await digest('qa/firefox/' + i + '.jpg'), item.firefoxSHA256);
  assert.equal(firefox.captures[i].sha256, item.firefoxSHA256);
  assert.equal(await digest('qa/firefox/chrome-' + i + '.jpg'), item.chromeSHA256);
}
const rough = await report('roughness');
assert.ok(rough.passed && rough.htmlSHA256 === sha && rough.counts.length === 28);
assert.equal(rough.issues.length + rough.network.length, 0);
const { puddle, wetPavement, dryingPavement, rainDisabled } = rough.stats;
assert.ok(puddle.p95 < wetPavement.p05 && wetPavement.p95 < dryingPavement.p05);
assert.ok(rainDisabled.median > dryingPavement.median);
const cost = await report('performance');
assert.equal(cost.htmlSHA256, sha);
assert.equal(cost.runs.length, 4);
assert.equal(cost.issues.length + cost.network.length, 0);
assert.ok(cost.runs.every((r) => r.samples.length === 144 && r.completedMS.p50 > 0));
const [
  lighting,
  ground,
  desktop,
  touch,
  normal,
  local,
  mirrors,
  photos,
  proof,
  viewer,
  movie,
  encoded,
  clearance,
  street,
] = await Promise.all(
  [
    'bake',
    'contacts',
    'offline/report',
    'mobile/report',
    'accept/report',
    'live/report',
    'reflection',
    'stills',
    'differences',
    'comparison/report',
    'movie/report',
    'movie/decode',
    'clearance',
    'utilities',
  ].map(report),
);
for (const check of [desktop, touch, normal, mirrors, photos, proof, movie, encoded]) {
  assert.equal(check.htmlSHA256, sha, 'Different version of HTML from measurement');
}
assert.equal(await digest('dist/Light-study.html'), viewer.studySHA256);
assert.deepEqual(lighting.scene, ground.scene);
assert.deepEqual(lighting.stats, ground.stats);
assert.equal(lighting.diffuseBounces, 2);
assert.equal(lighting.sampleCount, 2048);
assert.equal(lighting.primaryRays, proof.probes * proof.rays);
assert.equal(ground.taps, 96);
assert.equal((await stat('public/radiance.bin')).size, lighting.compressedBytes);
assert.equal((await stat('public/contact.webp')).size, ground.bytes);
assert.equal((await readdir('raw')).length, 19);
for (const v of await json('tools/input-manifest.json')) {
  assert.match(v.file, /^\w+\.(jpg|hdr)$/);
  assert.equal(await digest('raw/' + v.file), v.sha256);
}
for (const set of [desktop, touch, local]) {
  for (const [k, v] of Object.entries(lighting.scene)) assert.deepEqual(set.initial[k], v);
  assert.ok(!set.quick && set.checks.length >= (set.mobile ? 12 : 23));
  assert.deepEqual(
    set.lenses.map((l) => l.lens),
    [30, 50, 0],
  );
  assert.equal(set.linear.invalid, 0);
  assert.equal(set.errors.length + set.warnings.length + set.external.length, 0);
}
assert.ok(desktop.offline && touch.offline && touch.mobile && !local.offline && !desktop.mobile);
assert.equal(Object.keys(desktop.linearViews).length, 12);
assert.ok(Object.values(desktop.linearViews).every((x) => x.invalid === 0 && x.maximum > 1));
assert.equal(normal.errors.length + normal.warnings.length + normal.network.length, 0);
assert.ok(!normal.failure && normal.checks.length >= 18 && normal.walkSeconds > 34);
const raf = await report('accept/raf-times');
assert.equal(raf.length, normal.frameIntervals.count + 1);
assert.equal(
  normal.frameIntervals.meanFPS,
  Number((((raf.length - 1) * 1000) / (raf.at(-1) - raf[0])).toFixed(2)),
);
assert.ok(mirrors.passed && mirrors.rows.length === 7 && mirrors.maxError < 12);
assert.ok(photos.stills.length === 8 && photos.issues.length + photos.external.length === 0);
for (const pic of photos.stills) {
  assert.match(pic.name, /^\d+-[\w-]+$/);
  assert.equal(await digest('dist/Stills/' + pic.name + '.jpg'), pic.sha256);
  assert.deepEqual(pic.size, [3840, 2160]);
  assert.equal(pic.linear.invalid, 0);
}
const comparisons = await report('process/captures');
const revised = {
  turn: proof.hashes['return-end'],
  beams: proof.hashes.tyres,
  joint: photos.stills[7].sha256,
  windscreen: photos.stills[4].sha256,
  screen: photos.stills[2].sha256,
};
for (const [name, hash] of Object.entries(revised)) {
  assert.equal(comparisons[name].rightSHA256, hash, name);
  assert.equal(await digest('qa/process/' + name + '.jpg'), comparisons[name].comparisonSHA256);
}
assert.equal(viewer.screens.length, 2);
assert.equal(viewer.issues.length + viewer.network.length, 0);
assert.ok(viewer.screens.every((r) => r.compared.length === 6 && r.count === 12 && r.overflow <= 1));
assert.equal(proof.validation.length, 6);
for (const pair of proof.validation) {
  assert.equal(pair.exposure, desktop.exposures[pair.enabled]);
  assert.equal(pair.exposure, desktop.exposures[pair.disabled]);
  assert.ok(pair.changedPct > 0.1);
}
assert.ok(clearance.checks.length === 14 && clearance.checks.every((c) => c.clearanceMm > 0));
assert.equal(clearance.visible, 37);
assert.equal(street.groundedTires, 4);
assert.ok(movie.network.length + movie.issues.length === 0 && movie.end.s > 46.85 && movie.end.guide === 0);
assert.ok(encoded.passed && encoded.decodedFrames === movie.total && encoded.videoSHA256 === movie.videoSHA256);
const hasFilm = existsSync('dist/Ameagari.mp4');
if (hasFilm) assert.equal(await digest('dist/Ameagari.mp4'), movie.videoSHA256);
console.log(
  'PASS verified the offline HTML, originals, lighting, geometry, browser reports, 4K photos, comparison page and movie measurements.',
);
console.log('HTML SHA-256', sha);
console.log(hasFilm ? 'Film SHA-256 verified' : 'Film is separate. Checked its reports only.');
