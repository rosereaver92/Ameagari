import fs from 'node:fs/promises';
import { join, relative, extname } from 'node:path';
import { bundle, mime } from './serve.mjs';
const app = await bundle('src/main.js', true);
const page = await fs.readFile('index.html', 'utf8');
await fs.mkdir('dist', { recursive: true });
const assets = {};
for (const entry of await fs.readdir('public', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const filename = join(entry.parentPath, entry.name);
  const id = relative('public', filename).replaceAll('\\', '/');
  if (!mime[extname(id)]) throw Error('Asset type missing for ' + id);
  if (id === 'surface/patch-arh.webp') continue;
  assets[id] = 'data:' + mime[extname(id)] + ';base64,' + (await fs.readFile(filename)).toString('base64');
}
if (!assets['radiance.bin'] || !assets['contact.webp']) throw Error('Run npm run bake first.');
const licenses = (await fs.readFile('node_modules/three/LICENSE', 'utf8')).replaceAll('--', '—');
const script =
  '<script>globalThis.AME_ASSETS=' +
  JSON.stringify(assets) +
  ';\n' +
  app.replace(/<\/script/gi, '<\\/script') +
  '</script>';
const body = page.replace('<script src="./app.js"></script>', () => script);
const single = body.replace('</head>', '<!-- Three.js\n' + licenses + '\n-->\n</head>');
await fs.writeFile('dist/Ameagari.html', single);
console.log(
  'Ready  ·  dist/Ameagari.html  ·  ' +
    (Buffer.byteLength(single) / 1048576).toFixed(2) +
    ' MiB  ·  ' +
    Object.keys(assets).length +
    ' local assets',
);
