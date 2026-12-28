// Repack licensed scans into browser textures. Run with the path to the downloaded maps.
import { readFile, mkdir, writeFile, readdir, copyFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { FloatType } from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

const ref = process.argv[2];
if (!ref) throw Error('Provide the folder of original maps listed in tools/input-manifest.json');
const dest = 'public/surface';
const files = [
  ['asphalt', 'asphalt_04', '2k', 128],
  ['patch', 'asphalt_02', '1k', 128],
  ['bark', 'japanese_cedar_bark', '1k', 148],
  ['wood', 'wood_planks_grey', '1k', 178],
  ['concrete', 'concrete_wall_004', '1k', 186],
  ['plaster', 'plastered_wall_05', '1k', 191],
  ['metal', 'metal_plate_02', '1k', 168],
];
await mkdir(dest, { recursive: true });
await copyFile(join(ref, 'belfast_sunset_puresky_2k.hdr'), 'public/dusk.hdr');

for (const [label, id, res, value] of files) {
  const name = (kind) => id + '_' + kind + '_' + res + '.jpg';
  const input = (kind) => join(ref, name(kind));
  const im = sharp(input('diff'));
  const { channels } = await im.stats();
  const avg = channels.map((ch) => ch.mean);
  const mean = avg.reduce((a, b) => a + b) / 3;
  const contrast =
    label === 'concrete'
      ? 1.45
      : label === 'plaster'
        ? 1.28
        : label === 'metal'
          ? 0.81
          : Math.min(1.63, value / mean);
  const offset = avg.map((m) => value - contrast * (m * 0.76 + mean * 0.24));
  await im
    .linear([contrast, contrast, contrast], offset)
    .webp({ quality: 91, effort: 5 })
    .toFile(join(dest, label + '.webp'));
  await sharp(input('nor_gl'))
    .webp({ quality: 91, effort: 5, smartSubsample: true })
    .toFile(join(dest, label + '-n.webp'));
  console.log(id, avg.map(Math.round), contrast.toFixed(2));
  if (label === 'asphalt' || label === 'patch') {
    const { data: arm, info } = await sharp(input('arm')).raw().toBuffer({ resolveWithObject: true });
    const { data: h } = await sharp(input('disp')).greyscale().raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < h.length; i++) arm[i * 3 + 2] = h[i];
    await sharp(arm, { raw: { width: info.width, height: info.height, channels: 3 } })
      .webp({ quality: 93, smartSubsample: true })
      .toFile(join(dest, label + '-arh.webp'));
  }
}
if (process.argv.includes('--preview')) {
  for (const file of (await readdir(ref)).filter((v) => v.endsWith('.hdr'))) {
    const buffer = await readFile(join(ref, file));
    const { data, width, height } = new HDRLoader()
      .setDataType(FloatType)
      .parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
    const pix = Buffer.alloc((width * height * 3) / 2);
    const stats = [];
    let max = 0,
      xBest = 0;
    for (let y = 0; y < height / 2; y += 32) {
      let r = 0,
        g = 0,
        b = 0;
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        if (data[i] > max) {
          max = data[i];
          xBest = x / width;
        }
      }
      stats.push([(y * 180) / height, r / width, g / width, b / width].map((x) => Number(x.toFixed(3))));
    }
    const ex = 0.28 / stats[6][2];
    console.log(
      file,
      stats.filter((_, i) => [0, 6, 12, 15].includes(i)),
      { max, xBest, ex },
    );
    for (let i = 0; i < pix.length / 3; i++)
      for (let j = 0; j < 3; j++) {
        const col = data[i * 4 + j] * ex;
        pix[i * 3 + j] = Math.min(255, 255 * Math.pow(col / (0.72 + col), 0.4545));
      }
    await sharp(pix, { raw: { width, height: height / 2, channels: 3 } })
      .resize(960)
      .jpeg({ quality: 94 })
      .toFile(join(ref, file + '.jpg'));
  }
}
const urls = files.map(([label, id, res]) => ({
  label,
  id,
  source: 'https://polyhaven.com/a/' + id,
  maps: ['diff', 'nor_gl', ...(['asphalt', 'patch'].includes(label) ? ['arm', 'disp'] : [])].map(
    (m) =>
      'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/' +
      res +
      '/' +
      id +
      '/' +
      id +
      '_' +
      m +
      '_' +
      res +
      '.jpg',
  ),
}));
await writeFile('tools/surface-sources.json', JSON.stringify(urls, null, 2) + '\n');
