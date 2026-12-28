import { tileUV, tint } from './houses-mesh.js';

const black = 0x323638;
const pvc = 0xb6afa1;
const clamps = 0x666465;

export function wallCondenser(p) {
  return [3, 6, 8, 13, 15, 16, 19].includes(p.key);
}

function condenser(p, x, y, wallMount) {
  const c = [0xc3c2b9, 0xc0bdaa, 0xb4b5ae][p.key % 3];
  const w = 0.793,
    h = 0.571,
    d = 0.302;
  const z = 0.224;
  for (const s of [-1, 1]) {
    const u = x + s * 0.245;
    if (wallMount) {
      p.box('metal', clamps, u, y - h * 0.5 - 0.029, z, 0.057, 0.061, 0.377);
      p.box('metal', clamps, u, y - 0.104, 0.049, 0.063, h + 0.364, 0.078);
      p.rod('metal', clamps, [u, y - 0.522, 0.048], [u, y - 0.328, z + 0.136], 0.023, 5);
      p.rod('metal', 0x909189, [u, y - 0.516, 0.084], [u, y - 0.516, 0.108], 0.018, 6);
    } else {
      p.box('concrete', 0xb7b5a9, u, 0.049, z, 0.109, 0.094, 0.344);
      p.box('paint', black, u, 0.105, z, 0.081, 0.027, 0.293);
    }
  }
  p.box('paint', c, x, y, z, w, h, d, { low: 0.76 });
  p.box('paint', tint(c, 0.93), x, y + h / 2 + 0.011, z, w + 0.023, 0.025, d + 0.02);
  const front = z + d / 2;
  const cx = x - 0.09;
  p.face('enamel', 0xffffff, cx, y, front + 0.004, 0.533, 0.533, tileUV(48 + (p.key % 2)));
  p.box('paint', tint(c, 0.9), x + 0.286, y, front + 0.003, 0.188, h - 0.014, 0.016);
  p.box('paint', tint(c, 0.49), x + 0.184, y, front + 0.013, 0.006, h - 0.031, 0.006);
  p.face('enamel', 0xefebe3, x + 0.273, y - 0.047, front + 0.015, 0.131, 0.157, tileUV(47));
  p.box('paint', 0x37536b, x + 0.275, y + 0.194, front + 0.015, 0.118, 0.032, 0.004);
  for (const side of [-1, 1]) {
    for (const dir of [-1, 1]) {
      p.rod(
        'metal',
        0x7d7a72,
        [x + side * 0.369, y + dir * 0.238, front + 0.008],
        [x + side * 0.369, y + dir * 0.238, front + 0.017],
        0.009,
        6,
      );
    }
    const a = side * 0.177;
    p.rod('metal', c, [cx - 0.17, y + a, front + 0.013], [cx + 0.17, y + a, front + 0.013], 0.006, 6);
    p.rod('metal', c, [cx + a, y - 0.17, front + 0.013], [cx + a, y + 0.17, front + 0.013], 0.006, 6);
    for (let j = 1; j <= 6; j++) {
      const span = 0.024 * j;
      const height = Math.sqrt(0.243 ** 2 - span ** 2);
      p.rod(
        'paint',
        c,
        [cx + span * side, y - height, front + 0.012],
        [cx + span * side, y + height, front + 0.012],
        0.0024,
        4,
        false,
      );
    }
  }
  p.rod('metal', c, [cx, y, front + 0.007], [cx, y, front + 0.016], 0.039, 12);
  for (let j = 0; j < 20; j++) {
    p.box('paint', tint(c, 0.47), x - w * 0.5 - 0.002, y - 0.215 + j * 0.021, z, 0.006, 0.008, 0.201);
  }
  p.box('paint', tint(c, 0.92), x + w * 0.5 + 0.029, y - 0.141, z - 0.039, 0.062, 0.196, 0.135);
  const side = Math.sign(x);
  const duct = x + side * 0.643;
  const drain = x + side * 0.712;
  p.tube(
    'paint',
    pvc,
    [
      [x + 0.426, y - 0.142, z - 0.057],
      [x + 0.496, y - 0.142, z - 0.057],
      [x + 0.543, y - 0.177, 0.099],
      [x + 0.543, y - 0.239, 0.072],
      [duct, y - 0.252, 0.072],
      [duct, y + 0.427, 0.072],
      [duct, y + 0.447, 0.025],
    ],
    0.027,
    7,
  );
  p.rod('paint', 0x88887f, [duct, y + 0.447, 0.015], [duct, y + 0.447, 0.064], 0.056);
  p.tube(
    'paint',
    tint(pvc, 0.73),
    [
      [x + 0.422, y - 0.198, z - 0.037],
      [x + 0.482, y - 0.198, z - 0.037],
      [x + 0.486, y - 0.288, 0.117],
      [drain, y - 0.297, 0.117],
      [drain, 0.067, 0.117],
      [drain, 0.041, 0.271],
    ],
    0.013,
    6,
  );
  for (let v = 0.37; v < y - 0.27; v += 0.73) {
    p.box('metal', clamps, drain, v, 0.074, 0.034, 0.022, 0.126);
  }
}

function junction(p, x, y) {
  const color = p.key % 3 === 0 ? 0x878578 : 0xaeafa8;
  p.box('paint', 0x575955, x, y, 0.048, 0.282, 0.444, 0.087);
  p.box('paint', color, x, y, 0.122, 0.266, 0.429, 0.106);
  p.box('paint', tint(color, 1.04), x, y + 0.226, 0.114, 0.308, 0.036, 0.189);
  p.box('paint', black, x, y + 0.049, 0.184, 0.174, 0.149, 0.024);
  p.rod('metal', 0x737675, [x, y + 0.045, 0.187], [x, y + 0.045, 0.21], 0.078, 12);
  p.rod('paint', 0xd8d6c9, [x, y + 0.045, 0.21], [x, y + 0.045, 0.218], 0.063, 12);
  p.box('paint', 0x363839, x, y + 0.047, 0.222, 0.087, 0.034, 0.012);
  for (let j = 0; j < 5; j++)
    p.box('paint', 0xc7c5b2, x - 0.033 + j * 0.016, y + 0.05, 0.229, 0.009, 0.014, 0.003);
  p.face('enamel', 0xffffff, x, y - 0.114, 0.178, 0.117, 0.059, tileUV(47));
  for (const d of [-1, 1]) {
    p.rod('paint', color, [x + d * 0.082, y - 0.311, 0.093], [x + d * 0.082, y - 0.202, 0.093], 0.025);
    p.tube(
      'paint',
      color,
      [
        [x + d * 0.082, y - 0.305, 0.093],
        [x + d * 0.082, y - 0.377, 0.093],
        [x + d * 0.082, y - 0.413, 0.018],
      ],
      0.016,
      6,
    );
  }
}

function pipes(p, options) {
  const { width: w, base, mode, projection, gutter, lower } = options;
  const side = p.key % 3 === 2 ? -1 : 1;
  const x = side * (w * 0.5 - 0.146);
  const sx = side * (w * 0.5 + 0.446);
  const y = base - 0.083;
  const front = mode === 'front';
  const start = front ? [sx, y, 0.171] : [x, y, projection + 0.064];
  const join = front ? [x, y - 0.411, 0.171] : [x, y - 0.427, 0.127];
  const d = join[2];
  const line = [
    start,
    [start[0], y - 0.131, start[2]],
    join,
    [x, 0.144, d],
    [x, 0.071, d + 0.088],
    [x, 0.056, d + 0.264],
  ];
  p.tube('paint', gutter, line, 0.039, 9);
  p.rod('paint', gutter, start, [start[0], y - 0.107, start[2]], 0.071, 10);
  p.rod('paint', tint(gutter, 0.59), [x, 0.056, d + 0.265], [x, 0.056, d + 0.273], 0.033, 8);
  for (let j = 0.413; j < base - 0.376; j += 1.275) {
    p.rod('metal', clamps, [x, j - 0.021, d], [x, j + 0.021, d], 0.045, 9, false);
    p.box('metal', clamps, x, j, d * 0.5 - 0.012, 0.028, 0.027, d - 0.01);
  }
  if (lower) {
    const u = lower.x + side * (lower.w * 0.5 - 0.174);
    const v = lower.y - 0.086,
      z = lower.projection + 0.072;
    if (Math.abs(x - u) < 1.9) {
      p.tube(
        'paint',
        gutter,
        [
          [u, v, z],
          [u, v - 0.091, z],
          [u, v - 0.301, d],
          [x, v - 0.367, d],
        ],
        0.031,
        8,
      );
    } else {
      const wallU = u + side * 0.184;
      p.tube(
        'paint',
        gutter,
        [
          [u, v, z],
          [u, v - 0.132, z],
          [wallU, v - 0.391, 0.134],
          [wallU, 0.212, 0.134],
          [wallU, 0.056, 0.247],
        ],
        0.032,
        8,
      );
    }
    p.rod('paint', gutter, [u, v, z], [u, v - 0.058, z], 0.05);
  }
}

// Match the mast service drop to the insulator with the agreed plot offset.
function electric(p, width) {
  const x = p.serviceX;
  const y = 4.65;
  p.box('metal', clamps, x, y, 0.044, 0.072, 0.118, 0.089);
  p.rod('metal', black, [x, y, 0.013], [x, y, 0.152], 0.022);
  p.rod('paint', 0xa3a69c, [x, y - 0.04, 0.111], [x, y + 0.034, 0.111], 0.038);
  const u = -width / 2 + 0.255;
  const v = p.key % 2 ? 1.77 : 1.518;
  const at = p.doorX < 0 ? width * 0.5 - 0.489 : u + 0.13;
  p.tube(
    'paint',
    black,
    [
      [x, y, 0.111],
      [x + 0.042, y - 0.083, 0.139],
      [x + 0.032, y - 0.195, 0.121],
      [u, y - 0.31, 0.098],
      [u, 2.707, 0.098],
      [at, 2.707, 0.098],
      [at, v + 0.224, 0.098],
    ],
    0.014,
    6,
  );
  for (let j = 2.327; j < 4.319; j += 0.858) p.box('metal', clamps, u, j, 0.077, 0.032, 0.017, 0.106);
  junction(p, at, v);
}

export function services(p, options) {
  pipes(p, options);
  electric(p, options.width);
  if (p.key % 5 !== 0 || wallCondenser(p)) {
    const center = p.doorX > 0 ? -options.width * 0.5 + 1.059 : options.width * 0.5 - 1.171;
    const mount = wallCondenser(p);
    condenser(p, center, mount ? (options.entry === 'long' ? 3.243 : 3.119) : 0.404, mount);
  }
}

export function aerial(p, width, depth, base) {
  const x = width * 0.266;
  const z = -depth * 0.497;
  const y = base + 2.403;
  p.rod('metal', clamps, [x, base - 0.052, z], [x, y + 0.078, z], 0.023, 7);
  p.rod('metal', 0xa8aaa9, [x - 0.134, y, z - 0.793], [x + 0.134, y, z + 0.793], 0.018, 6);
  for (let j = 0; j < 11; j++) {
    const u = x + (j - 5) * 0.026;
    const v = z + (j - 5) * 0.151;
    const r = 0.325 - j * 0.013;
    p.rod('metal', 0xacb0ac, [u - r, y, v + 0.052], [u + r, y, v - 0.052], 0.009, 5, false);
  }
  for (const s of [-1, 1])
    p.rod('metal', clamps, [x, base + 0.605, z + s * 1.046], [x, y - 0.608, z], 0.011, 5, false);
}
