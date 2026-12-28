import test from 'node:test';
import assert from 'node:assert/strict';
import { PerspectiveCamera } from 'three';
import { lane } from '../src/layout.js';
import { Walker, limits, slide } from '../src/walker.js';
import { filterVolume } from '../tools/denoise.mjs';

const near = (a, b, tolerance = 0.00001) => assert.ok(Math.abs(a - b) < tolerance, `${a} != ${b}`);
const advance = (w, seconds, hz = 60) => {
  for (let i = 0; i < Math.round(seconds * hz); i++) w.update(1 / hz);
  return w.pose();
};

test('eye is 1.625 m above the road, still at rest, and steady mode removes gait', () => {
  const w = new Walker(),
    camera = new PerspectiveCamera();
  w.positionCamera(camera);
  near(camera.position.y, 1.625);
  const still = w.pose();
  assert.deepEqual(advance(w, 2), still);
  w.keys.add('KeyW');
  let low = Infinity,
    high = -Infinity,
    steps = 0;
  w.onStep = () => steps++;
  for (let j = 0; j < 90; j++) {
    w.update(1 / 60);
    const { eye } = w.positionCamera(camera);
    low = Math.min(low, eye);
    high = Math.max(high, eye);
  }
  assert.ok(high - low > 0.026 && high - low < 0.053);
  assert.equal(steps, 3);
  w.steady = true;
  const p = advance(w, 0.35);
  near(p.eye, 1.625);
  near(p.sway, 0);
  near(p.roll, 0);
  assert.equal(p.walking, true);
  w.stopKeys();
  advance(w, 2);
  assert.equal(w.pose().walking, false);
});

test('diagonals do not run faster and a released key coasts to rest', () => {
  const w = new Walker();
  for (const key of ['KeyW', 'KeyD']) w.keys.add(key);
  const p = advance(w, 0.79);
  near(Math.hypot(w.vs, w.vx), 1.515, 0.001);
  w.stopKeys();
  const stopped = advance(w, 1.3);
  assert.ok(stopped.distance > p.distance && stopped.distance < p.distance + 0.15);
  assert.equal(advance(w, 1).distance, stopped.distance);
  w.teleport();
  w.keys.add('KeyW');
  w.keys.add('ShiftLeft');
  advance(w, 0.65);
  near(Math.hypot(w.vs, w.vx), 2.54, 0.002);
});

test('the car stops a fast walker from the front and rear and admits the left passage', () => {
  for (const [s, yaw, stop] of [
    [26, 0, 27.95],
    [35, Math.PI, 32.02],
  ]) {
    const w = new Walker();
    w.teleport({ s, yaw, lateral: 0.41 });
    w.keys.add('KeyW');
    w.keys.add('ShiftLeft');
    const p = advance(w, 3, 10);
    near(p.s, stop, 0.002);
  }
  const side = slide({ s: 30, x: lane(30) - 0.81 }, { s: 30, x: lane(30) - 0.41 });
  near(side.x - lane(side.s), -0.69);
  const w = new Walker();
  w.teleport({ s: 27.5, yaw: 0, lateral: -1.012 });
  w.keys.add('KeyW');
  assert.ok(advance(w, 3.8).s > 32.2);
});

test('drain edges, end stops, camera inclination and touch input remain bounded', () => {
  const w = new Walker();
  for (const sign of [-1, 1]) {
    w.teleport({ yaw: 0 });
    w.stick.x = sign;
    near(advance(w, 3).lateral, sign * limits.width);
    w.look(0, sign * 10000);
    near(advance(w, 1).pitch, -sign * 1.34, 0.01);
    const stop = slide({ s: 2, x: 0 }, { s: sign * 100, x: 20 });
    near(stop.s, sign > 0 ? limits.end : limits.start);
    near(stop.x - lane(stop.s), limits.width);
  }
});

for (const hz of [15, 30, 60, 144]) {
  test('guided walk clears the mirrors in both directions at ' + hz + ' fps', () => {
    const w = new Walker();
    let ends = 0;
    w.onEnd = () => ends++;
    for (const dir of [1, -1]) {
      w.toggleWalk();
      assert.equal(w.guide, dir);
      let nearCar = 0;
      for (let j = 0; j < hz * 51 && w.guide; j++) {
        w.update(1 / hz);
        const p = w.pose();
        assert.ok(Math.abs(p.lateral) < limits.width + 0.00001);
        if (p.s > 28 && p.s < 32) {
          assert.ok(p.lateral < -0.8);
          nearCar++;
        }
      }
      assert.ok(nearCar > hz * 2.35);
      near(w.s, dir > 0 ? limits.end : limits.start, 0.093);
      assert.equal(w.guide, 0);
      advance(w, 0.6, hz);
    }
    assert.equal(ends, 2);
  });
}

test('mouse panning and manual movement cancel guided motion', () => {
  const w = new Walker();
  w.toggleWalk();
  w.look(48, 0);
  assert.equal(w.guide, 0);
  w.toggleWalk();
  w.keys.add('KeyA');
  w.update(0.016);
  assert.equal(w.guide, 0);
});

test('baked probe filtering retains packed colour planes and excludes grid edges', () => {
  const grid = { width: 3, height: 3, depth: 3 };
  const data = Buffer.alloc(3 * 3 * 3 * 12);
  for (let z = 0; z < 3; z++)
    for (let k = 0; k < 3; k++) {
      const i = 36 * (z * 3 + k);
      data.fill([17, 94, 186][k], i, i + 36);
    }
  assert.deepEqual(filterVolume(data, grid), data);
  const center = 108 + 16;
  data[center] = 26;
  const filtered = filterVolume(data, grid);
  assert.ok(filtered[center] < 26 && filtered[center] > 17);
  assert.equal(filtered[center + 36], 94);
  assert.equal(filtered[center + 72], 186);
  assert.throws(() => filterVolume(data.subarray(4), grid), RangeError);
});
