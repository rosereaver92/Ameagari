import { between, C, step, TAU, U, V } from './greenery-geo.js';

// Plot number, position down the wall, measured coping height, number of
// runners, maximum drop, flowering or plain. Nothing is repeated per house.
const ivy = new Map([
  [2, [2.72, 1.269, 6, 0.76, false]],
  [3, [0.96, 1.735, 3, 1.03, true]],
  [5, [-2.37, 1.485, 7, 0.82, false]],
  [8, [-0.69, 1.269, 3, 0.54, false]],
  [13, [0.71, 1.735, 4, 0.93, false]],
  [15, [0.37, 1.469, 3, 0.84, true]],
  [17, [1.32, 1.469, 5, 0.57, false]],
  [19, [-1.81, 1.735, 6, 0.98, false]],
]);
const verge = new Map([
  [
    1,
    [
      [-1.3, 1],
      [1.94, 3],
    ],
  ],
  [2, [[0.47, 3]]],
  [3, [[0.83, 2]]],
  [
    4,
    [
      [2.16, 4],
      [0.23, 1],
    ],
  ],
  [5, [[-2.53, 3]]],
  [7, [[0.04, 3]]],
  [13, [[1.49, 2]]],
  [
    14,
    [
      [-1.36, 4],
      [-0.61, 1],
    ],
  ],
  [16, [[-0.7, 2]]],
  [
    17,
    [
      [1.58, 2],
      [2.01, 1],
    ],
  ],
  [18, [[0.82, 3]]],
  [19, [[0.55, 3]]],
]);
const leafColors = [0x486943, 0x678657, 0x688446, 0x557848, 0x91a466];
const vineColors = [0x99aef4, 0xb8a6ef, 0xe3ccd8, 0xe1e8fa];

function trail(g, start, top, count, drop, blooming) {
  const { p, wood, sprays, crock, R, rand, pick } = g;
  const wall = (depth, y, d) => V((p.wall - depth) * p.side, y, -d);
  const tie = C(0x5a6c38);
  const hue = pick(vineColors);
  const base = wall(-0.24, 0.006, start);
  const knee = wall(-0.19, top * 0.62, start + R(-0.12, 0.12));
  const bank = wall(-0.137, top + 0.036, start);
  const lip = wall(0.123, top + 0.03, start);
  const tips = [];
  wood.inside = null;
  crock.inside = null;
  sprays.inside = false;
  wood.shoot([base, knee, bank, lip], [0.013, 0.009, 0.007, 0.005], 5, tie);
  function blade(stem, s, dark, flower) {
    const l = R(0.051, 0.126) * dark;
    const reach = l * R(0.25, 0.68);
    const dir = V(-p.side * reach, -l * R(0.32, 0.93), s * l * R(0.42, 1.08));
    const axis = dir.clone().normalize();
    const right = V(-axis.z, 0, axis.x).normalize();
    const normal = V().crossVectors(right, axis);
    const facing = V(-p.side, 0.17, R(-0.21, 0.21));
    const roll = Math.atan2(axis.dot(normal.clone().cross(facing)), normal.dot(facing)) + R(-0.52, 0.52);
    const tinted = C(pick(leafColors), dark * R(0.78, 1.22));
    sprays.spray(6, stem, dir, l * R(0.72, 1.2), tinted, roll, l * 0.084, l * 0.23, 2, l * 0.119);
    if (flower) {
      const n = V(-p.side, R(-0.65, 0.32), R(-0.58, 0.58)).normalize();
      const throat = step(stem, n, R(0.061, 0.098));
      crock.shoot([stem, throat], [0.003, 0.0024], 4, tie);
      sprays.trumpet(throat, n, R(0.028, 0.041), C(hue, R(0.86, 1.04)), rand() * TAU);
    }
  }

  for (let i = 0; i < count; i++) {
    const t = i / (count - 1) - 0.5;
    const spread = count > 4 ? 1.17 : 0.84;
    const d = start + spread * t + R(-0.106, 0.108);
    const first = wall(0.116, top + 0.018, d);
    const edge = wall(R(0.117, 0.152), top - 0.037, d);
    const runner = wall(0.05, top + R(0.009, 0.051), start + (d - start) * 0.46);
    crock.shoot([lip, runner, first, edge], [0.0042, 0.0038, 0.0031, 0.003], 4, tie);
    const amount = R(0.27, 0.96) * (1 - Math.abs(t) * 0.5) * drop;
    const n = Math.max(3, Math.floor(amount / 0.045));
    const lean = R(-0.27, 0.23);
    const phase = R(0, TAU);
    const points = [edge];
    const radii = [0.0031];
    let lastSign = 1;
    for (let j = 1; j <= n; j++) {
      const u = j / n;
      const ds = d + lean * u + Math.sin(phase + u * 5.4) * 0.059 + R(-0.028, 0.028);
      const q = wall(R(0.114, 0.162), top - 0.039 - amount * u, ds);
      const thick = 1 - u * 0.58;
      points.push(q);
      radii.push(0.0031 * thick);
      const flower = blooming && rand() < (j === 2 ? 0.28 : 0.076);
      blade(q, lastSign, 0.72 + thick * 0.31, flower);
      if (rand() < 0.4) blade(q, -lastSign, 0.73 + thick * 0.18, false);
      lastSign *= -1;
      if (j % 5 === 3 && n - j > 2) {
        // A wiry branch reaches to a neighbouring patch of mortar.
        const side = wall(0.116, q.y - R(0.022, 0.106), ds + 0.071 * lastSign);
        const end = wall(0.124, side.y - R(0.056, 0.118), ds + 0.129 * lastSign);
        crock.shoot([q, side, end], [0.0023, 0.0017, 0.0011], 3, tie);
        blade(side, lastSign, 0.92, false);
        blade(end, -lastSign, 0.73, false);
      }
    }
    crock.shoot(points, radii, 4, tie);
    tips.push(first, runner, between(first, runner, 0.46));
  }
  sprays.inside = null;
  for (const tip of tips) {
    // Short, lighter shoots are folded forward over the coping.
    const n = R(2, 7);
    for (let i = 0; i < n; i++) {
      const d = V(-p.side * R(0.041, 0.122), R(0.018, 0.138), R(-0.138, 0.138));
      sprays.spray(
        6,
        tip,
        d,
        R(0.058, 0.136),
        C(pick(leafColors), R(0.84, 1.23)),
        R(-0.98, 1.3),
        0.019,
        0.025,
        2,
        0.017,
      );
    }
  }
}

function softEdge(g, d, n) {
  const { p, R, pick, rand, crock, sprays } = g;
  const color = pick([0x87a65f, 0x6a8548, 0x91a251, 0x627f4c]);
  const wild = rand() > 0.51;
  const scale = R(0.67, 1.14);
  sprays.inside = false;
  crock.inside = false;
  for (let i = 0; i < n; i++) {
    const offset = d + 0.115 * (i - n * 0.5) + R(-0.04, 0.04);
    if (crock.planterSpans.some(([x, r]) => Math.abs(offset - x) < r + 0.052)) continue;
    const root = V((p.wall - R(0.125, 0.176)) * p.side, 0.003, -offset);
    const size = R(0.67, 1.17) * scale;
    const leaves = Math.floor(R(6, 13));
    for (let j = 0; j < leaves; j++) {
      const a = R(-1.59, 1.58);
      const len = R(0.12, 0.29) * size;
      const rise = R(0.27, 1.31) * len;
      const dir = V(-p.side * Math.cos(a) * len, rise, -Math.sin(a) * len);
      const bend = R(0.26, 0.64) * len;
      sprays.spray(
        14,
        root,
        dir,
        len * R(0.29, 0.49),
        C(color, R(0.72, 1.17)),
        R(-0.68, 0.78),
        bend,
        Math.min(len * R(0.07, 0.38), rise * 0.88),
        5,
        0.016 * size,
      );
    }
    if (!wild && rand() < 0.73) continue;
    const count = Math.floor(R(2, 7));
    for (let j = 0; j < count; j++) {
      const angle = R(-1.49, 1.49);
      const l = R(0.07, 0.23) * size;
      const end = step(root, V(-p.side * Math.cos(angle) * l, l * R(1.37, 1.97), Math.sin(angle) * l * 0.97));
      const knee = step(between(root, end, 0.55), U, R(0.001, 0.043));
      crock.shoot([root, knee, end], [0.00175, 0.0015, 0.0011], 3, C(0x7d974e));
      for (let k = 0; k < 2; k++) {
        const s = k === 1 ? 1 : -1;
        const leaf = V(-p.side * R(0.023, 0.055), R(0.012, 0.076), s * R(0.023, 0.078));
        sprays.spray(
          9,
          k === 0 ? knee : between(root, knee, 0.47),
          leaf,
          0.029,
          C(pick(leafColors)),
          R(-1, 1),
          0.012,
          0.013,
          2,
        );
      }
      const normal = V(-p.side * R(0.09, 0.71), 1, R(-0.61, 0.62)).normalize();
      const hue = wild ? 0xffdb63 : 0xfff8d7;
      sprays.floret(13, end, normal, R(0.009, 0.021), C(hue), rand() * TAU);
    }
  }
}

export function creepers(g) {
  const key = g.p.index + (g.p.side > 0 ? 11 : 0);
  if (ivy.has(key)) {
    g.inventory.ivy++;
    trail(g, ...ivy.get(key));
  }
  for (const [d, n] of verge.get(key) || []) softEdge(g, d, n);
}
