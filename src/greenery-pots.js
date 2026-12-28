import { between, C, radial, step, TAU, U, V } from './greenery-geo.js';

// Deliberately unequal spreads. Some families garden intensively, some keep a
// single shrub, others leave their frontage bare. A letter names one planting.
const left = ['', 'sfl', 'Hflrsf', 'lbrah', 'rSfhla', 'la', 'ffHl', 'sbr', 'hl', 's', ''];
const right = ['', 'rbl', 'fslHba', 'slihF', 'hlFfa', 'b', 'lfrb', 'ashFl', 'rhl', 'f', ''];
// Bicycles lean against these three garden walls.
const bikes = new Set(['-1:2', '1:4', '-1:6']);

const clay = [0xb96e52, 0xcd8862, 0x966147, 0x815341, 0x92644a, 0xb57b58];
const glaze = [0x3e5558, 0x627f81, 0xd4cab0, 0x586579, 0x405e4c, 0x777362, 0xaa9b89, 0xb7b09d];
const greens = [0x759553, 0x8caa6d, 0x739157, 0x62935e, 0x85a661, 0x719059];
const blooms = [0x98b5f3, 0xa499e4, 0x83a6cd, 0xbfaedf, 0xd2d8e9, 0xc0a1d6];

function foliage(g, origin, r, id, qty) {
  const { R, rand, pick, sprays, far } = g;
  const color = pick(greens);
  const blade = id === 10;
  const fern = id === 14;
  const h = r * (blade ? 3.2 : fern ? 2.64 : 1.99);
  const angle = R(0, TAU);
  for (let i = 0; i < qty; i++) {
    const a = angle + i * 2.39996 + R(-0.26, 0.26);
    const t = i / qty;
    const rise = (0.25 + 0.81 * t) * h * R(0.69, 1.1);
    const reach = R(0.68, 1.14) * r * (1.91 - 1.42 * t);
    const p = step(origin, radial(a, r * R(0.11, 0.51)));
    const tint = C(rand() > 0.36 ? color : pick(greens), R(0.81, 1.19) * (0.66 + 0.42 * t));
    const w = R(0.68, 1.13) * r * (blade ? 0.3 : fern ? 0.78 : 0.87);
    const arch = R(0.23, 0.48) * h * (1.17 - 0.8 * t);
    const droop = R(0.15, 0.43) * h * (1 - t);
    sprays.spray(id, p, radial(a, reach, rise), w, tint, R(-0.88, 0.88), arch, droop, far ? 4 : 8, w * 0.134);
  }
}

function flowers(g, origin, r, isHydrangea) {
  const { R, rand, pick, crock, sprays, far } = g;
  const n = isHydrangea ? 4 : 11;
  const base = pick(isHydrangea ? blooms : [0xffce44, 0xdb6457, 0xf5ebca, 0xf59269, 0xedc056]);
  const start = R(0, TAU);
  for (let i = 0; i < n; i++) {
    const angle = start + i * 2.4;
    const reach = (i === 0 ? 0.12 : R(0.66, 1.47)) * r;
    const rise = r * (i === 0 ? 2.89 : R(1.37, 2.77));
    const root = step(origin, radial(angle, r * 0.19));
    const face = step(origin, radial(angle, reach, rise));
    const mid = between(root, face, 0.54);
    mid.y += r * 0.34;
    crock.shoot([root, mid, face], [0.005, 0.004, 0.0023], 4, C(0x687947));
    for (let k = 0; k < 4; k++) {
      const a = angle + k * 2.84;
      const p = between(k > 1 ? mid : root, k > 1 ? face : mid, 0.19 + 0.42 * (k % 2));
      if (isHydrangea) {
        const d = radial(a, R(0.48, 0.97) * r, r * R(-0.32, 0.37));
        sprays.spray(
          11,
          p,
          d,
          r * 0.61,
          C(pick(greens), R(0.72, 1.13)),
          R(-0.46, 0.46),
          0.28 * r,
          0.16 * r,
          3,
          0.08 * r,
        );
      } else {
        sprays.spray(5, p, radial(a, r * 0.78, r * 0.39), r * 0.82, C(pick(greens)), R(-1, 1));
      }
    }
    const tint = isHydrangea && rand() < 0.21 ? pick(blooms) : base;
    if (!isHydrangea) {
      sprays.floret(
        13,
        face,
        radial(angle, R(0.06, 0.68), 1).normalize(),
        r * R(0.135, 0.227),
        C(base, R(0.88, 1.1)),
        angle,
      );
      continue;
    }
    // A floret sits on a small dome; the underside has fewer flowers.
    const count = far ? 16 : 43;
    const radius = R(0.41, 0.59) * r;
    for (let j = 0; j < count; j++) {
      const y = 1 - (1.41 * j) / count;
      const a = 2.39996 * j + angle;
      const normal = radial(a, Math.sqrt(1 - y * y), y);
      const center = step(face, normal, radius * R(0.89, 1.04));
      const size = radius * R(0.275, 0.366) * (far ? 1.55 : 1);
      const lit = C(tint, R(0.79, 1.12) * (0.79 + y * 0.27));
      sprays.floret(12, center, normal, size, lit, rand() * TAU);
    }
  }
}

function shrub(g, base, r, h, pruned = false) {
  const { wood, sprays, R, rand, pick, far } = g;
  const count = far ? 6 : pruned ? 13 : 8;
  const palette = pruned ? [0x6a8e52, 0x678155, 0x586f44] : [...greens, 0x92af65];
  const tint = C(pruned ? 0x9d8b72 : 0x999765);
  for (let i = 0; i < count; i++) {
    const angle = i * 2.4 + R(-0.34, 0.34);
    const t = i / count;
    const start = step(base, radial(angle, r * R(0.21, 0.5)));
    const d = r * (0.25 + 1.26 * t) * R(0.69, 1.14);
    const end = step(base, radial(angle, d, h * R(0.79, 1.18) * (1 - 0.36 * t)));
    const mid = step(between(start, end, 0.56), radial(angle + 1.32, r * 0.19));
    wood.shoot([start, mid, end], [r * 0.067, r * 0.041, 0.003], 5, tint);
    for (let j = 0; j < (pruned ? 4 : 3); j++) {
      const a = angle + R(-0.4, 0.4) + j * 2.4;
      const from = between(mid, end, j === 0 ? 1 : R(0.12, 0.81));
      const q = step(from, radial(a, r * R(0.33, 0.87), r * R(0.11, 0.47)));
      wood.shoot([from, q], [0.006, 0.002], 4, tint);
      const leaves = far ? 4 : pruned ? 8 : 6;
      for (let f = 0; f < leaves; f++) {
        const theta = a + 2.42 * f;
        const l = R(0.76, 1.51) * r;
        const u = f === 0 ? R(0.15, 0.39) : R(0.62, 1.04);
        const dir = radial(theta, l * u, l * (f === 0 ? 1 : R(-0.49, 1)));
        const color = C(pick(palette), R(0.73, 1.21) * (0.74 + (0.24 * (q.y - base.y)) / h));
        sprays.spray(rand() > 0.54 ? 7 : 4, q, dir, l, color, R(-1.32, 1.32), 0.14 * l, 0.12 * l, far ? 1 : 2);
      }
    }
  }
}

function wateringCan(g, base, r, h) {
  const { crock, p, R } = g;
  const color = C(pickCanColor(R));
  const A = V(-p.side * 0.68, 0, Math.sign(p.gate) * 0.74);
  const edge = step(base, U, h * 0.65);
  const nose = step(edge, A, r * 1.94).addScaledVector(U, 0.58 * h);
  const pipe = step(edge, A, r * 0.78);
  const d = nose.clone().sub(pipe).normalize();
  crock.pot(
    base,
    r,
    h,
    1,
    [
      [0.84, 0, 0.63],
      [0.91, 0.07, 1],
      [0.89, 0.77, 1],
      [0.92, 0.8, 0.82],
      [0.68, 0.97, 0.94],
      [0.64, 1, 0.97],
      [0.58, 0.99, 0.6],
      [0.51, 0.7, 0.27],
      [0.001, 0.7, 0.2],
    ],
    color,
    g.rand,
    18,
  );
  crock.shoot([pipe, nose], [0.028, 0.013], 9, color);
  crock.shoot(
    [nose, step(nose, d, 0.031), step(nose, d, 0.038), step(nose, d, 0.039)],
    [0.016, 0.043, 0.043, 0.0001],
    12,
    C(0xb2b4a2),
  );
  const handle = [];
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI;
    const v = step(base, U, h * (0.78 + 0.78 * Math.sin(a)));
    handle.push(step(v, A, r * 0.83 * Math.cos(a)));
  }
  crock.shoot(
    handle,
    handle.map(() => 0.013),
    7,
    color,
  );
}

function pickCanColor(R) {
  return R(0, 1) < 0.5 ? 0x457775 : 0x708868;
}

function planter(g, d, r, stretch, code) {
  const { R, pick, rand, p, crock, far } = g;
  // Match the garden apron top. Keep the 0 mm top of the drain covers
  // separate, so the surrounding paving will not fight with the gates.
  const base = V(p.side * (p.wall - 0.126 - r - R(0.012, 0.067)), -0.003, -d);
  const h = r * R(1.33, 1.94);
  if (code === 'a') {
    g.inventory.wateringCans++;
    wateringCan(g, base, r, h * 0.79);
    return;
  }
  g.inventory.planters++;
  if (stretch > 1) g.inventory.troughs++;
  const flared = rand() > 0.42;
  const glazeType = rand() > 0.53;
  const paint = C(pick(glazeType ? glaze : clay), R(0.84, 1.1));
  const soil = C(0x3b3426);
  const foot = flared ? 0.63 : 0.8;
  const profile = [
    [foot, 0, 0.43],
    [foot, 0.053, 0.68],
    [foot + 0.034, 0.065, 0.69],
    [foot + 0.048, 0.094, 0.78],
    [flared ? 0.89 : 0.96, 0.64, 1],
    [0.92, 0.817, 0.91],
    [0.91, 0.835, 0.66],
    [1, 0.862, 0.81],
    [1, 0.989, 1.07],
    [0.966, 1, 1.14],
    [0.89, 1, 1.02],
    [0.863, 0.966, 0.66],
    [0.848, 0.837, 0.44],
    [0.831, 0.831, 0.7, soil],
    [0.43, 0.843, 0.85, soil],
    [0.0001, 0.849, 0.57, soil],
  ];
  if (glazeType && stretch === 1) {
    const white = C(0xc9c5ad);
    profile.splice(5, 0, [0.933, 0.675, 0.96, white], [0.939, 0.727, 1.03, white], [0.939, 0.73, 0.96]);
  }
  const segments = stretch > 1 ? 24 : far ? 12 : 18;
  crock.pot(base, r, h, stretch, profile, paint, rand, segments);
  if (!far) {
    // Vermiculite, moss and pebbles break up the surface of wet potting soil.
    const grit = g.ctx.rng(Math.round((p.s + d) * 2071));
    const tones = [0x88755c, 0x514330, 0x64594c, 0x526040, 0x39402d, 0xc0ad8e];
    const count = Math.floor(8 * stretch);
    for (let i = 0; i < count; i++) {
      const angle = grit() * TAU;
      const distance = (0.22 + grit() * 0.49) * r;
      const q = step(base, radial(angle, distance, h * 0.818));
      q.z = base.z + (q.z - base.z) * stretch;
      const s = 0.003 + grit() * 0.009;
      const cap = step(q, U, h * 0.026 + s * 0.56);
      const color = C(tones[Math.floor(grit() * tones.length)]);
      crock.shoot([q, cap, step(cap, U, s * 0.49)], [s * 1.35, s, s * 0.02], 4, color);
    }
  }
  const plants = stretch > 1 ? 3 : 1;
  for (let i = 0; i < plants; i++) {
    const root = step(base, U, h * 0.827);
    if (plants === 3) root.z += (i - 1) * r * 1.29;
    const size = plants === 3 ? r * 0.69 : r;
    switch (code.toLowerCase()) {
      case 's':
        shrub(g, root, size * 0.85, size * R(2.94, 4.47));
        break;
      case 'f':
      case 'h':
        flowers(g, root, size, code.toLowerCase() === 'h');
        break;
      case 'l':
        foliage(g, root, size, 10, far ? 13 : 24);
        break;
      case 'b':
        foliage(g, root, size, 9, far ? 8 : 17);
        break;
      case 'i':
        foliage(g, root, size, 14, far ? 9 : 17);
        break;
      default:
        foliage(g, root, size, 8, far ? 8 : 15);
    }
  }
}

export function beds(g) {
  const { p, rand, pick, R, ctx, far, sprays, crock, wood } = g;
  const insideWall = (on) => {
    crock.inside = wood.inside = sprays.inside = on;
  };
  insideWall(false);
  const sequence = (p.side < 0 ? left : right)[p.index];
  const sign = Math.sign(p.gate);
  const spans = [];
  crock.planterSpans = spans;
  const maxD = p.w * 0.5 - 0.16;
  const reserved = bikes.has(`${p.side}:${p.index}`);
  const free = (d, extent) => {
    if (Math.abs(d) + extent > maxD || Math.abs(d - p.gate) < 1.17 + extent) return false;
    if (reserved && Math.abs(d + 1.75 * sign) < 1.22 + extent) return false;
    if (spans.some(([x, r]) => Math.abs(x - d) < r + extent + 0.026)) return false;
    const s = p.s + d;
    return !ctx.poles.some((post) => post.side === p.side && Math.abs(s - post.s) < 0.43 + extent);
  };
  for (const item of sequence) {
    const long = item !== item.toLowerCase();
    const stretch = long ? R(2.16, 2.57) : 1;
    const r = item === 'a' ? 0.119 : R(0.111, 0.175);
    const half = stretch * r;
    const start = 1.2 + half + R(0.012, 0.17);
    for (let attempt = 0; attempt < 110; attempt++) {
      const d = p.gate - sign * (start + attempt * 0.057);
      if (!free(d, half)) continue;
      spans.push([d, half]);
      planter(g, d, r, stretch, item);
      break;
    }
  }

  // Free-growing privacy shrubs behind selected masonry walls and posts.
  insideWall(true);
  if ((p.index * 3 + p.side + 2) % 5 < 3 || p.index === 2 || p.index === 5) {
    const n = 1 + (p.index % 3);
    const first = p.gate - sign * (1.7 + R(0.08, 0.51));
    for (let i = 0; i < n; i++) {
      const d = first - sign * i * R(0.64, 0.99);
      const pos = V(p.side * (p.wall + 0.48), 0.012, -d);
      shrub(g, pos, R(0.23, 0.41), R(1.41, 2.24), true);
    }
  }
  // Weeds germinate in short colonies along wall joints and around drain lips.
  insideWall(false);
  const groups = far ? 4 : Math.floor(R(7, 17));
  for (let i = 0; i < groups; i++) {
    const d = R(-maxD, maxD);
    if (Math.abs(d - p.gate) < 0.92) continue;
    const byDrain = rand() < 0.39;
    const h = byDrain ? R(0.037, 0.135) : R(0.064, 0.207);
    const n = R(2, 7);
    for (let j = 0; j < n; j++) {
      const angle = R(0, TAU);
      const root = byDrain
        ? V(p.side * (2.165 + R(0, 0.034)), 0.001, -d + R(-0.123, 0.123))
        : V(p.side * (p.wall - 0.139 - R(0, 0.038)), 0.001, -d + R(-0.16, 0.16));
      for (const post of sprays.posts) {
        const dz = p.s - root.z - post.s;
        if (Math.abs(dz) < 0.31) root.z -= Math.sign(dz || 1) * (0.31 - Math.abs(dz));
      }
      const tint = C(pick(greens), R(0.62, 1.14));
      sprays.spray(
        rand() > 0.16 ? 15 : 5,
        root,
        radial(angle, h * 0.35, h * R(0.69, 1.05)),
        h,
        tint,
        R(-0.7, 0.7),
      );
    }
  }
}
