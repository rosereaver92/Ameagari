import * as T from 'three';
import { houseFrame } from './layout.js';
import {
  attach,
  bar,
  box,
  cyl,
  ellipsoid,
  fittings,
  lathe,
  material,
  patch,
  pi,
  pipe,
  sub,
  torus,
  v,
  wire,
} from './utilities-kit.js';
import { makeSigns } from './utilities-signs.js';
import { makeCar } from './utilities-car.js';
import { parkBicycles } from './utilities-bike.js';
import { batchUtilities } from './utilities-batch.js';

function lamp(ctx, parent, side, f, variant) {
  // Glazed lamp on a curved steel swan-neck. The underside is a separate
  // emissive surface, not a luminous shade seen from every angle.
  const height = 4.26 + variant * 0.14;
  const arm = sub(parent, 0, height, 0);
  arm.rotation.y = side > 0 ? pi : 0;
  const reach = 1.04 + variant * 0.075;
  box(arm, f.enamel, 0.159, 0.079, 0, 0.066, 0.52, 0.105, 0.012);
  for (const y of [-0.088, 0.25]) {
    cyl(arm, f.zinc, 0, y, 0, 0.156, 0.036, 16, 0.156, true);
    bar(arm, f.steel, [0.19, y, 0], [0.204, y, 0], 0.021, 6);
  }
  pipe(
    arm,
    f.enamel,
    [
      [0.17, 0.218, 0],
      [0.31, 0.27, 0],
      [0.55, 0.425, 0],
      [reach - 0.165, 0.449, 0],
      [reach - 0.03, 0.391, 0],
      [reach, 0.247, 0],
    ],
    0.035,
    19,
    8,
  );
  pipe(
    arm,
    f.iron,
    [
      [0.17, -0.07, 0],
      [0.3, -0.015, 0],
      [0.535, 0.219, 0],
      [0.73, 0.426, 0],
    ],
    0.018,
    12,
    7,
  );
  pipe(
    arm,
    f.wire,
    [
      [0.16, 0.116, 0.048],
      [0.27, 0.063, 0.045],
      [0.497, 0.293, 0.039],
      [0.749, 0.394, 0.021],
      [reach, 0.29, 0],
    ],
    0.009,
    14,
    5,
  );
  const canopy = sub(arm, reach, 0, 0);
  cyl(canopy, f.iron, 0, 0.258, 0, 0.058, 0.097, 14, 0.048);
  lathe(
    canopy,
    f.enamel,
    0,
    0,
    0,
    [
      [0.045, 0.26],
      [0.082, 0.238],
      [0.092, 0.212],
      [0.093, 0.165],
      [0.188, 0.093],
      [0.233, 0.074],
      [0.25, 0.057],
      [0.249, 0.042],
    ].reverse(),
    28,
  );
  lathe(
    canopy,
    f.lampLip,
    0,
    0,
    0,
    [
      [0.024, 0.12],
      [0.11, 0.12],
      [0.228, 0.054],
      [0.249, 0.043],
    ],
    28,
  );
  torus(canopy, f.bronze, 0, 0.047, 0, 0.248, 0.01, 30).rotation.x = pi * 0.5;
  lathe(
    canopy,
    f.lampGlass,
    0,
    0,
    0,
    [
      [0.001, -0.15],
      [0.056, -0.144],
      [0.112, -0.115],
      [0.147, -0.053],
      [0.153, 0.016],
      [0.149, 0.048],
      [0.121, 0.071],
      [0.001, 0.071],
    ],
    28,
  );
  ellipsoid(canopy, f.lamp, 0, -0.091, 0, 0.12, 0.064, 0.12, 18, 8);
  for (let i = 0; i < 5; i++) {
    const a = (2 * pi * i) / 5;
    const rib = sub(canopy);
    rib.rotation.y = a;
    pipe(
      rib,
      f.bronze,
      [
        [0.16, 0.057, 0],
        [0.155, -0.054, 0],
        [0.109, -0.13, 0],
        [0.045, -0.158, 0],
        [0, -0.16, 0],
      ],
      0.0033,
      9,
      4,
    );
  }
  cyl(canopy, f.bronze, 0, -0.16, 0, 0.023, 0.013, 10);
  const world = canopy.localToWorld(v(0, -0.204, 0));
  ctx.light(world, 0xffac5b, 64, 7.8, { type: 'street', direction: v(0, -1, 0), angle: 1.55, glow: 0.205 });
}

function addMirror(ctx, parent, side, f, signs) {
  const mount = sub(parent, 0, 2.77, 0);
  const offset = -side * 0.395;
  for (const y of [-0.09, 0.075]) {
    cyl(mount, f.iron, 0, y, 0, 0.157, 0.045, 20, 0.157, true);
    bar(mount, f.zinc, [-side * 0.08, y, 0], [offset, y, 0.014], 0.032, 8);
    box(mount, f.orange, offset, y, 0.06, 0.076, 0.055, 0.107, 0.008);
  }
  const mirror = sub(mount, offset, 0, 0.13);
  mirror.rotation.order = 'YXZ';
  mirror.rotation.y = -side * 0.545;
  mirror.rotation.x = 0.175;
  const safetyMirror = material(0xc4ced3, 0.038, 0.93, { envMapIntensity: 1.76 });
  const R = 0.65,
    half = 0.308;
  const z = (r) => Math.sqrt(R * R - r * r) - Math.sqrt(R * R - half * half);
  const glass = patch(mirror, safetyMirror, 48, 9, (a, b) => {
    const r = half * (1 - 0.9999 * b);
    return [r * Math.cos(a * 2 * pi), r * Math.sin(a * 2 * pi), z(r)];
  });
  glass.userData.batched = true;
  const position = mirror.localToWorld(v(0, 0, 0.22));
  ctx.localReflections?.push({ position, materials: [safetyMirror] });
  torus(mirror, f.orange, 0, 0, 0, half + 0.01, 0.018, 49, 7);
  torus(mirror, f.black, 0, 0, -0.002, half - 0.003, 0.005, 48, 5);
  cyl(mirror, f.orange, 0, 0, -0.046, half + 0.011, 0.09, 48, 0.227).rotation.x = -pi * 0.5;
  // Rolled upper lip that shields the mirror from sunlight.
  const visor = patch(mirror, f.orange, 32, 1, (u, t) => {
    const angle = (0.12 + 0.76 * u) * pi;
    return [0.324 * Math.cos(angle), 0.324 * Math.sin(angle), -0.034 + t * (0.049 + 0.103 * Math.sin(pi * u))];
  });
  const rim = visor.geometry.clone();
  const idx = rim.index.array;
  for (let k = 0; k < idx.length; k += 3) {
    const temp = idx[k];
    idx[k] = idx[k + 1];
    idx[k + 1] = temp;
  }
  rim.computeVertexNormals();
  attach(mirror, rim, f.rust);
  const plate = sub(mount, -side * 0.22, -0.665, 0.122);
  plate.rotation.y = -side * 0.35;
  signs.panel(plate, 'mirror', 0.154, 0.487);
  for (const y of [-0.154, 0.154]) {
    bar(mount, f.zinc, [0, -0.665 + y, 0], [-side * 0.22, -0.665 + y, 0.114], 0.014);
    cyl(mount, f.iron, 0, -0.665 + y, 0, 0.159, 0.025, 20, 0.159, true);
  }
}

function addRoadSign(g, side, f, signs, entry) {
  const bracket = sub(g, 0, 2.89, 0);
  const offset = -side * 0.443;
  for (const y of [-0.063, 0.078]) {
    cyl(bracket, f.iron, 0, y, 0, 0.16, 0.031, 20, 0.16, true);
    bar(bracket, f.zinc, [0, y, 0], [offset, y, 0.03], 0.019);
  }
  const plate = sub(bracket, offset, 0, 0.059);
  plate.rotation.y = entry ? pi + side * 0.22 : -side * 0.26;
  if (entry) {
    cyl(plate, f.cream, 0, 0, 0, 0.253, 0.023, 40).rotation.x = pi / 2;
    const red = material(0xc32928, 0.44, 0.03);
    cyl(plate, red, 0, 0, 0.012, 0.236, 0.004, 40).rotation.x = pi / 2;
    box(plate, f.cream, 0, 0, 0.015, 0.384, 0.08, 0.003);
    box(plate, f.zinc, 0, -0.226, -0.025, 0.035, 0.444, 0.022);
    signs.panel(sub(plate, 0, -0.386, 0), 'bike', 0.413, 0.145);
  } else {
    signs.panel(plate, 'zone', 0.36, 0.391);
  }
}

function addHydrantSign(parent, side, f, signs) {
  const mount = sub(parent, 0, 3.795, 0);
  const x = -side * 0.914;
  cyl(mount, f.iron, 0, 0, 0, 0.151, 0.069, 18, 0.151, true);
  bar(mount, f.rust, [0, 0, 0], [x - 0.125 * side, 0, 0], 0.022, 9);
  bar(mount, f.iron, [0, -0.262, 0], [x * 0.45, 0, 0], 0.012, 7);
  for (const z of [-1, 1]) {
    bar(mount, f.iron, [x + 0.07 * z, 0, 0], [x + 0.07 * z, -0.127, 0], 0.01);
  }
  const plate = sub(mount, x, -0.345, 0);
  plate.rotation.y = -side * 0.134;
  cyl(plate, f.iron, 0, 0, 0, 0.242, 0.018, 42).rotation.x = 0.5 * pi;
  signs.round(plate, 'hydrant', 0.239);
  signs.round(sub(plate), 'hydrant', 0.239).rotation.y = pi;
}

function insulator(parent, x, y, z, f, small) {
  const scale = small ? 0.62 : 1;
  const stem = sub(parent, x, y, z);
  stem.scale.setScalar(scale);
  cyl(stem, f.zinc, 0, 0.052, 0, 0.026, 0.13, 7);
  lathe(
    stem,
    f.porcelain,
    0,
    0,
    0,
    [
      [0.023, 0.053],
      [0.072, 0.048],
      [0.069, 0.074],
      [0.043, 0.096],
      [0.066, 0.099],
      [0.063, 0.118],
      [0.042, 0.144],
      [0.061, 0.144],
      [0.057, 0.162],
      [0.045, 0.177],
      [0.032, 0.18],
      [0.033, 0.206],
      [0.019, 0.211],
    ],
    9,
  );
  cyl(stem, f.iron, 0, 0.217, 0, 0.021, 0.027, 6);
  return v(x, y + 0.22 * scale, z);
}

function transformer(parent, side, f, high, highFeeds, index) {
  const unit = sub(parent, -0.083 * side, high - 1.6, 0);
  unit.rotation.y = side > 0 ? pi : 0;
  for (const h of [-0.29, 0.257]) {
    cyl(parent, f.iron, 0, unit.position.y + h, 0, 0.128, 0.043, 15, 0.128, true);
    box(unit, f.zinc, 0.263, h, 0, 0.583, 0.06, 0.087);
  }
  for (const edge of [-1, 1]) {
    bar(unit, f.zinc, [0.08, -0.41, 0], [0.34, -0.277, 0.2 * edge], 0.024);
    box(unit, f.zinc, 0.353, -0.304, 0.19 * edge, 0.411, 0.04, 0.05);
  }
  const shade = index % 2 ? f.zinc : f.oxide;
  cyl(unit, shade, 0.381, 0.03, 0, 0.233, 0.609, 19);
  for (const y of [-0.284, -0.212, 0.302, 0.35]) {
    cyl(unit, f.iron, 0.381, y, 0, 0.247, 0.025, 19);
  }
  for (let k = 0; k < 11; k++) {
    const a = (k / 10 - 0.5) * pi * 1.35;
    box(unit, shade, 0.381 + 0.245 * Math.cos(a), 0.018, 0.245 * Math.sin(a), 0.062, 0.39, 0.015).rotation.y =
      -a;
  }
  cyl(unit, f.zinc, 0.381, 0.367, 0, 0.259, 0.023, 19, 0.198);
  for (const i of [-1, 1]) {
    insulator(unit, 0.38, 0.378, i * 0.109, f, true);
    const anchor = highFeeds[i < 0 ? 0 : 1].clone().sub(unit.position);
    anchor.applyAxisAngle(v(0, 1, 0), -unit.rotation.y);
    pipe(
      unit,
      f.wire,
      [
        [0.38, 0.516, i * 0.109],
        [0.39, 0.639, i * 0.22],
        [0.247, 0.81, i * 0.255],
        [0.238, 1.323, i * 0.23],
        anchor,
      ],
      0.014,
      15,
      5,
    );
    pipe(
      unit,
      f.wire,
      [
        [0.24, 0.381, i * 0.11],
        [0.042, 0.346, i * 0.278],
        [0.12, -0.565, i * 0.307],
        [0.156, -0.748, i * 0.17],
        [0, -0.748, 0],
      ],
      0.016,
      16,
      5,
    );
    box(unit, f.black, 0.377, 0.087, i * 0.244, 0.121, 0.071, 0.015);
  }
}

function addPole(ctx, p, index, f, signs, concrete) {
  const { s, side } = p,
    rand = ctx.rng(1241 + 159 * index);
  // The straight property frontages cut inside the lane on these bends.
  // Set the three bases into the covered shoulder, clear of the wall and
  // its projecting cap. The light, wires and fittings follow the same root.
  const offset = s === -17 ? 2.105 : s === -10 ? 2.058 : s === 47.5 ? 2.034 : 2.22;
  const g = ctx.group(s, side * offset, 0);
  g.name = `Utility pole ${index}`;
  const high = (side === 1 ? 9.5 : 10.49) + rand() * 0.45;
  const height = high + 0.71;
  const shaft = new T.CylinderGeometry(0.098, 0.166, height + 0.046, 18, 20);
  const { uv, position } = shaft.attributes;
  const colors = [];
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) + 0.33 * index, uv.getY(i) * height * 1.02 + 0.147 * index);
    // Rust and runoff trace the lower edges of the steel straps. Keep
    // vertical stains coherent around the cylinder's rear UV seam.
    const theta = Math.atan2(position.getX(i), position.getZ(i));
    const y = position.getY(i) + (height - 0.046) * 0.5;
    const base = 1 - T.MathUtils.smoothstep(y, 0.07, 1.28);
    const streak = Math.max(0, Math.sin(7 * theta + index * 0.93 + 0.087 * y)) ** 4;
    let rust = 0;
    for (const a of [3.69, 5.91, 7.23, high]) {
      if (y < a) rust += Math.exp(-1.35 * (a - y)) * (0.21 + 0.79 * streak);
    }
    const shade = 1 - 0.093 * streak - 0.25 * base - 0.065 * rust;
    colors.push(shade * (1 - 0.09 * base), shade * (1 - 0.167 * rust), shade * (1 - 0.24 * rust - 0.13 * base));
  }
  shaft.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  attach(g, shaft, concrete, 0, (height - 0.046) * 0.5);
  if (offset < 2.16) cyl(g, f.oxide, 0, 0.012, 0, 0.198, 0.044, 24, 0.194);
  cyl(g, f.oxide, 0, 0.07, 0, 0.19, 0.156, 20, 0.181);
  cyl(g, f.iron, 0, height - 0.014, 0, 0.103, 0.051, 12);
  const ri = (h) => 0.166 - (0.068 * h) / height;
  const az = -side * (pi / 2 - 0.23);
  if (index % 3 !== 1) {
    signs.onPole(g, az, 'sleeve', 2 * pi * 0.17, 1.18, 0.754, 0.17);
    for (const y of [0.186, 1.322]) cyl(g, f.iron, 0, y, 0, 0.173, 0.027, 24, 0.173, true);
  } else {
    for (let i = 0; i < 2; i++)
      cyl(g, i === 0 ? f.iron : f.zinc, 0, 0.37 + 0.27 * i, 0, 0.17, 0.039, 18, 0.17, true);
  }
  if (index % 5 === 4 || index === 1) {
    signs.onPole(g, az + 0.39 * side, 'clinic', 0.274, 1.331, 2.071, 0.165);
  } else if (index % 4 === 2 || index === 7) {
    signs.onPole(g, az + 0.18 * side, 'safety', 0.253, 1.058, 1.957, 0.164);
  } else if (index !== 3) {
    signs.onPole(g, az, 'address', 0.174, 0.522, 1.684, 0.165);
  }
  signs.onPole(g, az, index === 3 ? 'tag' : `tag${index % 12}`, 0.158, 0.106, 3.012, 0.154);
  signs.onPole(g, az, 'phone', 0.135, 0.098, 2.854, 0.155);
  const back = az + pi * 0.72;
  const conduit = sub(g);
  conduit.rotation.y = back;
  pipe(
    conduit,
    f.iron,
    [
      [0, 0.03, 0.184],
      [0, 2.7, 0.169],
      [0, 5.24, 0.147],
      [0.133, 5.83, 0.24],
    ],
    0.017,
    12,
    7,
  );
  for (let y = 0.557; y < 5.3; y += 1.24) {
    box(conduit, f.zinc, 0, y, ri(y) + 0.026, 0.061, 0.024, 0.021);
  }
  // Alternate climbing studs and end caps, clipped to the taper.
  for (let y = 2.7, i = 0; y < height - 0.56; y += 0.463, i++) {
    const dir = (i % 2 === 0 ? 1 : -1) * side;
    bar(g, f.iron, [0, y, ri(y) * dir * 0.83], [0, y, (ri(y) + 0.144) * dir], 0.012, 6);
    bar(g, f.zinc, [0, y, (ri(y) + 0.138) * dir], [0, y, (ri(y) + 0.148) * dir], 0.021, 7);
  }
  for (const h of [3.41, 3.69, 5.91, 6.51, 7.23, high - 0.48, high]) {
    cyl(g, f.iron, 0, h, 0, ri(h) + 0.008, 0.033, 13, ri(h) + 0.008, true);
  }
  if (p.lamp) lamp(ctx, g, side, f, index % 3);
  if (index === 3) addMirror(ctx, g, side, f, signs);
  if (index === 4) addHydrantSign(g, side, f, signs);
  if (index === 8) addRoadSign(g, side, f, signs, true);
  if (index === 5) addRoadSign(g, side, f, signs, false);
  // Upper primary, compact lower secondary and telecom brackets.
  const reach = side < 0 ? 1.855 : 1.528;
  const off = -side * 0.349;
  const hiZ = 0.142;
  box(g, f.zinc, off, high, hiZ, reach, 0.087, 0.078);
  box(g, f.iron, off, high + 0.041, hiZ, reach + 0.026, 0.019, 0.106);
  const feeds = [];
  for (const direction of [-1, 1]) {
    const x = off + direction * reach * 0.442;
    bar(g, f.iron, [0, high - 0.572, 0.099], [x, high - 0.027, hiZ], 0.028, 6);
    feeds.push(insulator(g, x, high + 0.05, hiZ, f, false));
  }
  feeds.push(insulator(g, off, high + 0.05, hiZ, f, false));
  const low = 7.21 + rand() * 0.19;
  box(g, f.iron, -0.212 * side, low, 0, 0.795, 0.057, 0.058);
  bar(g, f.zinc, [0, low - 0.39, 0], [-0.422 * side, low, 0], 0.017, 6);
  const lower = [
    insulator(g, -0.56 * side, low + 0.02, 0, f, true),
    insulator(g, -0.257 * side, low + 0.02, 0, f, true),
  ];
  const telecom = 6.14 + rand() * 0.19;
  box(g, f.iron, -0.163 * side, telecom, 0.094, 0.653, 0.062, 0.054);
  const cable = [
    v(-0.428 * side, telecom + 0.038, 0.094),
    v(-0.26 * side, telecom, 0.094),
    v(0.104 * side, telecom + 0.21, 0.051),
  ];
  for (let k = 0; k < cable.length; k++) {
    const a = cable[k];
    box(g, f.black, a.x, a.y, a.z, 0.059, 0.074, 0.145);
    if (k === 2) box(g, f.iron, a.x, a.y - 0.108, a.z, 0.051, 0.194, 0.037);
  }
  if ([2, 4, 7, 9, 10].includes(index)) transformer(g, side, f, high, feeds, index);
  // Slack coils and waterproof joint housings.
  if (index % 3 !== 0) {
    const r = rand() * 0.067 + 0.17;
    for (let k = 0; k < 2; k++) {
      torus(
        g,
        f.wire,
        -side * (0.291 + 0.022 * k),
        telecom - 0.187,
        0.25,
        r + k * 0.012,
        0.013,
        20,
        5,
      ).rotation.y = pi * 0.5;
    }
    pipe(
      g,
      f.wire,
      [
        cable[1],
        [-side * 0.247, telecom - 0.305, 0.409],
        [-side * 0.341, telecom - 0.404, 0.687],
        [-side * 0.427, telecom + 0.015, 0.849],
      ],
      0.014,
      15,
      5,
    );
    bar(g, f.black, [-0.428 * side, telecom + 0.014, 0.699], [-0.428 * side, telecom + 0.019, 1.101], 0.057, 9);
    for (const z of [0.744, 1.065]) {
      bar(
        g,
        f.zinc,
        [-0.428 * side, telecom + 0.014, z],
        [-0.428 * side, telecom + 0.014, z + 0.011],
        0.062,
        8,
      );
    }
    // A small corrosion-stained distribution box on the back of the pole.
    box(g, f.oxide, 0.156 * side, 5.817, 0, 0.114, 0.341, 0.21, 0.012);
    box(g, f.iron, 0.17 * side, 5.977, 0, 0.131, 0.028, 0.235);
    pipe(
      g,
      f.wire,
      [[0.169 * side, 5.652, 0], [0.169 * side, 5.552, 0.146], [0.172 * side, 5.692, 0.207], cable[2]],
      0.012,
      9,
      5,
    );
  }
  const world = (point) => g.localToWorld(point.clone());
  return {
    ...p,
    feeds: feeds.map(world),
    lower: lower.map(world),
    cable: cable.map(world),
    ground: world(v(0, height + 0.012, 0)),
  };
}

function overhead(ctx, poles, f) {
  const net = sub(ctx.scene);
  net.name = 'Catenaries and service drops';
  const rand = ctx.rng(6055);
  for (const side of [-1, 1]) {
    // Every visible conductor lands on a physical support. The two
    // corner poles also carry the transverse bundles at the far turns.
    const chain = poles.filter((p) => p.side === side).sort((a, b) => a.s - b.s);
    for (let i = 1; i < chain.length; i++) {
      const a = chain[i - 1],
        b = chain[i];
      const sag = 0.23 + 0.17 * rand(),
        swing = 0.078 * (rand() - 0.5);
      for (let j = 0; j < 3; j++) wire(net, f.wire, a.feeds[j], b.feeds[j], 0.0125, sag + j * 0.046, swing);
      if (side < 0) wire(net, f.wire, a.ground, b.ground, 0.009, sag * 0.74, swing);
      for (let j = 0; j < 2; j++)
        wire(net, f.wire, a.lower[j], b.lower[j], 0.011, 0.364 + j * 0.071 + rand() * 0.07, swing);
      const heavy = wire(net, f.wire, a.cable[0], b.cable[0], 0.024, 0.515 + sag * 0.16, swing);
      const hanger = wire(net, f.wire, a.cable[0], b.cable[0], 0.009, 0.35 + sag * 0.16, swing);
      wire(net, f.wire, a.cable[1], b.cable[1], 0.015, 0.335 + rand() * 0.21, swing);
      wire(net, f.wire, a.cable[2], b.cable[2], 0.013, 0.395 + rand() * 0.17, swing);
      if (a.cable[0].distanceTo(b.cable[0]) > 4) {
        const ties = Math.ceil(a.cable[0].distanceTo(b.cable[0]) / 0.84);
        for (let k = 1; k < ties; k++) bar(net, f.wire, heavy(k / ties), hanger(k / ties), 0.0075, 4, true);
      }
    }
  }
  for (const [first, last] of [
    [1, 2],
    [3, 4],
    [6, 7],
    [9, 10],
    [10, 11],
    [0, 12],
    [11, 13],
  ]) {
    const a = poles[first],
      b = poles[last];
    if (!a || !b) continue;
    wire(net, f.wire, a.lower[0], b.lower[0], 0.0145, 0.385, 0.017);
    wire(net, f.wire, a.lower[1], b.lower[1], 0.011, 0.462, -0.024);
    wire(net, f.wire, a.cable[0], b.cable[0], 0.013, 0.405 + rand() * 0.18, -0.045);
  }
  for (const plot of ctx.plots) {
    const { side, front } = plot;
    const { serviceX, origin, angle } = houseFrame(ctx, plot);
    // The corresponding bracket is built into the facade, not placed at a
    // guessed world-space wall position. Use the same roof clearance fit.
    const inlet = v(side * (front - 0.11), 4.65, side * serviceX)
      .applyAxisAngle(v(0, 1, 0), angle)
      .add(origin);
    const pickOther = (plot.index + (side > 0 ? 1 : 0)) % 3 === 0;
    const source = poles
      .filter((p) => p.side === (pickOther ? -side : side))
      .sort((a, b) => Math.abs(a.s + inlet.z) - Math.abs(b.s + inlet.z))[0];
    const distant = inlet.distanceTo(source.lower[1]);
    const sag = Math.min(0.65, 0.098 + distant * 0.043);
    wire(net, f.wire, source.lower[1], inlet, 0.0115, sag, 0.04);
    if (plot.index % 3 !== 0) {
      const end = inlet.clone().add(v(0, -0.083, 0.012));
      wire(net, f.wire, source.cable[1], end, 0.009, sag * 0.916, -0.05);
      const loop = (x, y, z) => inlet.clone().add(v(-side * x, y, z));
      pipe(
        net,
        f.wire,
        [
          inlet,
          loop(0.078, -0.01, 0.003),
          loop(0.145, -0.057, 0.017),
          loop(0.125, -0.141, 0.03),
          loop(0.059, -0.151, 0.029),
          end,
        ],
        0.01,
        13,
        5,
      );
    }
  }
}

export function buildUtilities(ctx) {
  const start = ctx.scene.children.length;
  const f = fittings(ctx),
    signs = makeSigns(ctx, f);
  const concrete = material(0xc7c8bd, 0.82, 0.018, {
    map: ctx.tex('concrete'),
    normalMap: ctx.normal('concrete'),
    normalScale: new T.Vector2(0.59, 0.59),
    vertexColors: true,
  });
  const poles = ctx.poles.map((p, i) => addPole(ctx, p, i, f, signs, concrete));
  overhead(ctx, poles, f);
  makeCar(ctx, f, signs);
  parkBicycles(ctx, f);
  batchUtilities(ctx, start);
}
