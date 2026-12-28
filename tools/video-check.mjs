// Independent decode of the delivered MP4. Scan every frame for blank
// pictures and large jumps. Motion is measured on reduced 8-bit luma.
import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const trial = process.argv.includes('--short');
const file = trial ? 'qa/movie/check.mp4' : 'dist/Ameagari.mp4';
const read = async (path) => JSON.parse(await readFile(path, 'utf8'));
const captured = await read(trial ? 'qa/movie/test.json' : 'qa/movie/report.json');
const probe = JSON.parse(
  execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'stream=codec_type,codec_name,width,height,pix_fmt,color_space,color_range,avg_frame_rate,sample_rate,channels,duration,nb_frames',
      '-of',
      'json',
      file,
    ],
    { windowsHide: true, encoding: 'utf8' },
  ),
);
const video = probe.streams.find((e) => e.codec_type === 'video');
const audio = probe.streams.find((e) => e.codec_type === 'audio');
assert.equal(video.codec_name, 'h264');
assert.equal(audio.codec_name, 'aac');
assert.equal(Number(audio.sample_rate), 48000);
assert.equal(audio.channels, 2);
assert.equal(video.color_space, 'bt709');
assert.equal(Number(video.nb_frames), captured.total);
assert.equal(video.avg_frame_rate, captured.fps + '/1');
assert.deepEqual([video.width, video.height], captured.output);
assert.ok(Math.abs(Number(video.duration) - captured.duration) < 0.001);
assert.ok(Math.abs(Number(audio.duration) - captured.duration) < 0.025);
const dig = async (path) =>
  createHash('sha256')
    .update(await readFile(path))
    .digest('hex');
assert.equal(await dig(file), captured.videoSHA256);
assert.equal(await dig('dist/Ameagari.html'), captured.htmlSHA256);
const decode = (...args) =>
  execFileSync('ffmpeg', ['-hide_banner', '-v', 'error', '-xerror', '-i', file, ...args, 'pipe:1'], {
    windowsHide: true,
    maxBuffer: 128 * 1024 * 1024,
  });
const width = 192,
  height = 108,
  stride = width * height;
const decoded = decode(
  '-map',
  '0:v:0',
  '-an',
  '-vf',
  'scale=192:108:flags=area,format=gray',
  '-fps_mode',
  'passthrough',
  '-f',
  'rawvideo',
);
assert.equal(decoded.length, captured.total * stride);
const means = [],
  diffs = [],
  contrasts = [];
for (let j = 0; j < captured.total; j++) {
  let mean = 0,
    d = 0,
    squares = 0;
  for (let k = 0; k < stride; k++) {
    const i = stride * j + k,
      v = decoded[i];
    mean += v;
    squares += v * v;
    if (j) d += Math.abs(v - decoded[i - stride]);
  }
  means.push(mean / stride);
  contrasts.push(Math.sqrt(squares / stride - (mean / stride) ** 2));
  if (j) diffs.push(d / stride);
}
const pcm = decode('-map', '0:a:0', '-vn', '-c:a', 'pcm_f32le', '-f', 'f32le');
const samples = new Float32Array(pcm.buffer, pcm.byteOffset, pcm.length / 4);
let peak = 0,
  sum = 0;
for (const n of samples) {
  peak = Math.max(peak, Math.abs(n));
  sum += n * n;
}
const dB = (a) => Number((20 * Math.log10(a)).toFixed(3));
const quantile = (a, q) => a.toSorted((x, y) => x - y)[Math.floor((a.length - 1) * q)];
const stats = {
  video,
  audio,
  videoSHA256: captured.videoSHA256,
  htmlSHA256: captured.htmlSHA256,
  decodedFrames: decoded.length / stride,
  lumaAnalysisSize: [width, height],
  minAverage: Math.min(...means),
  maxAverage: Math.max(...means),
  minDeviation: Math.min(...contrasts),
  p50Change: quantile(diffs, 0.5),
  p99Change: quantile(diffs, 0.99),
  maxChange: Math.max(...diffs),
  largestChangeAtFrame: diffs.indexOf(Math.max(...diffs)) + 1,
  decodedSamplesPerChannel: samples.length / 2,
  peakDbFS: dB(peak),
  rmsDbFS: dB(Math.sqrt(sum / samples.length)),
};
console.log(stats);
assert.ok(
  stats.minAverage > 15 && stats.maxAverage < 190 && stats.minDeviation > 10,
  'Blank or clipped picture',
);
assert.ok(stats.p50Change > 0.05 && stats.maxChange < 40, 'Still or severe discontinuity');
assert.ok(peak > 0.01 && peak < 0.995 && stats.rmsDbFS > -48, 'Silent or clipping audio');
assert.ok(Math.abs(stats.decodedSamplesPerChannel / 48000 - captured.duration) < 0.03, 'Audio duration');
stats.passed = true;
await writeFile(
  trial ? 'qa/movie/test-decode.json' : 'qa/movie/decode.json',
  JSON.stringify(stats, null, 2) + '\n',
);
