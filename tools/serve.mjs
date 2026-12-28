import http from 'node:http';
import fs from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
export const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.hdr': 'application/octet-stream',
  '.bin': 'application/octet-stream',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
};
export async function bundle(entry, mini = false) {
  const x = await build({
    entryPoints: [entry],
    write: false,
    bundle: true,
    target: 'es2022',
    minify: mini,
    format: 'iife',
    legalComments: 'inline',
    logLevel: 'silent',
  });
  return x.outputFiles[0].text;
}
export async function serve({ entry = 'src/main.js', port = 0, template = 'index.html' } = {}) {
  const root = resolve('public') + sep;
  const js = await bundle(entry);
  const html = await fs.readFile(template, 'utf8');
  const server = http.createServer(async (req, res) => {
    const send = (code, mime, data) => {
      res.writeHead(code, {
        'Content-Type': mime,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(data);
    };
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://127.0.0.1/').pathname);
      if (!['GET', 'HEAD'].includes(req.method)) return send(405, 'text/plain', 'Only GET and HEAD');
      if (path === '/' || path === '/index.html') return send(200, mime['.html'], html);
      if (path === '/app.js') return send(200, mime['.js'], js);
      if (path === '/favicon.ico') return send(204, 'image/x-icon', '');
      const filename = resolve(root, '.' + path);
      if (!filename.startsWith(root) || !mime[extname(filename)])
        return send(404, 'text/plain', 'Unknown asset');
      return send(200, mime[extname(filename)], await fs.readFile(filename));
    } catch {
      send(404, 'text/plain', 'Missing asset');
    }
  });
  await new Promise((ok, err) => {
    server.once('error', err);
    server.listen(port, '127.0.0.1', ok);
  });
  return { server, url: 'http://127.0.0.1:' + server.address().port + '/' };
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const local = await serve({ port: Number(process.env.PORT) || 4173 });
  console.log('Ameagari  ·  ' + local.url + '  ·  Ctrl+C stops the preview.');
}
