import * as T from 'three';
import { layout } from './layout.js';
import { loadTextures, loadPanorama } from './assets.js';
import { makeSky } from './sky.js';
import { buildGreenery } from './greenery.js';
import { buildHouses } from './houses.js';
import { buildUtilities } from './utilities.js';
import { buildCurbs } from './curbs.js';
import { buildAsphalt } from './road-surface.js';
import { collectLights, clusterLights } from './emitters.js';
import { distance } from './distance.js';

export async function makeWorld(renderer, { low = false, progress = () => {} } = {}) {
  const scene = new T.Scene();
  const [images, hdr] = await Promise.all([loadTextures(), loadPanorama()]);
  progress(0.21);
  const ctx = { ...layout(scene), ...images, ...collectLights(), obstacles: [], localReflections: [] };
  const sky = makeSky(renderer, scene, hdr, low);
  progress(0.33);
  const finishes = await buildHouses(ctx);
  progress(0.43);
  const planting = buildGreenery(ctx);
  await buildUtilities(ctx);
  progress(0.6);
  const drainSections = buildCurbs(ctx);
  const road = buildAsphalt(ctx);
  distance(ctx, finishes);
  scene.updateMatrixWorld(true);
  scene.matrixWorldAutoUpdate = false;
  const clusters = clusterLights(ctx.sources);
  const stats = {
    triangles: 0,
    meshes: 0,
    materials: 0,
    houses: ctx.plots.length,
    crossStreetHouses: 6,
    planting,
    drainSections,
    poles: ctx.poles.length,
    emitters: ctx.sources.length,
    lampTypes: ctx.sources.reduce((n, s) => {
      n[s.type] = (n[s.type] || 0) + 1;
      return n;
    }, {}),
    busiestLightCluster: clusters.maxInRow,
  };
  const set = new Set();
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const geo = o.geometry;
    set.add(o.material);
    stats.meshes++;
    stats.triangles += ((geo.index?.count || geo.attributes.position.count) / 3) * (o.count || 1);
  });
  stats.materials = set.size;
  progress(0.71);
  Object.assign(ctx, { road, sky, clusters, stats });
  return ctx;
}
