/**
 * Run with "node tools/utilities-check.mjs". This verifies the actual street
 * mesh builder against the shared layout. The no-op paint context skips only
 * atlas pixel painting. It cannot verify text, colour, shadows or the final
 * camera image. Use the Chrome walkthrough for those.
 */
import assert from 'node:assert/strict';
import * as T from 'three';
import { collectLights } from '../src/emitters.js';
import { layout } from '../src/layout.js';
import { buildUtilities } from '../src/utilities.js';

const scene = new T.Scene();
const map = new T.Texture(),
  normalMap = new T.Texture();
const ctx = {
  ...layout(scene),
  ...collectLights(),
  localReflections: [],
  obstacles: [],
  tex: () => map,
  normal: () => normalMap,
};
const original = globalThis.document;
const noop = () => {};
try {
  const paint = new Proxy({}, { get: (target, key) => target[key] ?? noop });
  globalThis.document = { createElement: () => ({ getContext: () => paint }) };
  buildUtilities(ctx);
} finally {
  if (original === undefined) delete globalThis.document;
  else globalThis.document = original;
}
scene.updateMatrixWorld(true);
const lamps = ctx.sources.filter((light) => light.type === 'street');
const heads = ctx.sources.filter((light) => light.type === 'headlight');
assert.equal(lamps.length, ctx.poles.filter((p) => p.lamp).length);
assert.equal(heads.length, 2);
assert.equal(ctx.localReflections.length, 2);
for (const probe of ctx.localReflections) {
  for (const coating of probe.materials) {
    assert(
      scene.children.some((mesh) => mesh.material === coating),
      'Missing local probe material after batching',
    );
  }
}
for (const light of ctx.sources) {
  assert(Math.abs(light.axis.length() - 1) < 1e-5, 'Unnormalised lamp direction');
  assert(light.axis.y < 0, 'Expected a downward tilt');
  if (light.type === 'headlight') assert(light.axis.z > 0.95, 'Headlamp points away from the approach');
}
const origin = ctx.pos(30, 0.46);
const right = heads[1].position.clone().sub(heads[0].position).normalize();
const forward = right
  .clone()
  .cross(new T.Vector3(0, 1, 0))
  .normalize();
const car = new T.Box3(),
  body = new T.Box3(),
  wheels = new Set(),
  bikePoints = [];
const a = new T.Vector3(),
  b = new T.Vector3(),
  c = new T.Vector3();
let triangles = 0,
  vertices = 0,
  wireHeight = Infinity;
for (const mesh of scene.children) {
  assert(mesh.userData.batched, `Unbatched geometry in ${mesh.name}`);
  const { position, normal } = mesh.geometry.attributes;
  const idx = mesh.geometry.index.array;
  for (const attr of Object.values(mesh.geometry.attributes)) {
    assert.equal(attr.count, position.count);
    assert(attr.array.every(Number.isFinite), `Non-finite buffer in ${mesh.name}`);
  }
  vertices += position.count;
  for (let i = 0; i < position.count; i++) {
    assert(
      Math.abs(a.fromBufferAttribute(normal, i).lengthSq() - 1) < 0.00001,
      `Invalid normal in ${mesh.name}`,
    );
    a.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
    if (mesh.name === 'Catenaries and service drops') wireHeight = Math.min(wireHeight, a.y);
    if (mesh.name === 'Parked bicycles') bikePoints.push([-a.z, Math.abs(a.x - ctx.lane(-a.z)), a.y]);
    if (mesh.name !== 'Kei hatchback') continue;
    a.sub(origin);
    b.set(a.dot(right), a.y, a.dot(forward));
    car.expandByPoint(b);
    if (b.y < 0.865) body.expandByPoint(b);
    if (Math.abs(b.y) < 0.003 && Math.abs(b.x) > 0.48 && Math.abs(b.z) > 1)
      wheels.add(`${Math.sign(b.x)}/${Math.sign(b.z)}`);
  }
  assert.equal(idx.length % 3, 0);
  for (let i = 0; i < idx.length; i += 3) {
    const u = idx[i],
      v = idx[i + 1],
      w = idx[i + 2];
    assert(Math.max(u, v, w) < position.count, `Broken index in ${mesh.name}`);
    a.fromBufferAttribute(position, u);
    b.fromBufferAttribute(position, v).sub(a);
    c.fromBufferAttribute(position, w).sub(a);
    a.crossVectors(b, c);
    assert(a.lengthSq() > 1e-22, `Collapsed face in ${mesh.name}`);
    b.fromBufferAttribute(normal, u)
      .add(c.fromBufferAttribute(normal, v))
      .add(c.fromBufferAttribute(normal, w))
      .normalize();
    assert(a.dot(b) >= -1e-6, `Folded face in ${mesh.name}`);
    triangles++;
  }
}
assert(triangles > 0 && triangles <= 550000, 'Utility geometry budget');
assert(Number.isFinite(wireHeight) && wireHeight > 4, 'Wire clearance over the walking corridor');
assert.equal(wheels.size, 4, 'Not all four tires meet the road');
assert(car.min.y > -0.002 && car.min.y < 0.002);
const size = car.getSize(new T.Vector3());
const width = body.getSize(new T.Vector3()).x;
assert(width > 1.43 && width < 1.53, 'Car body width');
assert(size.z > 3.32 && size.z < 3.51, 'Car length including trim');
assert(size.y > 1.48 && size.y < 1.75, 'Car height including aerial');
const bikes = [];
for (const [s, x, y] of bikePoints.sort((p, q) => p[0] - q[0])) {
  if (!bikes.length || s - bikes.at(-1).end > 2)
    bikes.push({ start: s, end: s, clearance: x, min: y, max: y, contacts: [] });
  const bike = bikes.at(-1);
  bike.end = s;
  bike.clearance = Math.min(bike.clearance, x);
  bike.max = Math.max(bike.max, y);
  bike.min = Math.min(bike.min, y);
  if (Math.abs(y) < 0.002) bike.contacts.push(s);
}
assert.equal(bikes.length, 3);
for (const bike of bikes) {
  assert(bike.clearance >= 1.75, 'Handlebar in the walking corridor');
  assert(bike.min > -0.002 && bike.max > 1 && bike.max < 1.35, 'Bicycle height');
  assert(bike.contacts.at(-1) - bike.contacts[0] > 1, 'Both bicycle wheels must touch the ground');
}
const eye = ctx.pos(0, 0, 1.63);
for (const lamp of heads) {
  const line = lamp.position.clone().sub(eye);
  const reach = line.length();
  const ray = new T.Raycaster(eye, line.normalize(), 0, reach);
  assert.equal(
    ray.intersectObjects(scene.children).length,
    0,
    'Street geometry occludes a headlamp from the approach',
  );
}
const mm = (value) => Math.round(value * 1000);
console.log(
  JSON.stringify(
    {
      scope: 'Street geometry only. Atlas paint and browser rendering excluded.',
      meshes: scene.children.length,
      triangles,
      vertices,
      lampCount: lamps.length,
      clearHeadlampRays: heads.length,
      groundedTires: wheels.size,
      carMillimetres: {
        widthWithoutMirrors: mm(width),
        lengthWithTrim: mm(size.z),
        heightWithAerial: mm(size.y),
      },
      minimumWireHeightMm: mm(wireHeight),
      bicycleClearancesMm: bikes.map((bike) => mm(bike.clearance)),
    },
    null,
    2,
  ),
);
