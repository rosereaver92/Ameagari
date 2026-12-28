import { bar, box, cyl, ellipsoid, material, pi, pipe, sub, torus } from './utilities-kit.js';

function wheels(bike, f, paint, rear) {
  for (const z of [-0.531, 0.536]) {
    const wheel = sub(bike, 0, 0.329, z);
    torus(wheel, f.rubber, 0, 0, 0, 0.309, 0.02, 48, 8).rotation.y = pi * 0.5;
    torus(wheel, f.iron, 0, 0, 0, 0.293, 0.012, 44, 6).rotation.y = pi * 0.5;
    for (const s of [-1, 1]) {
      torus(wheel, f.steel, 0.01 * s, 0, 0, 0.29, 0.0033, 42, 4).rotation.y = pi * 0.5;
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * 2 * pi + s * 0.051;
        bar(
          wheel,
          f.steel,
          [0.024 * s, 0.018 * Math.cos(a + 0.41), 0.018 * Math.sin(a + 0.41)],
          [0, 0.285 * Math.cos(a), 0.285 * Math.sin(a)],
          0.00118,
          4,
          true,
        );
      }
      bar(wheel, f.steel, [0.044 * s, 0, 0], [0.052 * s, 0, 0], 0.014, 6);
      bar(wheel, f.iron, [0.028 * s, 0.001, 0], [0.028 * s, 0.074, Math.sign(z) * 0.336], 0.0037, 5);
    }
    bar(wheel, f.iron, [-0.043, 0, 0], [0.043, 0, 0], 0.023, 12);
    const arc = z > 0 ? pi * 0.889 : pi * 0.961;
    const start = z > 0 ? -0.44 : -0.087;
    const path = [];
    for (let i = 0; i <= 26; i++) {
      const angle = start + (arc * i) / 26;
      path.push([0, 0.349 * Math.sin(angle), Math.sign(z) * (-0.349 * Math.cos(angle))]);
    }
    const guard = pipe(wheel, paint, path, 0.009, 30, 6);
    guard.scale.x = 3.15;
    for (const s of [-1, 1])
      pipe(
        wheel,
        f.zinc,
        path.map(([, y, d]) => [0.024 * s, y - 0.005, d]),
        0.0028,
        28,
        4,
      );
    if (z < 0) {
      const reflector = sub(wheel, 0, 0.131, -0.33);
      reflector.rotation.x = 0.318;
      box(reflector, f.black, 0, 0, 0, 0.063, 0.071, 0.021, 0.009);
      box(reflector, rear, 0, 0, -0.013, 0.051, 0.056, 0.017, 0.008);
    }
  }
}

function basket(bike, f, wire) {
  const b = sub(bike, 0, 0.79, 0.627);
  const corners = [
    [-1, -1],
    [-1, 1],
    [1, 1],
    [1, -1],
  ];
  function loop(t) {
    const x = 0.151 + 0.042 * t,
      z = 0.112 + 0.034 * t,
      rad = 0.029;
    const path = [];
    for (const [a, d] of corners) {
      const c = [x * a, t * 0.219, z * d];
      const p = [c[0] - rad * a, c[1], c[2]],
        q = [c[0], c[1], c[2] - rad * d];
      if (a * d === 1) path.push(p, q);
      else path.push(q, p);
    }
    const output = [];
    for (let i = 0; i < path.length; i++) {
      const a = path[i],
        c = path[(i + 1) % path.length];
      output.push(a);
      if (i % 2 !== 0) output.push([(a[0] + c[0]) / 2, a[1], (a[2] + c[2]) / 2]);
    }
    pipe(b, wire, output, t === 1 ? 0.005 : 0.0024, 37, 5, true);
  }
  for (const t of [0, 0.16, 0.34, 0.54, 0.73, 0.92, 1]) loop(t);
  for (const s of [-1, 1]) {
    for (let j = -6; j <= 6; j++) {
      const p = j / 6;
      bar(b, wire, [p * 0.134, 0, s * 0.112], [p * 0.174, 0.219, s * 0.146], 0.0017, 4, true);
    }
    for (let j = -5; j <= 5; j++) {
      const p = j / 5;
      bar(b, wire, [0.151 * s, 0, p * 0.095], [0.193 * s, 0.219, p * 0.128], 0.0017, 4, true);
    }
    bar(b, f.iron, [0.056 * s, -0.012, -0.122], [0.056 * s, -0.012, 0.076], 0.006);
    bar(b, f.iron, [0.056 * s, -0.012, 0.075], [0.052 * s, -0.461, -0.091], 0.006);
    bar(b, f.iron, [0.056 * s, 0.146, -0.134], [0.023 * s, 0.135, -0.238], 0.005);
  }
  box(b, wire, 0, 0.004, 0, 0.282, 0.008, 0.214, 0.004);
  box(b, f.zinc, 0, 0.141, 0.135, 0.108, 0.032, 0.008, 0.004).rotation.x = 0.159;
}

function handlebars(bike, f, grip) {
  pipe(
    bike,
    f.steel,
    [
      [0, 0.889, 0.378],
      [0, 1.036, 0.348],
      [0, 1.081, 0.392],
      [0, 1.082, 0.418],
    ],
    0.013,
    11,
    7,
  );
  for (const s of [-1, 1]) {
    pipe(
      bike,
      f.steel,
      [
        [0, 1.082, 0.418],
        [0.104 * s, 1.082, 0.417],
        [0.198 * s, 1.142, 0.374],
        [0.238 * s, 1.14, 0.287],
        [0.259 * s, 1.129, 0.204],
      ],
      0.011,
      12,
      7,
    );
    bar(bike, grip, [s * 0.231, 1.143, 0.316], [s * 0.263, 1.127, 0.201], 0.018, 10);
    bar(bike, f.iron, [s * 0.232, 1.14, 0.321], [s * 0.227, 1.146, 0.338], 0.016, 8);
    pipe(
      bike,
      f.chrome,
      [
        [s * 0.226, 1.14, 0.34],
        [s * 0.247, 1.11, 0.354],
        [s * 0.291, 1.069, 0.252],
      ],
      0.006,
      9,
      5,
    );
    pipe(
      bike,
      f.black,
      [
        [s * 0.226, 1.139, 0.341],
        [s * 0.135, 1.087, 0.479],
        [s * 0.047, 0.987, 0.47],
        [s * 0.053, 0.691, 0.405],
        [s * 0.037, 0.633, 0.504],
      ],
      0.0033,
      15,
      4,
    );
  }
  cyl(bike, f.iron, -0.193, 1.154, 0.375, 0.024, 0.021, 12);
  ellipsoid(bike, f.chrome, -0.193, 1.169, 0.375, 0.027, 0.014, 0.027);
  cyl(bike, f.iron, 0, 1.085, 0.414, 0.02, 0.031, 10);
}

function frame(bike, f, paint, grip, kind) {
  pipe(
    bike,
    paint,
    [
      [0, 0.818, 0.391],
      [0, 0.694, 0.331],
      [0, 0.46, 0.115],
      [0, 0.377, 0.021],
      [0, 0.311, -0.095],
    ],
    0.027,
    17,
    8,
  );
  pipe(
    bike,
    paint,
    [
      [0, 0.871, 0.373],
      [0, 0.673, 0.245],
      [0, 0.506, 0.052],
      [0, 0.447, -0.123],
    ],
    0.016,
    13,
    7,
  );
  bar(bike, paint, [0, 0.314, -0.092], [0, 0.696, -0.206], 0.022, 9);
  bar(bike, f.steel, [0, 0.668, -0.199], [0, 0.883, -0.257], 0.015, 9);
  bar(bike, paint, [0, 0.923, 0.376], [0, 0.743, 0.416], 0.027, 10);
  for (const [y, z] of [
    [0.913, 0.379],
    [0.75, 0.414],
  ])
    cyl(bike, f.zinc, 0, y, z, 0.029, 0.015, 8);
  cyl(bike, f.black, 0, 0.696, -0.206, 0.026, 0.021, 9);
  for (const s of [-1, 1]) {
    const rear = [0.045 * s, 0.329, -0.531];
    pipe(bike, paint, [[s * 0.011, 0.692, -0.198], [s * 0.046, 0.603, -0.294], rear], 0.01, 8, 6);
    bar(bike, paint, [s * 0.036, 0.313, -0.092], rear, 0.011);
    pipe(
      bike,
      paint,
      [
        [s * 0.008, 0.731, 0.427],
        [s * 0.044, 0.647, 0.447],
        [s * 0.045, 0.443, 0.493],
        [s * 0.045, 0.329, 0.536],
      ],
      0.0125,
      10,
      7,
    );
    // Alloy rack, lightly sprung seat and the rear chain stays.
    if (kind !== 1) {
      bar(bike, f.iron, rear, [s * 0.064, 0.734, -0.673], 0.007);
      bar(bike, f.iron, rear, [s * 0.064, 0.734, -0.472], 0.006);
      bar(bike, f.iron, [s * 0.064, 0.734, -0.754], [s * 0.064, 0.734, -0.345], 0.007);
      bar(bike, f.iron, [s * 0.064, 0.734, -0.345], [s * 0.018, 0.68, -0.213], 0.006);
    }
    bar(bike, f.steel, [s * 0.04, 0.833, -0.247], [s * 0.064, 0.857, -0.315], 0.007);
    for (let i = 0; i < 4; i++)
      torus(bike, f.iron, 0.053 * s, 0.839 + i * 0.009, -0.303, 0.016, 0.0024, 9, 4).rotation.x = pi * 0.5;
  }
  if (kind !== 1) {
    for (let k = 0; k < 6; k++)
      bar(bike, f.iron, [-0.067, 0.734, -0.752 + k * 0.078], [0.067, 0.734, -0.752 + k * 0.078], 0.0056, 5);
    for (let k = 0; k < 2; k++)
      pipe(
        bike,
        f.black,
        [
          [-0.063, 0.665, -0.521 + k * 0.089],
          [-0.068, 0.749, -0.552 + k * 0.096],
          [0, 0.752, -0.554 + k * 0.09],
          [0.068, 0.749, -0.533 + k * 0.074],
          [0.062, 0.653, -0.497 + k * 0.065],
        ],
        0.0039,
        12,
        5,
      );
  }
  ellipsoid(bike, grip, 0, 0.891, -0.273, 0.102, 0.039, 0.123, 18, 8);
  ellipsoid(bike, grip, 0, 0.894, -0.177, 0.059, 0.03, 0.098, 15, 7);
  torus(bike, f.iron, 0, 0.894, -0.27, 0.087, 0.003, 18, 4).rotation.x = pi * 0.5;
  // Pedals, semicircular chaincase and stand.
  const crank = sub(bike, 0, 0.314, -0.092);
  bar(crank, f.iron, [-0.081, 0, 0], [0.081, 0, 0], 0.027, 10);
  bar(crank, paint, [0.041, 0, 0], [0.078, 0, 0], 0.107, 25);
  bar(crank, f.zinc, [0.078, 0, 0], [0.079, 0, 0], 0.085, 20);
  box(crank, paint, 0.051, 0.038, -0.207, 0.032, 0.098, 0.419, 0.015);
  bar(crank, f.black, [0.049, -0.085, 0], [0.049, -0.025, -0.439], 0.006, 6);
  for (const s of [-1, 1]) {
    bar(crank, f.steel, [s * 0.082, 0, 0], [s * 0.082, -0.117 * s, 0.089 * s], 0.011, 7);
    box(crank, f.black, s * 0.127, -0.117 * s, 0.089 * s, 0.093, 0.017, 0.063, 0.007);
    box(crank, f.orange, s * 0.127, -0.117 * s, 0.089 * s + 0.032, 0.068, 0.011, 0.004);
  }
  const foot = (0.0085 - bike.position.y + 0.184 * Math.sin(bike.rotation.z)) / Math.cos(bike.rotation.z);
  bar(bike, f.iron, [-0.048, 0.305, -0.445], [-0.184, foot, -0.563], 0.007);
  box(bike, f.black, -0.184, foot, -0.563, 0.035, 0.017, 0.043, 0.005).rotation.z = -bike.rotation.z;
  const head = sub(bike, -0.063, 0.589, 0.592);
  ellipsoid(head, f.black, 0, 0, 0, 0.041, 0.039, 0.066);
  ellipsoid(head, f.cream, 0, 0.001, 0.044, 0.036, 0.035, 0.023);
  bar(bike, f.iron, [-0.048, 0.563, 0.46], [-0.065, 0.589, 0.58], 0.012);
}

export function parkBicycles(ctx, f) {
  const setups = [
    [2, -1, 0x354347, 0x703f28, 1],
    [4, 1, 0x8c4239, 0x291e1a, -1],
    [6, -1, 0xa7a78c, 0x452a22, -1],
  ];
  const rear = material(0x9a1714, 0.31, 0.16);
  const wire = material(0x343737, 0.52, 0.47);
  for (const [kind, [index, side, color, gripColor, dir]] of setups.entries()) {
    const plot = ctx.plots.find((p) => p.side === side && p.index === index);
    if (!plot) continue;
    const offset = -Math.sign(plot.gate || 1) * 1.75;
    const s = plot.s + offset,
      lateral = side * (plot.wall - 0.478);
    const bike = ctx.group(s, lateral, 0.0001);
    bike.name = `Parked bicycle ${kind}`;
    bike.rotation.order = 'YXZ';
    bike.rotation.y += (dir === 1 ? 0 : pi) + (0.021 + 0.013 * kind) * dir * side;
    bike.rotation.z = -side * dir * 0.042;
    const paint = material(color, 0.37, 0.45),
      grip = material(gripColor, 0.69, 0.08);
    wheels(bike, f, paint, rear);
    frame(bike, f, paint, grip, kind);
    handlebars(bike, f, grip);
    if (kind !== 1) basket(bike, f, wire);
  }
}
