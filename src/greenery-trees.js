import { between, branchPoint, C, step, TAU, V } from './greenery-geo.js';

// Indexed by plot. Each tuple sets species, position along the plot, height
// to the topmost branch and the extent of the scaffold branches. The trees
// and their projecting limbs are arranged around the streetlight positions.
const left = [
  ['elm', 2.1, 6.8, 1.9],
  ['laurel', 0.36, 3.8, 1.53],
  ['pine', 2.13, 5.91, 1.79],
  ['holly', -0.36, 3.57, 1.07],
  ['elm', 0.86, 7.17, 2.4],
  null,
  ['pine', -0.7, 5.48, 1.57],
  ['laurel', -2.28, 3.28, 1.03],
  ['elm', -0.93, 6.87, 2.19],
  null,
  ['pine', 0.46, 6.6, 2.05],
];
const right = [
  null,
  ['pine', -1.42, 5.42, 1.64],
  ['holly', 0.47, 3.23, 1.05],
  ['elm', -0.07, 6.71, 2.09],
  ['pine', 0.71, 4.52, 1.63],
  null,
  ['laurel', -0.31, 6.0, 1.91],
  ['elm', 1.64, 6.86, 2.01],
  null,
  ['pine', 1.28, 5.4, 1.78],
  ['laurel', 0.62, 7.12, 2.01],
];

export function tree(garden) {
  const { p, wood, sprays, crock, R, rand, pick, far } = garden;
  const setting = (p.side < 0 ? left : right)[p.index];
  if (!setting) return;
  const [species, offset, H, spread] = setting;
  const record = garden.inventory.trees;
  record[species] = (record[species] ?? 0) + 1;
  const pine = species === 'pine';
  const low = H < 4;
  const gate = Math.sign(p.gate - offset);
  const inward = V(-p.side, 0, 0);
  const gap = p.front - p.wall;
  const root = V(p.side * (p.wall + Math.min(0.6, (gap - 0.4) * 0.52)), 0, -offset);
  const trunk = [],
    radii = [];
  const baseR = pine ? 0.136 : low ? 0.056 : 0.112;
  const axis = R(0, TAU);
  const depth = R(0.58, 0.93);
  const drift = R(-0.44, 0.44);
  const stemTint = C(pine ? 0x9c8981 : 0x9e9c85);
  const direct = (a, r, y) => V(-p.side * Math.cos(a) * r, y, -Math.sin(a) * r);
  const leafPalette = {
    pine: [0x738b60, 0x82985a, 0x587958, 0x728350, 0x90a26b],
    elm: [0x7d9955, 0xa0ae63, 0x748c4d, 0x88aa64, 0xa6a059],
    holly: [0x6a8850, 0x84a35d, 0x627f4e, 0x86a25e, 0x5d7659],
    laurel: [0x586f47, 0x63814b, 0x728c4e, 0x688b60, 0x617961],
  }[species];
  function clamp(q) {
    // Facade, walking corridor and the post of the nearest open lamp.
    q.x = p.side * Math.max(low ? 1.97 : 1.37, Math.min(p.front - 0.77, q.x * p.side));
    if (p.index === 3 && p.side > 0) q.z = Math.min(q.z, 1);
    if (p.index === 3 && p.side < 0) q.z = Math.max(q.z, -1.56);
    if (p.index === 6 && p.side > 0) q.z = Math.max(q.z, -1.85);
    return q;
  }
  const knotCount = pine ? 14 : 11;
  for (let i = 0; i <= knotCount; i++) {
    const t = i / knotCount;
    const irregular = Math.min(t * 4, 1);
    const x =
      t * depth +
      irregular * (Math.sin(axis + t * (pine ? 10 : 7.8)) * (pine ? 0.16 : 0.11) + R(-0.058, 0.058));
    const z =
      drift * t + irregular * (Math.sin(axis + t * (pine ? 13 : 8)) * (pine ? 0.23 : 0.13) + R(-0.067, 0.067));
    trunk.push(step(root, inward, x).add(V(0, i === 0 ? -0.086 : H * t, z)));
    radii.push(baseR * ((1 - t) ** 0.88 + 0.046) * (i === 0 ? 1.31 : 1) * R(0.94, 1.09));
  }
  wood.shoot(trunk, radii, far ? 7 : 12, stemTint, true);
  function shoot(a, b, from, to, n = 5) {
    const mid = between(a, b, R(0.43, 0.58));
    const v = a.distanceTo(b);
    mid.x += R(-0.149, 0.119) * v;
    mid.y += R(-0.15, 0.112) * v;
    mid.z += R(-0.134, 0.129) * v;
    wood.shoot([a, mid, b], [from, from * 0.54, to], n, stemTint, n >= 5 && !far);
    return mid;
  }
  function tuft(q, a, bright, size, outer) {
    const f = R(0.83, 1.14) * size;
    const count = pine ? (far ? 3 : 4) : far ? 3 : R(2.42, 5.37) | 0;
    for (let i = 0; i < count; i++) {
      const u = i === 0 ? a : a + i * 2.39996 + R(-0.47, 0.47);
      const upward = i === 0;
      const length = f * (pine ? R(0.22, 0.38) : R(0.28, 0.59)) * (far ? 1.35 : 1);
      const reach = upward ? R(0.12, 0.42) : R(0.55, 1.07);
      const y = upward ? R(0.64, 1.07) : pine ? R(0.18, 0.86) : R(-0.67, 0.88);
      const d = direct(u, length * reach, y * length);
      const tint = C(pick(leafPalette), bright * R(0.79, 1.16) * (upward ? 1.14 : 0.94));
      const id = pine
        ? outer && i === 0
          ? 3
          : (rand() * 2) | 0
        : species === 'elm'
          ? rand() > 0.41
            ? 5
            : 4
          : rand() > 0.44
            ? 4
            : 7;
      const w = length * R(0.68, 1.21);
      const roll = R(-1.3, 1.3);
      const fold = far || pine || i % 2 === 0 ? 0 : length * 0.139;
      sprays.spray(
        id,
        q,
        d,
        w,
        tint,
        roll,
        length * (pine ? 0.08 : 0.13),
        length * R(0.057, 0.29),
        far ? 1 : 2,
        fold,
      );
    }
  }

  // A pruned pine has wide, nearly level individual pads with rising tips.
  // Crown each small radial fork separately so the interior remains legible.
  function pad(origin, dir, width, bright) {
    const forks = far ? 4 : R(4.5, 8.5) | 0;
    const start = R(-0.5, 0.5) + dir;
    for (let j = 0; j < forks; j++) {
      const a = start + (TAU * j) / forks + R(-0.35, 0.35);
      const reach = width * (j === 0 ? 0.18 : R(0.58, 1.11));
      const tip = clamp(step(origin, direct(a, reach, R(0.07, 0.18))));
      if (j === 0) tip.y += width * 0.17;
      const joint = shoot(origin, tip, 0.009, 0.0023, 4);
      tuft(tip, a, bright, R(0.67, 1.23), true);
      if (!far && j % 2 === 1) {
        const q = clamp(step(joint, direct(a + R(1, 2), width * 0.49, 0.105)));
        shoot(joint, q, 0.005, 0.0015, 3);
        tuft(q, a + 1.4, bright * 0.93, 0.81, false);
      }
    }
  }
  function fan(q, dir, width, bright) {
    const count = far ? 3 : R(3.2, 6.1) | 0;
    for (let i = 0; i < count; i++) {
      const a = dir + R(-0.34, 0.34) + (i - (count - 1) * 0.5) * 0.84;
      const reach = width * R(0.42, 1.51);
      const tip = clamp(step(q, direct(a, reach, reach * R(-0.61, 1.28))));
      const joint = shoot(q, tip, 0.011, 0.0022, 4);
      tuft(tip, a, bright, R(0.73, 1.24), true);
      if (!far && i % 2 === 0) {
        const side = a + (i === 0 ? -1.26 : 1.26);
        const t = clamp(step(joint, direct(side, reach * 0.73, reach * R(-0.82, 0.64))));
        shoot(joint, t, 0.0059, 0.0019, 3);
        tuft(t, side, bright * 0.83, R(0.68, 1.06), false);
      }
    }
  }
  const crown = pine ? pad : fan;
  const mainCount = far ? 7 : low ? 8 : pine ? 11 : 13;
  const firstHeight = low ? Math.max(1.31, wood.wallHeight + 0.24) : pine ? 2.54 : 2.08;
  const base = firstHeight / H;
  for (let b = 0; b < mainCount; b++) {
    const t = base + ((0.947 - base) * (b + 0.37 * rand())) / mainCount;
    const from = branchPoint(trunk, t);
    const sizeRatio = (1 - t + 0.2) / (1 - base + 0.2);
    const length = spread * sizeRatio ** 0.41 * R(0.74, 1.27);
    // Favour long branches along the entrance and parallel to the street.
    const a = R(-0.35, 0.35) + [0.74, -1.04, 1.62, -0.13, -1.92][b % 5] * gate;
    const delta = R(-0.52, 0.52);
    const rise = length * (pine ? R(-0.17, 0.23) : R(0.29, 0.97));
    const elbow = clamp(
      step(from, direct(a + delta, length * 0.36, rise * 0.46 + (pine ? R(-0.13, 0.16) : R(0.05, 0.24)))),
    );
    const mid = clamp(step(from, direct(a + delta * 0.14, length * 0.73, rise * 0.72 + R(-0.15, 0.13))));
    const tip = clamp(step(from, direct(a - delta * 0.22, length, rise + (pine ? 0.124 : 0.17))));
    const rad = baseR * (1 - t) ** 0.54 * R(0.31, 0.52);
    const curve = [from, elbow, mid, tip];
    wood.shoot(curve, [rad, rad * 0.63, rad * 0.32, 0.005], far ? 5 : 7, stemTint, true);
    const light = (0.56 + t * 0.57) * R(0.9, 1.08);
    crown(tip, a, R(0.22, 0.53), light);
    const n = far ? 1 : pine ? 2 : R(2, 5) | 0;
    for (let k = 0; k < n; k++) {
      const sign = k % 2 ? -1 : 1;
      const pivot = k === 0 ? elbow : k === 1 ? mid : branchPoint(curve, k === 2 ? 0.46 : 0.23);
      const dir = a + sign * R(0.48, 1.62);
      const r = R(0.49, 0.81) * Math.min(length * 0.81, 1.12);
      const end = clamp(step(pivot, direct(dir, r, pine ? R(-0.05, 0.26) : R(0.12, 0.8))));
      const joint = shoot(pivot, end, rad * R(0.41, 0.59), 0.0044, 5);
      crown(end, dir, R(0.15, 0.43), light * 0.91);
      if (!far && rand() > 0.12) {
        const side = dir + R(1.13, 2.1) * sign;
        const tip = clamp(step(joint, direct(side, R(0.11, 0.37), R(-0.23, 0.26))));
        shoot(joint, tip, 0.006, 0.0017, 4);
        tuft(tip, side, light * 0.87, R(0.5, 0.85), true);
      }
    }
    // A few spur-like dead twigs interrupt the silhouette.
    if (!far && b % 2 === 0) {
      const dead = clamp(step(mid, direct(a - 1.57, R(0.14, 0.37), R(-0.28, -0.04))));
      const joint = shoot(mid, dead, 0.008, 0.0013, 4);
      shoot(joint, step(dead, direct(a, 0.11, 0.08)), 0.003, 0.001, 3);
    }
    if (!far && b % 3 !== 0) {
      // Small lateral shoots interrupt the bare length of the oldest wood.
      const joint = branchPoint(curve, R(0.13, 0.41));
      const side = a + R(-1.9, 1.9);
      const end = clamp(step(joint, direct(side, R(0.28, 0.51), R(-0.12, 0.34))));
      const knuckle = shoot(joint, end, rad * 0.51, 0.0034, 5);
      tuft(end, side, light * 0.78, R(0.67, 1), true);
      for (let j = 0; j < 3; j++) {
        const bearing = side + R(-2.51, 2.51);
        const tip = clamp(step(knuckle, direct(bearing, R(0.12, 0.33), R(-0.21, 0.17))));
        shoot(knuckle, tip, 0.005, 0.0015, 3);
        if (j > 0) tuft(tip, bearing, light * 0.8, 0.63, false);
      }
    }
  }
  crown(trunk.at(-1), -0.26, 0.48, 1.22);

  if (!pine) return;
  // Monkaburi: the long branch trained over a gate, with a bound bamboo
  // support near its centre of gravity on the larger specimens.
  const at = Math.floor(Math.min(0.64, 2.6 / H) * knotCount);
  const baseJoint = trunk[at];
  const baseY = Math.max(2.42, baseJoint.y);
  const points = [baseJoint];
  const span = Math.abs(baseJoint.z + p.gate) + 0.4;
  const end = V(p.side * (p.wall - 0.12), baseY + 0.25, -p.gate - gate * 0.4);
  for (let i = 1; i <= 7; i++) {
    const t = i / 7;
    const q = between(baseJoint, end, t);
    q.x += p.side * (R(-0.11, 0.12) - 0.23 * Math.sin(t * Math.PI));
    q.y = baseY + Math.sin(t * 7.4) * 0.153 + t * 0.17 + R(-0.058, 0.062);
    points.push(q);
  }
  wood.shoot(points, [0.073, 0.063, 0.053, 0.041, 0.038, 0.03, 0.021, 0.011], 8, stemTint, true);
  for (let i = 2; i < points.length; i++) {
    const a = gate * (i % 2 === 0 ? 0.78 : 2.09);
    const q = clamp(step(points[i], direct(a, R(0.13, 0.41), R(0.06, 0.17))));
    shoot(points[i], q, 0.025, 0.009);
    pad(q, a, 0.285, 0.87);
  }
  if (span > 2.42) {
    const support = points[4];
    const foot = V(p.side * (p.wall + 0.18), 0.01, -p.gate + gate * 1.22);
    const tip = between(foot, support, 1.045);
    crock.shoot([foot, tip], [0.031, 0.027], 7, C(0xb79a69));
    const dir = tip.clone().sub(foot).normalize();
    for (let i = -1; i <= 2; i++) {
      const a = step(support, dir, -0.091 + i * 0.014);
      crock.shoot([a, step(a, dir, 0.012)], [0.034, 0.034], 8, C(0x4f4237));
    }
  }
}
