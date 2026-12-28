import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { verticalFov } from '../src/renderer.js';

test('the camera projects a known ruler onto the same long sensor edge in landscape and portrait', () => {
  for (const aspect of [16 / 9, 4288 / 2848, 1, 412 / 876, 21 / 9])
    for (const mm of [30, 50]) {
      const camera = new T.PerspectiveCamera(verticalFov(aspect, mm), aspect, 0.038, 148);
      // A 36 mm gate at distance f sees both tips of this projected ruler.
      const edge = (10 * 18) / mm;
      const ruler = new T.Vector3(aspect > 1 ? edge : 0, aspect > 1 ? 0 : edge, -10).project(camera);
      assert.ok(Math.abs(Math.max(ruler.x, ruler.y) - 1) < 1e-6);
    }
});
test('the default walk uses a wide body lens with a bounded portrait crop', () => {
  assert.equal(verticalFov(16 / 9), 65.5);
  assert.equal(verticalFov(412 / 876), 83);
  assert.ok(verticalFov(16 / 9) > verticalFov(16 / 9, 30));
  assert.ok(verticalFov(16 / 9, 30) > verticalFov(16 / 9, 50));
});
