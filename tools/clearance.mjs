// Use the final unmodified mesh builders and real pole transforms to test
// shaft clearance against triangulated architecture and approach sightlines.
import * as T from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildHouses } from '../src/houses.js';
import { distance } from '../src/distance.js';
import { layout } from '../src/layout.js';
import { collectLights } from '../src/emitters.js';
import { buildUtilities } from '../src/utilities.js';
import { buildGreenery } from '../src/greenery.js';
import { guideOffset } from '../src/walker.js';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const ctx = {
  ...layout(new T.Scene()),
  ...collectLights(),
  tex: () => null,
  normal: () => null,
  obstacles: [],
  localReflections: [],
};
const { scene } = ctx;
distance(ctx, buildHouses(ctx));
scene.updateMatrixWorld(true);
function triangles() {
  const parts = [];
  scene.traverse((m) => {
    if (!m.isMesh) return;
    const pos = m.geometry.attributes.position.clone();
    pos.applyMatrix4(m.matrixWorld);
    const g = new T.BufferGeometry().setAttribute('position', pos);
    g.setIndex(m.geometry.index || Array.from({ length: pos.count }, (_, i) => i));
    parts.push(g);
  });
  return new MeshBVH(mergeGeometries(parts), { maxLeafSize: 12 });
}
const architecture = triangles();
const poles = [];
const group = ctx.group;
ctx.group = (...args) => {
  const g = group(...args);
  poles.push(g);
  return g;
};
try {
  const paint = new Proxy({}, { get: (obj, k) => obj[k] ?? (() => {}) });
  globalThis.document = { createElement: () => ({ getContext: () => paint }) };
  buildUtilities(ctx);
} finally {
  delete globalThis.document;
}
const checks = [];
for (const root of poles.filter((g) => g.name.startsWith('Utility pole '))) {
  const base = root.position.clone();
  const span = new T.Line3(base.clone().setY(0.37), base.clone().setY(8.75));
  const box = new T.Box3().setFromPoints([span.start, span.end]).expandByScalar(2);
  let dist = Infinity;
  const closest = new T.Vector3(),
    q = new T.Vector3(),
    candidate = new T.Vector3();
  architecture.shapecast({
    intersectsBounds: (b) => b.intersectsBox(box),
    intersectsTriangle: (tri) => {
      const d = tri.closestPointToSegment(span, candidate, q);
      if (d < dist) {
        dist = d;
        closest.copy(candidate);
      }
      return false;
    },
  });
  // 166 mm is the untapered base radius, conservative over this span.
  checks.push({
    id: root.name,
    station: -base.z,
    axis: base.toArray(),
    nearest: closest.toArray(),
    distance: dist,
    clearanceMm: Math.round((dist - 0.166) * 1000),
  });
}
const m = new T.MeshBasicMaterial();
buildGreenery(ctx, { wood: m, sprays: m, crock: m });
scene.updateMatrixWorld(true);
const bvh = triangles();
const lamps = ctx.sources.filter((l) => l.type === 'headlight');
const views = [];
for (let i = 0; i < 37; i++) {
  const s = -0.72 + 0.72 * i,
    eye = ctx.pos(s, guideOffset(s), 1.625);
  const clear = lamps.map((l) => {
    const ray = new T.Ray(eye, l.position.clone().sub(eye).normalize());
    const hit = bvh.raycastFirst(ray, T.DoubleSide, 0, eye.distanceTo(l.position) - 0.045);
    return !hit;
  });
  views.push({ s, clear });
}
const report = {
  shaftRadius: 0.166,
  verticalSpan: [0.37, 8.75],
  checks,
  views,
  visible: views.filter((v) => v.clear.every(Boolean)).length,
};
await mkdir('qa', { recursive: true });
await writeFile('qa/clearance.json', JSON.stringify(report, null, 2) + '\n');
console.table(checks.map((p) => [p.id, p.station, p.clearanceMm]));
console.log('Simultaneously visible lamps', report.visible, 'of', views.length);
assert.equal(lamps.length, 2);
assert.equal(checks.length, 14);
assert.ok(
  checks.every((p) => Number.isFinite(p.distance) && p.distance > 0.166),
  'Utility shaft meets architecture',
);
assert.equal(report.visible, 37, 'Occluded lamp');
