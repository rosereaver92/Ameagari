import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { layout, lane, rng } from '../src/layout.js';
import { survey, gap } from '../tools/lots.mjs';
import { buildGreenery } from '../src/greenery.js';
import { buildChannels } from '../src/curbs.js';
import { buildHouses } from '../src/houses.js';
import { collectLights, clusterLights, maxLocal } from '../src/emitters.js';
import { distance } from '../src/distance.js';
import { limits } from '../src/walker.js';
import { surfaceMoisture } from '../src/road-surface.js';

function context() {
  return { ...layout(new T.Scene()), ...collectLights(), tex: () => null, normal: () => null };
}

test('the planted verge clears the camera and overhangs the walking corridor', () => {
  const ctx = context(),
    m = new T.MeshBasicMaterial();
  const inventory = buildGreenery(ctx, { wood: m, sprays: m, crock: m });
  assert.deepEqual(inventory.trees, { elm: 5, laurel: 4, pine: 6, holly: 2 });
  assert.equal(inventory.planters, 59);
  assert.equal(inventory.wateringCans, 6);
  assert.ok(inventory.troughs > 5 && inventory.ivy > 6);
  let minHigh = Infinity,
    maxY = 0;
  let rings = 0;
  for (const mesh of ctx.scene.children) {
    const { position, normal } = mesh.geometry.attributes;
    assert.ok(position.array.every(Number.isFinite) && normal.array.every(Number.isFinite));
    const pots = mesh.name.endsWith('crock');
    const indices = mesh.geometry.index.array;
    // Isolate each connected patch of geometry with a union-find. Each
    // planter and watering can has one ring of vertices at apron height.
    const parent = Int32Array.from({ length: position.count }, (_, i) => i);
    const find = (x) => {
      while (parent[x] !== x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
      }
      return x;
    };
    if (pots)
      for (let i = 0; i < indices.length; i += 3) {
        const a = find(indices[i]),
          b = find(indices[i + 1]),
          c = find(indices[i + 2]);
        parent[b] = a;
        parent[c] = a;
      }
    const contact = new Map();
    for (let i = 0; i < position.count; i++) {
      const s = -position.getZ(i),
        x = Math.abs(position.getX(i) - lane(s)),
        y = position.getY(i);
      if (pots && Math.abs(y + 0.003) < 0.00001) {
        const id = find(i);
        contact.set(id, (contact.get(id) || 0) + 1);
      }
      if (s < limits.start || s > limits.end) continue;
      if (y > 0 && y < 1.78) assert.ok(x > limits.width + 0.2, mesh.name + ' encroaches at ' + s);
      if (y > 2.3) minHigh = Math.min(minHigh, x);
      maxY = Math.max(maxY, y);
    }
    rings += [...contact.values()].filter((n) => n >= 12).length;
  }
  assert.equal(rings, inventory.planters + inventory.wateringCans);
  assert.ok(minHigh < 1 && maxY > 6.9 && maxY < 10);
});

test('both 96 m U drains have open slots, covers, bottom beds and recessed water', () => {
  const ctx = context();
  const { covered, grates } = buildChannels(ctx);
  assert.equal(covered + grates, 320);
  assert.equal(grates, 48);
  for (const obj of ctx.scene.children) {
    const attr = obj.geometry.attributes.position;
    assert.ok(attr.array.every(Number.isFinite));
    const span = new T.Box3().setFromObject(obj);
    if (obj.name.startsWith('U-drain')) {
      assert.ok(Math.abs(span.min.y + 0.22) < 0.0001);
      assert.ok(Math.abs(span.min.z + 72) < 0.0001 && Math.abs(span.max.z - 24) < 0.0001);
      for (let i = 0; i < attr.count; i++) {
        const d = Math.abs(attr.getX(i) - lane(-attr.getZ(i)));
        assert.ok(d >= 1.858 && d <= 2.162);
      }
    }
    if (obj.name === 'Drain water') {
      assert.ok(Math.abs(span.max.y + 0.086) < 0.00001 && span.max.y === span.min.y);
      assert.equal(attr.count, 320 * 4);
    }
    if (obj.name === 'Garden aprons') {
      assert.ok(Math.abs(span.max.y + 0.003) < 0.00001);
    }
  }
});

test('the cross streets close both turns and point light into the lane', () => {
  const ctx = context();
  const materials = buildHouses(ctx);
  distance(ctx, materials);
  ctx.scene.updateMatrixWorld(true);
  for (const side of [-1, 1]) {
    const block = ctx.scene.getObjectByName(side === 1 ? 'South turn' : 'North turn');
    assert.ok(block && block.children.length > 0);
    const p = new T.Vector3(-4.2, 4.41, side > 0 ? 14 : -66);
    const ray = new T.Raycaster(p, new T.Vector3(0, 0, side));
    const hit = ray.intersectObject(block, true)[0];
    assert.ok(hit && hit.distance > 5 && hit.distance < 14);
    const fixtures = ctx.sources.filter((l) => (side > 0 ? l.position.z > 23 : l.position.z < -73));
    assert.ok(fixtures.length > 0);
    assert.ok(fixtures.some((l) => l.axis.z * side < -0.4));
  }
  const { maxInRow } = clusterLights(ctx.sources);
  assert.ok(maxInRow < maxLocal);
});

test('footstep wetness follows the periodic noise data and remains bounded', () => {
  const width = 512,
    src = new Uint8Array(width * width * 4);
  const road = { material: { userData: { surface: { uNoise: { value: { image: { data: src, width } } } } } } };
  const at = surfaceMoisture(road);
  assert.equal(at(0, 0), 0);
  src.fill(255);
  assert.equal(at(0, 0), 1);
  src.fill(110);
  assert.ok(at(4, lane(4) + 0.67) > at(4, lane(4)));
  for (let i = -9; i < 47; i += 0.17) {
    const w = at(i, lane(i) + 1.2 * Math.sin(i));
    assert.ok(w >= 0 && w <= 1);
  }
});

test('full building and eave footprints clear neighbouring plots on both bends', () => {
  const ctx = context();
  const report = survey(ctx.plots.map((p) => p.fit));
  for (const p of report) {
    assert.ok(p.roofGap > 0.095, 'Overlapping roof at ' + p.i);
    assert.ok(p.wallGap > 1, 'Inadequate side access at ' + p.i);
    assert.ok(p.frontGap > 1, 'Garden too narrow at ' + p.i);
  }
  distance(ctx, buildHouses(ctx));
  ctx.scene.updateMatrixWorld(true);
  for (const name of ['North turn', 'South turn']) {
    const block = ctx.scene.getObjectByName(name);
    const roofs = block.userData.plots.map((p) => {
      const r = rng(190805 + p.index * 977);
      r();
      const d = 6.754 + r() * 1.923;
      const half = (p.w - 1.433) / 2 + 0.53;
      return [
        [-half, p.front - 0.94],
        [half, p.front - 0.94],
        [half, p.front + d + 0.94],
        [-half, p.front + d + 0.94],
      ].map(([u, f]) => {
        const v = new T.Vector3(-f, 0, -p.s - u).applyMatrix4(block.matrixWorld);
        return [v.x, -v.z];
      });
    });
    for (const [i, roof] of roofs.entries()) {
      if (i) assert.ok(gap(roof, roofs[i - 1]) > 0.095);
      for (const row of report) assert.ok(gap(roof, row.roof) > 0.095, 'Corner at ' + name + ', ' + row.i);
    }
  }
});
