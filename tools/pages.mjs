// Build the GitHub Pages directory from the exact offline export.
// Only the page shell changes. The renderer and its assets are kept byte-for-byte.
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const base = 'https://rosereaver92.github.io/Ameagari/';
const output = 'dist/pages';
const input = await readFile('dist/Ameagari.html', 'utf8');
const marker = '<script>globalThis.AME_ASSETS=';
const start = input.indexOf(marker);
const sep = input.indexOf(';\n', start);
const end = input.lastIndexOf('</script>');
assert.ok(start > 0 && sep > start && end > sep, 'Missing standalone build. Run npm run build.');
const assets = JSON.parse(input.slice(start + marker.length, sep));
const app = input.slice(sep + 2, end);
assert.ok(app.includes('Three.js Authors') && app.includes('ameLoaded'));
assert.ok(assets['radiance.bin'] && assets['dusk.hdr'] && assets['contact.webp']);
await mkdir(join(output, 'surface'), { recursive: true });
const put = (name, content) => writeFile(join(output, name), content);
let bytes = Buffer.byteLength(app);
for (const [name, uri] of Object.entries(assets)) {
  assert.match(name, /^(?:surface\/)?[\w-]+\.(?:webp|bin|hdr)$/);
  const data = Buffer.from(uri.split(',')[1], 'base64');
  assert.ok(
    data.equals(await readFile(join('public', name))),
    'Rebuild the offline copy after editing ' + name,
  );
  await put(name, data);
  bytes += data.length;
}
await put('app.js', app);
await put('.nojekyll', '');
await sharp('dist/Stills/01-Wakaba.jpg')
  .resize(1200, 630, { fit: 'cover' })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(join(output, 'preview.jpg'));
const description =
  'Walk through a Japanese neighbourhood at dusk, just after a summer shower. Explore on foot or take the guided walk in your browser.';
const meta = [
  '<link rel="canonical" href="' + base + '">',
  '<meta name="description" content="' + description + '">',
  '<meta property="og:type" content="website">',
  '<meta property="og:title" content="Ameagari · A walk after the rain">',
  '<meta property="og:description" content="' + description + '">',
  '<meta property="og:url" content="' + base + '">',
  '<meta property="og:image" content="' + base + 'preview.jpg">',
  '<meta property="og:image:type" content="image/jpeg">',
  '<meta property="og:image:width" content="1200">',
  '<meta property="og:image:height" content="630">',
  '<meta property="og:image:alt" content="A pink sky, glowing windows and a pair of headlights reflected in a rain-soaked Japanese lane.">',
  '<meta name="twitter:card" content="summary_large_image">',
  '<link rel="preload" as="script" href="./app.js">',
  '<link rel="preload" as="image" href="./preview.jpg">',
].join('\n');
const style = `
#loader{background:linear-gradient(180deg,#10132399,#0f111cd4 52%,#0d1221ab),url("./preview.jpg") center / cover no-repeat #101524}
#loader section{text-shadow:0 2px 15px #000}
#loader span{letter-spacing:.12em;opacity:.92}
#loader #gallery{display:block;margin:20px auto;color:#ffdfb9;text-underline-offset:4px;font-size:14px}
#retry[hidden]+#gallery{display:none}
#loader:has(#retry:not([hidden])){overflow:auto}
`;
const boot = `<script>
(() => {
  const status=document.getElementById('status'), bar=document.getElementById('progress');
  const loader=document.getElementById('loader');
  if('PerformanceObserver' in window){
    let loaded=0;
    const activity=new PerformanceObserver(list=>{
      if(bar.value>=.21 || loader.hidden){activity.disconnect();return;}
      for(const item of list.getEntries()) {
        if(/\\.(webp|bin|hdr)$/.test(item.name))loaded+=item.decodedBodySize || 0;
      }
      if(loaded>0){
        const fraction=Math.min(1,loaded/${bytes - Buffer.byteLength(app)});
        bar.value=.04+fraction*.16;
        status.textContent='Loading the street · '+Math.round(100*fraction)+'%';
      }
    });
    activity.observe({entryTypes:['resource']});
  }
})();
</script>
<script src="./app.js" onerror="document.getElementById('status').textContent='The download stopped. Check your connection.';document.getElementById('retry').hidden=false;document.getElementById('retry').onclick=()=>location.reload()"></script>`;
let page = input.slice(0, start) + boot + input.slice(end + '</script>'.length);
page = page
  .replace('</title>', '</title>\n' + meta)
  .replace('</style>', style + '</style>')
  .replace(
    '<span id="status">Preparing the street</span>',
    '<span id="status">Loading the street · ' + Math.ceil(bytes / 1e6) + ' MB</span>',
  )
  .replace(
    'hidden>Try again</button>',
    'hidden>Try again</button>\n    <a id="gallery" href="./Light-study.html">View the stills and lighting study</a>',
  );
assert.ok(page.includes('id="gallery"') && !page.includes('globalThis.AME_ASSETS='));
const study = (await readFile('dist/Light-study.html', 'utf8')).replace(
  '<span class="title">Ameagari</span>',
  '<a class="title" href="./" style="color:inherit;text-underline-offset:5px" aria-label="Return to the walk">Ameagari</a>',
);
await put('Light-study.html', study);
await put('index.html', page);
console.log(
  'Built ' +
    output +
    ' with ' +
    Object.keys(assets).length +
    ' separate assets, ' +
    bytes +
    ' bytes of app and scene data.',
);
