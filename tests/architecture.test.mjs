import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import { collectLights } from '../src/emitters.js';
import { buildHouses } from '../src/houses.js';
import { layout } from '../src/layout.js';

// The browser exercises texture painting, shading and post-processing. These
// checks use the same metre-scale geometry and emitters without a DOM or GPU.
function makeRow() {
  const scene = new T.Scene();
  const ctx = {
    ...layout(scene),
    ...collectLights(),
    tex: () => null,
    normal: () => null,
  };
  buildHouses(ctx);
  scene.updateMatrixWorld(true);
  const meshes = [];
  scene.traverse((object) => {
    if (object.isMesh) meshes.push(object);
  });
  assert.ok(meshes.length > 0, 'No buildings were generated');
  return { ctx, meshes };
}

const { ctx, meshes } = makeRow();
const apron = 2.16;

test('architectural meshes contain finite, nondegenerate indexed triangles', () => {
  const a = new T.Vector3();
  const b = new T.Vector3();
  const c = new T.Vector3();
  for (const mesh of meshes) {
    const { attributes, index } = mesh.geometry;
    const { position, normal, uv, color } = attributes;
    assert.ok(index?.count > 0 && index.count % 3 === 0, mesh.name);
    for (const stream of [position, normal, uv, color]) {
      assert.equal(stream.count, position.count, mesh.name);
      assert.ok(stream.array.every(Number.isFinite), mesh.name);
    }
    assert.ok(
      index.array.every((i) => i >= 0 && i < position.count),
      mesh.name,
    );
    for (let i = 0; i < normal.count; i++) {
      a.fromBufferAttribute(normal, i);
      if (Math.abs(a.lengthSq() - 1) > 0.001) {
        assert.fail(`${mesh.name} has an invalid normal at vertex ${i}`);
      }
    }
    for (let i = 0; i < index.count; i += 3) {
      a.fromBufferAttribute(position, index.array[i]);
      b.fromBufferAttribute(position, index.array[i + 1]);
      c.fromBufferAttribute(position, index.array[i + 2]);
      if (b.sub(a).cross(c.sub(a)).lengthSq() < 1e-20) {
        assert.fail(`${mesh.name} collapses at triangle ${i / 3}`);
      }
    }
  }
});

test('frontages leave the walk and both 300 mm drains unobstructed', () => {
  let minimum = Infinity;
  for (const mesh of meshes) {
    const { position } = mesh.geometry.attributes;
    const v = new T.Vector3();
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
      const s = -v.z;
      if (s < -9 || s > 47) continue;
      const clearance = Math.abs(v.x - ctx.lane(s));
      minimum = Math.min(minimum, clearance);
      if (clearance < apron) {
        assert.fail(`${mesh.name} enters the drain at station ${s.toFixed(2)} m`);
      }
    }
  }
  assert.ok(Number.isFinite(minimum), 'No geometry along the walking route');
});

test('each plot has an upper floor and an entrance path meeting street grade', () => {
  const ray = new T.Raycaster();
  for (const { s, side, wall, gate } of ctx.plots) {
    const location = `plot ${side < 0 ? 'left' : 'right'} at ${s.toFixed(2)} m`;
    ray.set(ctx.pos(s, 0, 4.27), new T.Vector3(side, 0, 0));
    const upper = ray.intersectObjects(meshes, false)[0];
    assert.ok(upper && upper.distance > apron && upper.distance < 7, location);

    // Sample the walkway beneath even a closed gate. A raised threshold is
    // intentional, but the exterior end of the ramp should be near the road.
    ray.set(ctx.pos(s + gate, side * wall, 0.058), new T.Vector3(0, -1, 0));
    const path = ray.intersectObjects(meshes, false)[0];
    assert.ok(path && path.point.y >= -0.005 && path.point.y < 0.05, location);
  }
});

test('lit panes on both sides emit toward the street instead of into plaster', () => {
  const sides = new Set();
  for (const { position, axis, type, color, radius } of ctx.sources) {
    if (type !== 'window') continue;
    const lateral = position.x - ctx.lane(-position.z);
    sides.add(Math.sign(lateral));
    assert.ok(Math.abs(lateral) > apron);
    assert.ok(-Math.sign(lateral) * axis.x > 0.7);
    assert.ok(Math.abs(axis.lengthSq() - 1) < 0.001);
    assert.ok(radius > 0 && Number.isFinite(radius));
    assert.ok(color.toArray().every((value) => Number.isFinite(value) && value > 0));
  }
  assert.deepEqual(sides, new Set([-1, 1]));
});
