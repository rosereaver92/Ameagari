import * as T from 'three';
import {
  bar,
  box,
  cyl,
  ellipsoid,
  lathe,
  lightPattern,
  luminous,
  material,
  patch,
  pi,
  pipe,
  sub,
  torus,
  v,
} from './utilities-kit.js';

// An original compact, high-roof kei hatchback, in metres. +Z is forward.
// Loft the sheet metal and glass separately so the pillars and wheel wells
// have real depth. No car photograph or pre-rendered billboard is involved.
const tires = [-1.18, 1.18];
const sides = [-1, 1];
const mix = (a, b, t) => a + (b - a) * t;
const floor = 0.19;
const arch = 0.324;
const end = 1.521;
const crown = 0.895;
const belt = (z) => crown - 0.049 * Math.max(0, (z - 0.76) / 0.893) ** 1.28;
const faceX = (y) => 0.724 - 0.146 * (y - 0.52) ** 2;
const sideX = (z, y) =>
  faceX(y) +
  0.007 * Math.exp(-32 * (Math.abs(z) - 1.18) ** 2) +
  0.006 * Math.exp(-230 * (y - 0.669) ** 2) -
  0.005 * Math.exp(-54 * (y - 0.393) ** 2);
const lip = (q) => floor + 0.421 * Math.sqrt(Math.max(0, 1 - q * q));
const deck = (z, u) => belt(z) + 0.017 * (1 - u * u);

function wheels(car, f, mats) {
  const rim = mats.trim;
  for (const z of tires)
    for (const side of sides) {
      const wheel = sub(car, side * 0.639, 0.277, z);
      wheel.rotation.z = -side * pi * 0.5;
      lathe(
        wheel,
        f.rubber,
        0,
        0,
        0,
        [
          [0.166, -0.077],
          [0.219, -0.08],
          [0.252, -0.073],
          [0.273, -0.062],
          [0.277, -0.051],
          [0.277, 0.051],
          [0.273, 0.062],
          [0.251, 0.073],
          [0.223, 0.081],
          [0.177, 0.079],
          [0.166, 0.077],
          [0.166, -0.077],
        ],
        36,
      );
      // Circumferential grooves, raised sidewall beads and steel dish.
      for (const axial of [-0.035, 0, 0.035]) {
        cyl(wheel, f.seam, 0, axial, 0, 0.2773, 0.005, 36, 0.2773, true);
      }
      for (const [r, w] of [
        [0.183, 0.003],
        [0.237, 0.0023],
        [0.247, 0.0016],
      ]) {
        torus(wheel, f.black, 0, 0.077 - (r > 0.235 ? 0.003 : 0), 0, r, w, 30, 4).rotation.x = 0.5 * pi;
      }
      lathe(
        wheel,
        rim,
        0,
        0,
        0,
        [
          [0.001, 0.074],
          [0.064, 0.074],
          [0.108, 0.066],
          [0.136, 0.055],
          [0.16, 0.061],
          [0.171, 0.075],
          [0.179, 0.075],
          [0.179, 0.056],
        ].reverse(),
        32,
      );
      torus(wheel, f.chrome, 0, 0.077, 0, 0.173, 0.006, 34).rotation.x = 0.5 * pi;
      cyl(wheel, f.black, 0, 0.072, 0, 0.073, 0.018, 22);
      cyl(wheel, rim, 0, 0.079, 0, 0.062, 0.015, 22, 0.057);
      cyl(wheel, f.iron, 0, 0.09, 0, 0.034, 0.007, 18, 0.031);
      for (let i = 0; i < 12; i++) {
        const anchor = sub(wheel);
        anchor.rotation.y = (2 * pi * i) / 12;
        ellipsoid(anchor, f.seam, 0, 0.062, 0.128, 0.021, 0.005, 0.024, 10, 5);
        if (i % 3 === 0) cyl(anchor, f.chrome, 0, 0.091, 0.048, 0.009, 0.013, 6);
      }
      bar(wheel, f.black, [0.018, 0.06, 0.153], [0.018, 0.086, 0.153], 0.005, 6);
    }
}

function fenders(car, f, mats) {
  const body = mats.body;
  const ramp = (t, a, b) => T.MathUtils.smoothstep(t, a, b);
  // Ease the deck over the front and back edges. Apply the same forming
  // function to each adjoining patch so there is no seam along the roll.
  function rolled([x, y, z]) {
    const height = belt(z);
    const t = Math.max(0, Math.min(1, (y - height + 0.102) / 0.102));
    const sx = ramp(Math.abs(x), 0.58, 707 / 1000) * ramp(Math.abs(z), 1.31, 1.51);
    const sz = ramp(Math.abs(z), 1.572, 1.656);
    return [
      x - Math.sign(x) * 0.013 * t * t * sx,
      y - 0.011 * t * (sx * 0.61 + sz * 0.74),
      z - Math.sign(z) * 0.021 * t * t * sz,
    ];
  }
  function sheet(nx, ny, fn, flip) {
    patch(car, body, nx, ny, (u, t) => rolled(fn(u, t)), flip);
  }
  const fold = (t) => 1 - (1 - t) ** 1.54;
  box(car, f.seam, 0, 0.373, 0, 1.113, 0.405, 3.126, 0.065, 2);
  box(car, f.black, 0, 0.321, 0, 1.347, 0.231, 1.613, 0.03);
  for (const side of sides) {
    // The four undercut arches continue inward to dark liner surfaces.
    for (const wheelZ of tires) {
      function p(u, dy = 0) {
        const q = -Math.cos(u * pi);
        const z = wheelZ + arch * q;
        const y = lip(q) + dy;
        return [side * (sideX(z, y) + 0.002), y, z];
      }
      sheet(
        28,
        12,
        (u, t) => {
          const [, bottom, z] = p(u);
          const y = mix(bottom, belt(z), fold(t));
          return [side * sideX(z, y), y, z];
        },
        side > 0,
      );
      patch(
        car,
        f.seam,
        28,
        1,
        (u, t) => {
          const [x, y, z] = p(u);
          return [mix(x, side * 0.505, t), y, z];
        },
        side < 0,
      );
      pipe(
        car,
        f.black,
        Array.from({ length: 25 }, (_, i) => p(i / 24)),
        0.012,
        32,
        6,
      );
      pipe(
        car,
        body,
        Array.from({ length: 25 }, (_, i) => p(i / 24, 0.018)),
        0.007,
        32,
        6,
      );
      box(car, f.seam, side * 0.56, 0.33, wheelZ, 0.037, 0.459, 0.586, 0.01);
      box(car, f.rubber, side * 0.629, 0.184, wheelZ - 0.299, 0.139, 0.131, 0.018, 0.006);
    }
    for (const [from, to] of [
      [-end, tires[0] - arch],
      [tires[0] + arch, tires[1] - arch],
      [tires[1] + arch, end],
    ]) {
      sheet(
        10,
        12,
        (u, t) => {
          const z = mix(from, to, u),
            y = mix(floor, belt(z), fold(t));
          return [side * sideX(z, y), y, z];
        },
        side > 0,
      );
    }
    for (const direction of sides) {
      sheet(
        14,
        12,
        (u, t) => {
          const a = u * pi * 0.5;
          const z = direction * (end + 0.132 * Math.sin(a));
          const y = mix(floor, belt(z), fold(t));
          const x = sideX(direction * end, y) - 0.148 * (1 - Math.cos(a));
          return [side * x, y, z];
        },
        direction * side > 0,
      );
    }
    const door = (z, y) => [side * (sideX(z, y) + 0.001), y, z];
    const seam = (pts) =>
      pipe(
        car,
        f.seam,
        pts.map(([z, y]) => door(z, y)),
        0.0033,
        18,
        4,
      );
    seam([
      [-1.126, 0.895],
      [-1.105, 0.742],
      [-1.095, 0.635],
      [-0.936, 0.539],
      [-0.84, 0.388],
      [-0.793, 0.25],
      [-0.739, 0.233],
      [-0.368, 0.232],
      [0.418, 0.232],
      [0.72, 0.24],
      [0.773, 0.344],
      [0.784, 0.679],
      [0.787, 0.889],
    ]);
    seam([
      [-0.177, 0.895],
      [-0.173, 0.695],
      [-0.154, 0.46],
      [-0.128, 0.237],
    ]);
    // Door handles sit over a shallow thumb recess.
    for (const z of [-0.966, -0.036]) {
      const x = side * sideX(z, 0.789);
      ellipsoid(car, f.iron, x, 0.789, z, 0.009, 0.033, 0.076, 15, 7);
      box(car, mats.trim, x + side * 0.014, 0.795, z, 0.022, 0.023, 0.137, 0.011, 2);
      if (z > -0.1) bar(car, f.chrome, [x, 0.747, z - 0.047], [x + side * 0.006, 0.747, z - 0.047], 0.01, 12);
    }
    box(car, f.iron, side * 0.708, 0.21, 0, 0.034, 0.043, 1.65, 0.011);
    box(car, mats.trim, side * 0.722, 0.226, 0, 0.011, 0.01, 1.643, 0.004);
    pipe(
      car,
      mats.trim,
      [-1.417, -1.18, -0.851, 0, 0.86, 1.18, 1.415].map((z) => door(z, 0.682)),
      0.0043,
      25,
      5,
    );
    // Indicator repeaters behind the front arches.
    ellipsoid(car, mats.amber, side * 0.723, 0.718, 0.967, 0.012, 0.017, 0.041, 12, 6);
  }
  for (const direction of sides) {
    sheet(
      24,
      12,
      (u, t) => {
        const q = 2 * u - 1,
          z = 1.653;
        const y = mix(floor, belt(z * direction), fold(t));
        return [q * (sideX(direction * end, y) - 0.148), y, direction * (z + 0.026 * (1 - q * q))];
      },
      direction < 0,
    );
  }
  // Keep the entire cabin opening clear. Narrow sills wrap around the
  // instrument binnacle, inner doors and the rear parcel shelf.
  for (const side of sides) {
    for (const [from, to, inner] of [
      [-end, -1.462, 0],
      [-1.462, 0.744, 0.647],
      [0.744, end, 0],
    ]) {
      sheet(
        12,
        21,
        (u, t) => {
          const z = mix(from, to, t);
          const width = sideX(z, belt(z));
          const x = mix(inner, width, u);
          return [side * x, deck(z, x / width), z];
        },
        side > 0,
      );
    }
    for (const d of sides) {
      sheet(
        12,
        14,
        (u, t) => {
          const a = t * pi * 0.5;
          const z = d * (end + 0.132 * Math.sin(a));
          const x = sideX(end * d, belt(z)) - 0.148 * (1 - Math.cos(a));
          return [side * x * u, deck(z, u), z];
        },
        side * d > 0,
      );
      sheet(
        12,
        1,
        (u, t) => {
          const z = 1.653 * d;
          return [
            side * (sideX(d * end, belt(z)) - 0.148) * u,
            mix(deck(z, u), belt(z), t),
            z + d * 0.026 * (1 - 0.996 * u * u) * t,
          ];
        },
        side * d > 0,
      );
    }
    const seam = [];
    for (const z of [0.805, 0.935, 1.139, 1.365, 1.509, 1.581]) {
      const x = 0.534 + (1.58 - z) * 0.057;
      seam.push(rolled([side * x, deck(z, x / sideX(z, belt(z))), z]));
    }
    pipe(car, f.seam, seam, 0.003, 17, 5);
  }
}

const yCab = (t) => 0.886 + 0.536 * t;
const cabinX = (t) => 0.704 - 0.092 * t + 0.016 * 4 * t * (1 - t);
const aPillar = (t) => 0.747 - 0.339 * t;
const cPillar = (t) => -1.491 + 0.129 * t;
const endCab = (d, u, t) => {
  const w = (d > 0 ? 0.619 : 0.627) - 0.081 * t;
  const z = d > 0 ? 0.838 - 0.377 * t : -1.574 + 0.136 * t;
  return v(w * u, yCab(t) + 0.013 * (1 - u * u), z + d * (0.041 + 0.015 * t) * (1 - u * u));
};

function canopy(car, f, mats) {
  const { body, glass, roof, trim } = mats;
  for (const side of sides) {
    const stripe = (mat, z0, z1, t0 = 0, t1 = 1) => {
      patch(
        car,
        mat,
        6,
        9,
        (u, t) => {
          t = mix(t0, t1, t);
          return [side * cabinX(t), yCab(t), mix(z0(t), z1(t), u)];
        },
        side > 0,
      );
    };
    const B = (t) => -0.177 - 0.021 * t,
      D = (t) => -1.046 - 0.047 * t;
    const edge = (fn, offset) => (t) => fn(t) + offset;
    for (const [left, right] of [
      [cPillar, edge(cPillar, 0.083)],
      [edge(D, -0.015), edge(D, 0.015)],
      [edge(B, -0.042), edge(B, 0.042)],
      [edge(aPillar, -0.046), aPillar],
    ]) {
      stripe(left === cPillar || right === aPillar ? body : f.black, left, right);
    }
    for (const [left, right] of [
      [edge(cPillar, 0.083), edge(D, -0.015)],
      [edge(D, 0.015), edge(B, -0.042)],
      [edge(B, 0.042), edge(aPillar, -0.046)],
    ]) {
      stripe(f.black, left, right, 0, 0.083);
      stripe(glass, left, right, 0.083, 0.941);
      stripe(f.black, left, right, 0.941, 1);
      for (const path of [left, right]) {
        pipe(
          car,
          f.rubber,
          [0.05, 0.32, 0.61, 0.9, 0.967].map((t) => [side * (cabinX(t) + 0.001), yCab(t), path(t)]),
          0.008,
          12,
          5,
        );
      }
    }
    pipe(
      car,
      trim,
      [cPillar(0.06), -1.231, -0.41, 0.335, aPillar(0.06)].map((z) => [
        side * (cabinX(0.06) + 0.002),
        yCab(0.06),
        z,
      ]),
      0.008,
      12,
      6,
    );
    for (const d of sides) {
      const edgeZ = d > 0 ? aPillar : cPillar;
      patch(
        car,
        body,
        8,
        11,
        (u, t) => {
          const last = endCab(d, side, t);
          const a = u * pi * 0.5;
          return [
            side * mix(cabinX(t), Math.abs(last.x), 1 - Math.cos(a)),
            yCab(t),
            mix(edgeZ(t), last.z, Math.sin(a)),
          ];
        },
        side * d > 0,
      );
    }
    const mirror = sub(car, 0.697 * side, 0.963, 0.582);
    bar(mirror, f.black, [0, 0, 0], [0.111 * side, 0.036, -0.02], 0.026, 10);
    ellipsoid(mirror, body, 0.115 * side, 0.064, -0.021, 0.096, 0.065, 0.067, 21, 10);
    ellipsoid(mirror, f.black, 0.115 * side, 0.063, -0.059, 0.09, 0.059, 0.034, 18, 8);
    ellipsoid(mirror, mats.mirror, 0.115 * side, 0.064, -0.071, 0.082, 0.052, 0.025, 15, 8);
  }
  for (const d of sides) {
    function pane(mat, l, r, b, t) {
      patch(car, mat, 18, 9, (x, y) => endCab(d, mix(l, r, x), mix(b, t, y)), d < 0);
    }
    pane(f.black, -1, 1, 0, 0.075);
    pane(f.black, -1, 1, 0.946, 1);
    pane(f.black, -1, -0.971, 0.075, 0.946);
    pane(f.black, 0.971, 1, 0.075, 0.946);
    pane(glass, -0.971, 0.971, 0.075, 0.946);
    for (const t of [0.078, 0.951]) {
      pipe(
        car,
        f.rubber,
        [-1, -0.6, 0, 0.6, 1].map((u) => endCab(d, u, t)),
        0.0095,
        12,
        6,
      );
    }
    for (const u of [-1, 1]) {
      pipe(
        car,
        trim,
        [0, 0.25, 0.5, 0.75, 1].map((t) => endCab(d, u, t)),
        0.006,
        9,
        6,
      );
    }
  }
  // Continuous rolled perimeter. Four arcs and four straight segments at
  // each height allow the stamped steel edge to turn tightly over the glass.
  box(car, f.black, 0, 1.424, -0.487, 1.206, 0.046, 1.894, 0.023, 2);
  const rolledRoof = [
    [1.408, 0.587, 0.947, 0.137],
    [1414 / 1000, 0.619, 0.986, 0.121],
    [1.425, 0.633, 1.013, 0.105],
    [1440 / 1000, 0.634, 1.018, 0.107],
    [1.458, 0.629, 1.013, 0.113],
    [1.472, 0.617, 1.001, 0.128],
    [1.485, 0.597, 0.981, 0.156],
    [1.497, 0.561, 0.92, 0.21],
    [1.509, 0.487, 0.826, 0.236],
    [1.518, 0.363, 0.608, 0.201],
    [1.524, 0.219, 0.381, 0.155],
    [1.526, 0.001, 0.002, 0.00065],
  ];
  patch(car, roof, 72, rolledRoof.length - 1, (u, t) => {
    const [y, w, l, r] = rolledRoof[Math.round(t * (rolledRoof.length - 1))];
    const a = 4 * (u % 1),
      q = Math.floor(a),
      fraction = a - q;
    const arc = ((q + Math.min(1, fraction * 2)) * pi) / 2;
    let x = (q < 2 ? 1 : -1) * (w - r),
      z = (q === 0 || q === 3 ? 1 : -1) * (l - r);
    if (fraction > 0.5) {
      if (q % 2 === 0) z *= 3 - 4 * fraction;
      else x *= 3 - 4 * fraction;
    }
    return [x + r * Math.sin(arc), y, -0.487 + z + r * Math.cos(arc)];
  });
  for (const side of sides) {
    pipe(
      car,
      trim,
      [
        [0.603 * side, 1.427, -1.455],
        [0.627 * side, 1.427, -1.379],
        [0.628 * side, 1.432, -0.51],
        [0.627 * side, 1.428, 0.409],
        [0.586 * side, 1.422, 0.488],
      ],
      0.008,
      26,
      6,
    );
  }
  ellipsoid(car, f.black, 0, 1.495, -1.26, 0.034, 0.034, 0.064, 14);
  bar(car, f.black, [0, 1.529, -1.28], [0, 1.668, -1.479], 0.005, 8);
  for (const offset of [-0.524, 0.316]) {
    const low = endCab(1, offset + 0.28, 0.069).add(v(0, 0.006, 0.02));
    const top = endCab(1, offset - 0.122, 0.161).add(v(0, 0.002, 0.023));
    bar(car, f.iron, low, top, 0.007, 6);
    pipe(
      car,
      f.black,
      [-0.415, 0, 0.415].map((u) => endCab(1, offset + u, 0.157 - 0.066 * u).add(v(0, 0, 0.012))),
      0.009,
      11,
      6,
    );
  }
  bar(car, f.black, [0, 0.96, -1.625], [-0.184, 1.128, -1.593], 0.009, 7);
  bar(car, f.black, [-0.349, 1.073, -1.598], [0.058, 1.157, -1.59], 0.009, 6);
  for (let i = 0; i < 8; i++) {
    const t = 0.171 + i * 0.088;
    pipe(
      car,
      f.bronze,
      [-0.895, -0.5, 0, 0.5, 0.895].map((u) => endCab(-1, u, t).add(v(0, 0, -0.0017))),
      0.00076,
      9,
      4,
    );
  }
}

function inside(car, f) {
  const fabric = material(0x302d28, 0.95, 0.02);
  const seat = material(0x534b40, 0.87, 0.01);
  box(car, f.seam, 0, 0.499, -0.358, 1.342, 0.215, 2.192, 0.065, 2);
  box(car, f.black, 0, 0.769, 0.653, 1.342, 0.339, 0.351, 0.052, 3);
  box(car, f.seam, 0, 0.888, 0.676, 1.283, 0.107, 0.319, 0.047, 2);
  box(car, f.iron, 0, 0.832, 0.482, 1.203, 0.023, 0.019, 0.008);
  box(car, f.black, 0, 0.725, -0.032, 0.18, 0.193, 0.784, 0.037);
  box(car, f.rubber, 0, 0.842, -1.274, 1.316, 0.11, 0.41, 0.035);
  box(car, f.seam, 0, 0.692, -1.435, 1.364, 0.406, 0.095, 0.023);
  for (const s of sides) {
    box(car, f.black, s * 0.661, 0.709, -0.367, 0.075, 0.406, 2.228, 0.031, 2);
    box(car, fabric, s * 0.627, 0.758, -0.397, 0.029, 0.264, 1.971, 0.012);
    for (const z of [-0.607, 0.233]) {
      box(car, f.black, s * 0.599, 0.712, z, 0.077, 0.068, 0.388, 0.031, 2);
      box(car, f.iron, s * 0.607, 0.832, z + 0.086, 0.019, 0.023, 0.105, 0.009);
    }
    box(car, f.seam, 0.55 * s, 0.737, -0.187, 0.036, 0.375, 0.12, 0.011);
    bar(car, f.rubber, [0.559 * s, 1.255, -0.199], [0.53 * s, 0.64, -0.195], 0.014);
  }
  for (const s of sides)
    for (const z of [-0.163, -1.041]) {
      const x = 0.306 * s;
      box(car, fabric, x, 0.647, z + 0.203, 0.468, 0.152, 0.456, 0.062, 2);
      box(car, fabric, x, 0.891, z + 0.02, 0.46, 0.521, 0.16, 0.075, 3).rotation.x = -0.17;
      box(car, seat, x, 0.906, z + 0.056, 0.308, 0.418, 0.119, 0.052, 3).rotation.x = -0.17;
      for (const off of [-0.071, 0.071]) cyl(car, f.steel, x + off, 1.142, z - 0.035, 0.008, 0.135, 7);
      box(car, fabric, x, 1.236, z - 0.047, 0.241, 0.15, 0.128, 0.057, 3).rotation.x = -0.14;
      for (const d of sides)
        pipe(
          car,
          fabric,
          [
            [x + d * 0.112, 0.751, z + 0.147],
            [x + d * 0.118, 0.912, z + 0.119],
            [x + d * 0.1, 1.073, z + 0.098],
          ],
          0.0028,
          7,
          5,
        );
    }
  // Right-hand drive when seated facing +Z.
  ellipsoid(car, f.black, -0.327, 0.917, 0.596, 0.219, 0.072, 0.118, 16, 8);
  bar(car, f.black, [-0.327, 0.914, 0.56], [-0.327, 0.972, 0.423], 0.037, 9);
  const steering = sub(car, -0.327, 0.984, 0.436);
  steering.rotation.x = -0.398;
  torus(steering, f.black, 0, 0, 0, 0.161, 0.017, 28, 7);
  box(steering, f.black, 0, 0, 0, 0.137, 0.089, 0.056, 0.021, 2);
  for (const side of sides) bar(steering, f.black, [0, 0, 0], [side * 0.155, 0.018, 0], 0.014);
  bar(steering, f.black, [0, 0, 0], [0, -0.157, 0], 0.015);
  bar(car, f.black, [0, 1.426, 0.431], [0, 1.316, 0.475], 0.01);
  box(car, f.black, 0, 1.318, 0.469, 0.222, 0.064, 0.043, 0.017);
}

function finish(ctx, car, f, mats, signs) {
  const { body, trim, amber, tail, glassLamp, beam } = mats;
  // Front opening, chrome horizontal ribs and inset grille mesh.
  box(car, trim, 0, 0.657, 1.674, 0.678, 0.183, 0.043, 0.019, 3);
  box(car, f.seam, 0, 0.657, 1.683, 0.648, 0.151, 0.032, 0.016, 2);
  for (let i = 0; i < 27; i++) box(car, f.iron, (i - 13) * 0.0223, 0.657, 1.7, 0.003, 0.121, 0.005);
  for (let i = 0; i < 4; i++) box(car, trim, 0, 0.609 + i * 0.033, 1.702, 0.63, 0.009, 0.011, 0.0046);
  ellipsoid(car, trim, 0, 0.654, 1.709, 0.051, 0.041, 0.018, 18, 8);
  ellipsoid(car, f.enamel, 0, 0.654, 1.72, 0.039, 0.03, 0.01, 14, 7);
  bar(car, trim, [-0.018, 0.641, 1.73], [0.018, 0.666, 1.73], 0.004);
  for (const d of sides) {
    const bumper = sub(car, 0, 0, 0);
    bumper.rotation.y = d > 0 ? 0 : pi;
    box(bumper, body, 0, 0.364, 1.648, 1.25, 0.236, 0.109, 0.052, 3);
    box(bumper, f.black, 0, 0.229, 1.65, 1.257, 0.076, 0.085, 0.037, 3);
    box(bumper, trim, 0, 0.45, 1.69, 1.171, 0.013, 0.024, 0.006, 2);
    if (d > 0) {
      box(bumper, f.seam, 0, 0.312, 1.697, 0.838, 0.134, 0.027, 0.013, 3);
      for (let i = 0; i < 3; i++) box(bumper, f.iron, 0, 0.274 + i * 0.036, 1.71, 0.812, 0.008, 0.008);
    }
    const tag = sub(bumper, 0, d > 0 ? 0.357 : 0.588, d > 0 ? 1.722 : 1.689);
    box(tag, f.black, 0, 0, -0.008, 0.354, 0.186, 0.025, 0.009);
    signs.panel(tag, 'plate', 0.33, 0.165);
  }
  for (const i of sides) {
    const lamp = sub(car, 0.497 * i, 0.663, 1.647);
    lamp.rotation.y = 0.126 * i;
    cyl(lamp, f.seam, 0, 0, 0, 0.148, 0.029, 40).rotation.x = pi * 0.5;
    torus(lamp, trim, 0, 0, 0.015, 0.136, 0.013, 40, 9);
    torus(lamp, f.black, 0, 0, 0.024, 0.122, 0.005, 40, 6);
    ellipsoid(lamp, glassLamp, 0, 0, 0.019, 0.119, 0.119, 0.045, 32, 14);
    torus(lamp, glassLamp, 0, 0, 0.047, 0.085, 0.009, 38, 7);
    ellipsoid(lamp, beam, 0, 0.006, 0.054, 0.072, 0.062, 0.034, 24, 11);
    for (let k = -4; k <= 4; k++) {
      const x = k * 0.024,
        r = Math.sqrt(0.116 ** 2 - x * x);
      pipe(
        lamp,
        glassLamp,
        [-0.92, -0.42, 0, 0.42, 0.92].map((t) => [
          x,
          r * t,
          0.02 + 0.045 * Math.sqrt(1 - (x * x + r * r * t * t) / 0.119 ** 2),
        ]),
        0.0014,
        7,
        4,
      );
    }
    // A broad low beam with a shallow down-tilt creates a long road highlight.
    const pos = lamp.localToWorld(v(0, 0, 0.12));
    const direction = v(-0.029 * i, -0.11, 1).transformDirection(car.matrixWorld);
    ctx.light(pos, 0xffefd5, 53, 11.8, { type: 'headlight', direction, angle: 0.55, glow: 0.144 });
    const fog = sub(car, 0.514 * i, 0.329, 1.69);
    ellipsoid(fog, f.black, 0, 0, 0, 0.081, 0.063, 0.029, 16, 8);
    ellipsoid(fog, trim, 0, 0, 0.021, 0.06, 0.043, 0.02, 16, 8);
    ellipsoid(fog, amber, 0, 0, 0.032, 0.047, 0.031, 0.013, 16, 8);
    // Rear combination lens with ridges, reverse lamp and lower reflectors.
    const rearLamp = sub(car, i * 0.55, 0.668, -1.65);
    rearLamp.rotation.y = -i * 0.125;
    box(rearLamp, f.black, 0, 0, 0, 0.139, 0.299, 0.067, 0.033, 3);
    box(rearLamp, tail, 0, 0, -0.024, 0.119, 0.269, 0.055, 0.027, 3);
    box(rearLamp, amber, 0, 0.075, -0.04, 0.111, 0.038, 0.033, 0.015, 2);
    box(rearLamp, f.cream, 0, -0.068, -0.04, 0.107, 0.041, 0.035, 0.017, 2);
    for (let k = -6; k <= 6; k++) box(rearLamp, mats.reflector, 0, 0.017 * k, -0.05, 0.107, 0.0018, 0.005);
    box(car, mats.reflector, i * 0.523, 0.321, -1.698, 0.112, 0.032, 0.018, 0.009);
    pipe(
      car,
      f.seam,
      [
        [i * 0.449, 0.477, -1.667],
        [i * 0.486, 0.558, -1.666],
        [i * 0.49, 0.81, -1.661],
        [i * 0.529, 0.881, -1.657],
      ],
      0.0033,
      11,
      5,
    );
  }
  box(car, f.black, 0, 0.763, -1.681, 0.278, 0.047, 0.028, 0.012);
  box(car, trim, 0, 0.774, -1.695, 0.262, 0.034, 0.019, 0.008);
  box(car, f.black, 0, 1.399, -1.479, 0.402, 0.034, 0.024, 0.009);
  box(car, mats.reflector, 0, 1.397, -1.491, 0.387, 0.019, 0.017, 0.008);
  bar(car, f.iron, [0.457, 0.169, -1.224], [0.457, 0.156, -1.657], 0.029, 13);
  bar(car, f.seam, [0.457, 0.156, -1.657], [0.457, 0.156, -1.662], 0.023, 13);
}

// A sparse field of pinhead-sized beads with occasional gravity trails.
// The centre is clearer, like a pane just swept by a wiper.
function beads(ctx) {
  const rand = ctx.rng(8469),
    size = 512;
  const rgba = new Uint8Array(size * size * 4);
  for (let i = 0; i < rgba.length; i += 4) {
    rgba[i] = rgba[i + 1] = 128;
    rgba[i + 2] = rgba[i + 3] = 255;
  }
  for (let k = 0; k < 4850; k++) {
    const u = rand(),
      v = rand();
    if (Math.hypot((u - 0.49) * 0.87, (v - 0.421) * 1.12) < 0.364 && rand() < 0.896) continue;
    const x = u * size,
      y = v * size,
      r = 0.66 + 1.93 * rand() ** 3;
    const streak = rand() < 0.037 ? 6 + rand() * 19 : 0;
    for (let i = Math.floor(x - r); i <= x + r; i++)
      for (let j = Math.floor(y - r); j <= y + r + streak; j++) {
        if (i < 0 || j < 0 || i >= size || j >= size) continue;
        const progress = streak ? Math.max(0, Math.min(1, (j - y) / streak)) : 0;
        const dx = (i - x - 0.7 * progress) / (r * (1 - progress * 0.78));
        const dy = (j - y - streak * progress) / r;
        const rr = dx * dx + dy * dy;
        if (rr > 1) continue;
        const index = (j * size + i) * 4;
        rgba[index] = Math.round(128 + 126 * dx);
        rgba[index + 1] = Math.round(128 + 126 * dy);
        rgba[index + 2] = Math.round(128 + 126 * Math.sqrt(1 - rr));
      }
  }
  const map = new T.DataTexture(rgba, size, size);
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

// A faint band of warm road grit breaks up the lacquer low down, with
// darker spray following the wheel wells. Evaluate in car space so the
// marks stay continuous across the separate doors, bumpers and fenders.
function roadFilm(car, body) {
  car.updateWorldMatrix(true, true);
  const inverse = car.matrixWorld.clone().invert();
  const transform = new T.Matrix4(),
    point = v();
  car.traverse((part) => {
    if (part.material !== body) return;
    transform.multiplyMatrices(inverse, part.matrixWorld);
    const mesh = part.geometry.clone();
    const positions = mesh.attributes.position;
    const rgb = new Float32Array(positions.count * 3);
    for (let i = 0; i < positions.count; i++) {
      const { x, y, z } = point.fromBufferAttribute(positions, i).applyMatrix4(transform);
      const bottom = 1 - T.MathUtils.smoothstep(y, 0.16, 0.567);
      const dist = Math.hypot(Math.abs(z) - 1.18, y - 0.277);
      const spray = Math.exp(-((dist - 0.344) ** 2) * 119);
      const uneven = 0.77 + 0.14 * Math.sin(z * 61 + x * 12) + 0.09 * Math.sin(z * 31 + x * 71 + y * 12);
      const amount = (0.81 * bottom + 0.31 * spray) * uneven;
      rgb.set([1 - 0.34 * amount, 1 - 0.48 * amount, 1 - 0.526 * amount], 3 * i);
    }
    mesh.setAttribute('color', new T.BufferAttribute(rgb, 3));
    part.geometry = mesh;
  });
}

export function makeCar(ctx, f, signs) {
  const car = ctx.group(30, 0.46, 0);
  car.name = 'Kei hatchback';
  car.rotation.y += 0.038;
  const film = beads(ctx);
  const mats = {
    body: new T.MeshPhysicalMaterial({
      color: 0x719e9d,
      roughness: 0.274,
      metalness: 0.338,
      clearcoat: 0.88,
      clearcoatRoughness: 0.103,
      clearcoatNormalMap: film,
      clearcoatNormalScale: new T.Vector2(0.124, 0.124),
      vertexColors: true,
      envMapIntensity: 1.9,
    }),
    trim: material(0xc9c9b9, 0.206, 0.82),
    roof: material(0xe4ddca, 0.191, 0.28, { envMapIntensity: 1.25 }),
    mirror: material(0xb7c7d0, 0.079, 0.88),
    glass: material(0x55696c, 0.055, 0.64, {
      transparent: true,
      opacity: 0.596,
      depthWrite: false,
      // The glass layer is alpha-composited over the cabin. Let a little
      // more of the local sky and pole reflections survive that blend.
      envMapIntensity: 4.45,
      side: T.DoubleSide,
      normalMap: film,
      normalScale: new T.Vector2(0.41, 0.41),
    }),
    tail: material(0x790709, 0.189, 0.19, { emissive: 0xed1e08, emissiveIntensity: 1.13 }),
    reflector: material(0x85120e, 0.197, 0.16, { emissive: 0xb0160c, emissiveIntensity: 0.144 }),
    amber: material(0xb36012, 0.234, 0.21, { emissive: 0xe37814, emissiveIntensity: 0.24 }),
    glassLamp: luminous(0xffe6bd, 2.65),
    beam: luminous(0xfff0cf, 11.4),
  };
  mats.beam.emissiveMap = lightPattern(160, 96, (u, t) => {
    const x = Math.cos(2 * pi * u) * Math.sin(pi * t),
      y = Math.cos(pi * t);
    const prism = 0.89 + 0.11 * Math.cos(32 * x);
    return (0.17 + 0.83 * Math.exp(-3.13 * (x * x + y * y))) * prism;
  });
  mats.tail.emissiveMap = lightPattern(96, 192, (u, t) => {
    const core = Math.exp(-((u - 0.5) ** 2 * 11 + (t - 0.54) ** 2 * 26));
    const ribs = 0.72 + 0.17 * Math.sin(20 * pi * u) + 0.11 * Math.sin(38 * pi * t);
    return (0.112 + core * 0.942) * ribs;
  });
  mats.glassLamp.emissiveMap = lightPattern(256, 128, (u, t) => {
    const x = Math.cos(2 * pi * u) * Math.sin(pi * t),
      y = Math.cos(pi * t);
    const r = Math.hypot(x, y);
    const fresnel = 0.136 + 0.828 * Math.max(0, 1 - r * r);
    const prism = 0.69 + 0.189 * Math.sin(52 * x) + 0.109 * Math.cos(37 * r);
    return fresnel * prism;
  });
  wheels(car, f, mats);
  fenders(car, f, mats);
  canopy(car, f, mats);
  inside(car, f);
  finish(ctx, car, f, mats, signs);
  roadFilm(car, mats.body);
  const materials = [mats.body, mats.roof, mats.trim, mats.mirror, mats.glass];
  ctx.localReflections?.push({ position: car.localToWorld(v(0, 1.77, 0.16)), materials });
}
