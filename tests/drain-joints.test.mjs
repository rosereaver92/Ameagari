import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { layout } from '../src/layout.js';
import { buildChannels } from '../src/curbs.js';
const ctx = { ...layout(new T.Scene()), tex: () => null, normal: () => null };
buildChannels(ctx);
const geometry = ctx.scene.children.map((m) => new MeshBVH(m.geometry));
function covered(origin, target) {
  const dir = target.clone().sub(origin);
  const end = dir.length() + 0.09;
  const ray = new T.Ray(origin, dir.normalize());
  return geometry.some((b) => b.raycastFirst(ray, T.FrontSide, 0, end));
}
test('curb has a continuous visible face from eye height on both sides of the walk', () => {
  const gaps = [];
  for (let i = 0; i < 1120; i++) {
    const s = -9 + (i + 0.41) * 0.05;
    for (const side of [-1, 1]) {
      // Look from the centre to 1.7 mm below the garden-side slab top.
      const end = ctx.pos(s, side * 2.16, -0.0047);
      if (!covered(ctx.pos(s, 0, 1.625), end)) gaps.push([side, s]);
    }
  }
  assert.equal(gaps.length, 0, 'Rays escaping the outer joint: ' + gaps.length);
});
test('the road meets the drainage channel over a continuous bed through both curves', () => {
  let gaps = 0;
  for (let i = 0; i < 1920; i++) {
    const s = -24 + (i + 0.27) * 0.05;
    for (const side of [-1, 1]) {
      const p = ctx.pos(s, side * 1.8603, 0);
      if (!covered(p.clone().setY(0.625), p)) gaps++;
    }
  }
  assert.equal(gaps, 0, 'Rays escaping the inner joint: ' + gaps);
});
