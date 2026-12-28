import * as T from 'three';
import { makeWorld } from './world.js';
import { shadowAtlas } from './emitters.js';
import { applyLighting, localProbes, irradianceGrid } from './lighting.js';
import { makeReflection } from './road-surface.js';
import { optics } from './optics.js';
import { addHaloes } from './haloes.js';
import { lightInAir } from './air.js';

export const qualityModes = {
  eco: { maxPixels: 1024 * 650, mirror: 0.48, msaa: 2, ratio: 1 },
  balanced: { maxPixels: 1600 * 1000, mirror: 0.61, msaa: 2, ratio: 1.15 },
  high: { maxPixels: 2560 * 1440, mirror: 0.77, msaa: 4, ratio: 1.35 },
  ultra: { maxPixels: 3840 * 2160, mirror: 1, msaa: 4, ratio: 1.85 },
};
// Match the long edge of the 36 × 24 mm reference gate. A wide monitor
// crops the short edge. Portrait orientation rotates the gate.
export function verticalFov(aspect, mm = 0) {
  if (mm > 0) return T.MathUtils.radToDeg(2 * Math.atan(18 / (mm * Math.max(1, aspect))));
  return Math.max(64, Math.min(83, 65.5 + Math.max(0, 1.43 - aspect) * 21.5));
}
export async function makeRenderer(canvas, progress = () => {}, mode = 'high', qa = false) {
  const renderer = new T.WebGLRenderer({
    canvas,
    powerPreference: 'high-performance',
    antialias: false,
    preserveDrawingBuffer: qa,
  });
  const gl = renderer.getContext();
  if (!gl.getExtension('EXT_color_buffer_float')) {
    throw new Error(
      'This scene needs WebGL 2 with floating-point render targets. Enable browser hardware acceleration or try a desktop with a recent graphics driver.',
    );
  }
  renderer.info.autoReset = false;
  const camera = new T.PerspectiveCamera(67, 1, 0.038, 148);
  const low = mode === 'eco';
  const [ctx, volume] = await Promise.all([makeWorld(renderer, { low, progress }), irradianceGrid()]);
  const { scene, clusters, road } = ctx;
  const shadows = shadowAtlas(ctx, renderer, clusters, low);
  const uniforms = applyLighting(ctx, clusters, shadows, volume);
  const mirror = makeReflection(ctx, renderer, road);
  const air = lightInAir(ctx, camera, uniforms, low);
  const post = optics(renderer, camera, low, air);
  progress(0.76);
  const locals = localProbes(renderer, ctx, road, low);
  const halos = addHaloes(ctx);
  progress(0.91);
  let frameW = 0,
    frameH = 0,
    focalLength = 0,
    quality = mode;
  function setLens(mm) {
    focalLength = mm === 30 || mm === 50 ? mm : 0;
    camera.fov = verticalFov(camera.aspect, focalLength);
    camera.updateProjectionMatrix();
    post.settings.lens = focalLength ? 0 : 0.016;
  }
  function resize(w, h, newQuality = quality, scale = 1) {
    quality = newQuality;
    const preset = qualityModes[quality];
    const dpr = Math.min(devicePixelRatio || 1, preset.ratio, Math.sqrt(preset.maxPixels / (w * h))) * scale;
    frameW = Math.max(2, Math.floor(w * dpr));
    frameH = Math.max(2, Math.floor(h * dpr));
    renderer.setSize(frameW, frameH, false);
    camera.aspect = w / h;
    setLens(focalLength);
    mirror.resize(frameW * preset.mirror, frameH * preset.mirror);
    post.resize(frameW, frameH, preset.msaa);
  }
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  function draw(dt, time, snap = false) {
    uniforms.uBreeze.value = quiet.matches ? 0 : time;
    road.material.userData.surface.uDrip.value = quiet.matches ? -1 : time;
    renderer.info.reset();
    camera.updateMatrixWorld(true);
    mirror.render(camera);
    renderer.setRenderTarget(post.sceneRT);
    renderer.render(scene, camera);
    post.finish(dt, time, snap);
  }
  function report() {
    return {
      ...ctx.stats,
      ...post.inspect(),
      viewport: [frameW, frameH],
      lensMM: focalLength,
      verticalFov: camera.fov,
      quality,
      drawCalls: renderer.info.render.calls,
      trianglesPerFrame: renderer.info.render.triangles,
      textures: renderer.info.memory.textures,
      programs: renderer.info.programs.length,
    };
  }
  return { renderer, ctx, camera, uniforms, post, locals, halos, resize, setLens, draw, report };
}
