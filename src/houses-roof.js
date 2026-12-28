import { tint } from './houses-mesh.js';

// J-type 53A kawara, effective cover 265 mm across x 235 mm up the rake.
// A low rolled seam, deep pan and raised lip form an asymmetric wave at the eave.
const wave = [
  [0, 0.039],
  [0.068, 0.064],
  [0.154, 0.068],
  [0.24, 0.037],
  [0.38, 0.014],
  [0.58, 0.005],
  [0.79, 0.011],
  [0.912, 0.025],
  [1, 0.039],
];
const charcoal = 0x34383d;

function slope(p, options) {
  const {
    q,
    halfU,
    run,
    pitch,
    tile,
    timber,
    gutter,
    hip = false,
    full = true,
    metal = false,
    rafter = 0.57,
  } = options;
  const n = Math.max(2, Math.round((halfU * 2) / 0.265));
  const du = (halfU * 2) / n;
  const row = 0.235 / Math.sqrt(1 + pitch * pitch);
  const reach = (u) => (hip ? Math.min(run, Math.max(0, halfU - Math.abs(u))) : run);
  const at = (u, r, h = 0) => q(u, r * pitch + h, r);
  const base = (u, r) => at(u, r, -0.105);
  const side = Math.max(0, halfU - run);
  const z1 = reach(0);
  // A solid deck under the clay. The underside is intentionally darkened.
  if (hip && side === 0) {
    p.tri('wood', timber, base(halfU, 0), base(-halfU, 0), base(0, z1), [0, 0, 2, 2], 0.54);
  } else {
    const cap = hip ? side : halfU;
    p.quad('wood', timber, base(halfU, 0), base(-halfU, 0), base(-cap, z1), base(cap, z1), [0, 0, 4, 2], 0.54);
  }
  p.quad(
    'wood',
    timber,
    base(-halfU, 0),
    base(halfU, 0),
    at(halfU, 0),
    at(-halfU, 0),
    [0, 0, 0.14, halfU],
    0.79,
    true,
  );
  for (const s of [-1, 1]) {
    const a = base(s * halfU, 0);
    const b = at(s * halfU, 0);
    const x = hip ? s * side : s * halfU;
    const c = at(x, z1);
    const d = base(x, z1);
    const points = s === 1 ? [a, d, c, b] : [a, b, c, d];
    p.quad('wood', timber, ...points, [0.1, 0.1, 0.19, 1.8], 0.77);
  }
  const count = Math.floor((2 * halfU) / 0.427);
  for (let i = 0; i <= count; i++) {
    const u = -halfU + 0.085 + ((halfU * 2 - 0.17) * i) / count;
    const end = Math.min(reach(u), rafter + 0.12);
    if (end < 0.102) continue;
    const r = 0.041;
    const a = at(u - r, 0.03, -0.192),
      b = at(u + r, 0.03, -0.192);
    const c = at(u + r, 0.03, -0.094),
      d = at(u - r, 0.03, -0.094);
    const e = at(u - r, end, -0.192),
      f = at(u + r, end, -0.192);
    const g = at(u + r, end, -0.094),
      h = at(u - r, end, -0.094);
    p.quad('wood', timber, a, b, c, d, [0.25, 0.35, 0.32, 0.418]);
    p.quad('wood', timber, b, f, g, c, [0.1, 0.5, 0.18, 1.15], 0.79, true);
    p.quad('wood', timber, e, a, d, h, [0.1, 0.5, 0.18, 1.15], 0.72, true);
    p.quad('wood', timber, a, e, f, b, [0.13, 0.14, 0.23, 0.7], 0.65);
  }
  if (metal) {
    p.quad('metal', tile, at(-halfU, 0), at(halfU, 0), at(halfU, run), at(-halfU, run));
    for (let i = 0; i <= n; i += 2) {
      const u = -halfU + du * i;
      p.rod('metal', tile, at(u, 0, 0.008), at(u, run, 0.008), 0.013, 5);
    }
  } else {
    for (let k = 0; k < n; k++) {
      const c = tint(tile, 0.93 + p.r() * 0.12);
      const start = -halfU + k * du;
      for (let j = 0; j < wave.length - 1; j++) {
        const [u0, h0] = wave[j],
          [u1, h1] = wave[j + 1];
        const u = start + u0 * du,
          v = start + u1 * du;
        const maxA = reach(u),
          maxB = reach(v);
        const t0 = (k + u0) / 4,
          t1 = (k + u1) / 4;
        const edgeA = at(u, -0.033, h0 + 0.012),
          edgeB = at(v, -0.033, h1 + 0.012);
        p.quad(
          'ceramic',
          c,
          at(u, -0.033, -0.027),
          at(v, -0.033, -0.027),
          edgeB,
          edgeA,
          [t0, 0.075, t1, 0.147],
          0.79,
        );
        // Model the bottom overlap where it reads against the sky. Courses
        // farther up use a repeating, position-locked tile seam in the albedo.
        if (full && Math.min(maxA, maxB) > row + 0.023) {
          const a = at(u, row, h0),
            b = at(v, row, h1);
          const A = at(u, row, h0 + 0.019),
            B = at(v, row, h1 + 0.019);
          p.quad('ceramic', c, edgeA, edgeB, b, a, [t0, 0.006, t1, 0.245]);
          p.quad('ceramic', c, a, b, B, A, [t0, 0.251, t1, 0.27], 0.69);
          p.quad('ceramic', c, A, B, at(v, maxB, h1), at(u, maxA, h0), [
            t0,
            0.256,
            t1,
            (Math.max(maxA, maxB) / row) * 0.25,
          ]);
        } else {
          p.quad('ceramic', c, edgeA, edgeB, at(v, maxB, h1), at(u, maxA, h0), [
            t0,
            0.006,
            t1,
            (Math.max(maxA, maxB) / row) * 0.25,
          ]);
        }
      }
      if (full) {
        const u = start + du * 0.12;
        p.rod('ceramic', tile, q(u, 0.019, 0.016), q(u, 0.019, -0.051), 0.043, 8);
        p.rod('ceramic', tint(tile, 0.82), q(u, 0.019, -0.051), q(u, 0.019, -0.057), 0.029, 8, false);
      }
    }
  }

  if (!hip)
    for (const s of [-1, 1]) {
      const x = s * halfU;
      const d = at(x, 0, -0.013),
        c = at(x, run, -0.013);
      p.rod('ceramic', tile, d, c, 0.057, 7);
      p.rod('ceramic', tile, at(x, -0.073, 0.043), at(x, run, 0.043), 0.047, 8);
      if (!full) continue;
      const courseCount = Math.floor(run / row);
      for (let j = 0; j < courseCount; j++) {
        const t = j * row;
        p.rod('ceramic', tile, at(x, t - 0.032, 0.043), at(x, t + 0.004, 0.043), 0.052, 7, false);
      }
    }

  if (!gutter) return;
  // Half-round rainwater head. The narrow bead and hangers break the shine.
  p.rod('paint', gutter, q(-halfU, -0.079, -0.069), q(halfU, -0.079, -0.069), 0.055, 10);
  p.rod('metal', tint(gutter, 1.18), q(-halfU, -0.042, -0.109), q(halfU, -0.042, -0.109), 0.009, 6);
  for (let j = 0; j <= count; j += 2) {
    const u = -halfU + 0.085 + ((halfU * 2 - 0.17) * j) / count;
    p.rod('metal', charcoal, q(u - 0.016, -0.079, -0.069), q(u + 0.016, -0.079, -0.069), 0.059, 8, false);
    p.rod('metal', charcoal, q(u, -0.105, -0.077), q(u, -0.119, 0.081), 0.011, 5, false);
  }
}

function gable(p, orient, width, z, y, pitch, wall, wood, front) {
  const half = width * 0.5,
    rise = half * pitch;
  const point = (u, h, d) => orient(u, y + h, z + d);
  const A = point(-half, 0, 0),
    B = point(half, 0, 0),
    C = point(0, rise, 0);
  p.tri('plaster', wall, A, B, C, [0.11, 0.16, 2.4, 0.91], 0.78);
  p.rod('wood', wood, point(-half, 0.011, 0.026), point(half, 0.011, 0.026), 0.089, 4);
  for (let i = -2; i <= 2; i++) {
    const u = i * 0.273 * half;
    p.rod(
      'wood',
      wood,
      point(u, 0.03, 0.021),
      point(u, rise - Math.abs(u) * pitch, 0.021),
      i === 0 ? 0.084 : 0.053,
      4,
    );
  }
  for (const sign of [-1, 1]) {
    p.rod('wood', wood, point(sign * half, 0, 0.046), point(0, rise, 0.046), 0.085, 4);
  }
  if (!front || rise < 0.89) return;
  const w = 0.43;
  const v = rise * 0.521;
  p.quad(
    'paint',
    0x2d2927,
    point(-w, v - 0.176, 0.089),
    point(w, v - 0.176, 0.089),
    point(w, v + 0.176, 0.089),
    point(-w, v + 0.176, 0.089),
  );
  for (let j = 0; j < 7; j++) {
    const t = v - 0.15 + 0.05 * j;
    p.rod('wood', wood, point(-w, t, 0.117), point(w, t, 0.117), 0.021, 5);
  }
}

export function roof(p, options) {
  const { width, depth, base, pitch, tile, timber, gutter, wall, mode, projection } = options;
  const hip = mode === 'hip';
  const front = mode === 'front' || (hip && depth * 0.5 + projection > width * 0.5 + 0.376);
  const halfU = (front ? depth : width) * 0.5 + (front ? projection : 0.376);
  const run = (front ? width : depth) * 0.5 + (front ? 0.377 : projection);
  const center = -depth / 2;
  const orient = (x, y, z) => (front ? [-z, y, center + x] : [x, y, center + z]);
  if (!hip) {
    for (const dir of [-1, 1]) {
      const o = (x, y, z) => orient(dir * z, y, -dir * x);
      const over = front ? projection : 0.376;
      const end = (front ? depth : width) * 0.5;
      gable(
        p,
        o,
        front ? width : depth,
        end,
        base + (front ? 0.377 : projection) * pitch - 0.104,
        pitch,
        wall,
        timber,
        front && dir === 1,
      );
      const above = base + run * pitch;
      const point = (u, h) => o(u, h, end + over - 0.042);
      p.rod('wood', timber, point(-run, base - 0.067), point(0, above - 0.067), 0.109, 4);
      p.rod('wood', timber, point(run, base - 0.067), point(0, above - 0.067), 0.109, 4);
    }
  }
  for (const dir of [-1, 1]) {
    const q = (u, h, r) => orient(dir * u, base + h, dir * (run - r));
    slope(p, { q, halfU, run, pitch, tile, timber, gutter, hip, full: dir > 0 || front, rafter: projection });
    if (hip) {
      const q2 = (u, h, r) => orient(dir * (halfU - r), base + h, -dir * u);
      slope(p, { q: q2, halfU: run, run: halfU, pitch, tile, timber, gutter, hip, full: front && dir > 0 });
      for (const s of [-1, 1]) {
        const end = halfU - run;
        p.rod(
          'ceramic',
          tile,
          orient(dir * halfU, base + 0.073, s * run),
          orient(dir * end, base + run * pitch + 0.073, 0),
          0.097,
          9,
        );
      }
    }
  }
  const end = hip ? halfU - run : halfU + 0.053;
  const high = base + run * pitch;
  for (let k = 0; k < 3; k++) {
    const y = high + 0.046 + k * 0.052;
    p.rod(
      'ceramic',
      k === 2 ? tile : tint(tile, 0.76),
      orient(-end, y, 0),
      orient(end, y, 0),
      k === 2 ? 0.093 : 0.128,
      k === 2 ? 10 : 4,
    );
  }
  for (const s of [-1, 1]) {
    const at = (u, h, v = 0) => orient(s * (end + u), high + h, v);
    p.rod('ceramic', tile, at(-0.048, 0.116), at(0.033, 0.116), 0.147, 9);
    p.rod('ceramic', tint(tile, 0.71), at(0.034, 0.12), at(0.059, 0.12), 0.101, 10);
    p.rod('ceramic', tile, at(0.059, 0.12), at(0.073, 0.12), 0.057, 8);
    for (const v of [-1, 1])
      p.rod('ceramic', tile, at(-0.031, 0.057, v * 0.143), at(0.018, 0.057, v * 0.143), 0.074, 8);
  }
}

export function canopy(p, x, width, height, projection, pitch, tile, timber, gutter, metal = false) {
  const q = (u, h, r) => [x + u, height + h, projection - r];
  slope(p, {
    q,
    halfU: width * 0.5,
    run: projection + 0.02,
    pitch,
    tile,
    timber,
    gutter,
    metal,
    rafter: projection,
    full: !metal,
  });
  for (const side of [-1, 1]) {
    const a = x + side * (width * 0.5 - 0.122);
    p.rod('wood', timber, [a, height - 0.401, 0.028], [a, height - 0.112, projection - 0.165], 0.047, 4);
  }
}
