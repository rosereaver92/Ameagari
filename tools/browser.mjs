import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';
const paths = [
  process.env.AMEAGARI_BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];
export async function launch() {
  const executablePath = paths.find((v) => v && existsSync(v));
  if (!executablePath) throw Error('Set AMEAGARI_BROWSER to a local Chrome / Chromium executable.');
  return await chromium.launch({
    executablePath,
    headless: true,
    args: [
      '--enable-gpu',
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding',
    ],
  });
}
export function gpuInfo() {
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return { available: false };
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  return {
    available: true,
    renderer: ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
    version: gl.getParameter(gl.SHADING_LANGUAGE_VERSION),
    textures: gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS),
    samples: gl.getParameter(gl.MAX_SAMPLES),
    halfFloat: !!gl.getExtension('EXT_color_buffer_float'),
    max3d: gl.getParameter(gl.MAX_3D_TEXTURE_SIZE),
  };
}
if (process.argv.includes('--probe')) {
  const browser = await launch();
  try {
    const page = await browser.newPage();
    console.log(browser.version(), await page.evaluate(gpuInfo));
  } finally {
    await browser.close();
  }
}
