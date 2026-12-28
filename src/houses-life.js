import { tint } from './houses-mesh.js';

const dark = 0x303134;
const steel = 0x7d807b;
const porcelain = 0xb3ada2;

// Bundled umbrellas against a tiled threshold. A short lower ferrule is visible
// through the rack. A folded, fluted gore rather than a cone gives the wet cloth
// its silhouette; the J handles are bent from individual tube segments.
function umbrella(p, x, z, c, tilt, h) {
  const mesh = (r, y, i) => {
    const a = (2 * Math.PI * i) / 14;
    const k = i % 2 ? 0.76 : 1;
    return [x + tilt * y + Math.cos(a) * r * k, y, z + Math.sin(a) * r * k];
  };
  p.rod('metal', steel, [x, 0.04, z], [x + tilt * h, h, z], 0.007, 6);
  for (let i = 0; i < 14; i++) {
    const a = mesh(0.003, 0.149, i),
      b = mesh(0.003, 0.149, i + 1);
    const d = mesh(0.043, h - 0.146, i),
      e = mesh(0.043, h - 0.146, i + 1);
    const f = mesh(0.031, h - 0.234, i),
      g = mesh(0.031, h - 0.234, i + 1);
    const value = tint(c, i % 2 === 0 ? 0.68 : 1.04);
    p.quad('paint', value, a, f, g, b);
    p.quad('paint', value, f, d, e, g);
    p.tri('paint', tint(c, 0.47), d, [x + tilt * h, h - 0.153, z], e);
  }
  p.rod(
    'paint',
    tint(c, 0.65),
    [x + tilt * (h - 0.251), h - 0.251, z],
    [x + tilt * (h - 0.229), h - 0.229, z],
    0.033,
    9,
    false,
  );
  const a = x + tilt * h;
  p.tube(
    'paint',
    porcelain,
    [
      [a, h - 0.098, z],
      [a, h, z],
      [a + 0.013, h + 0.025, z],
      [a + 0.044, h + 0.032, z],
      [a + 0.069, h + 0.011, z],
      [a + 0.068, h - 0.018, z],
    ],
    0.009,
    6,
  );
}

function umbrellas(p, x, z) {
  p.box('metal', dark, x, 0.031, z, 0.241, 0.052, 0.223);
  for (const s of [-1, 1]) {
    for (const dir of [-1, 1])
      p.box('metal', steel, x + s * 0.112, 0.231, z + dir * 0.096, 0.013, 0.412, 0.013);
    for (const y of [0.123, 0.416]) {
      p.box('metal', dark, x + s * 0.112, y, z, 0.015, 0.022, 0.205);
      p.box('metal', dark, x, y, z + s * 0.096, 0.237, 0.022, 0.015);
    }
  }
  umbrella(p, x - 0.046, z + 0.023, p.key % 2 === 0 ? 0x9f4b39 : 0x354968, -0.079, 0.871);
  umbrella(p, x + 0.032, z - 0.034, 0x596169, 0.074, 0.782);
}

export function doorstep(p, x, width) {
  const side = Math.sign(x);
  const near = x - side * (width * 0.5 + 0.376);
  if ([2, 3, 7, 9, 13, 14, 16, 19, 21].includes(p.key)) umbrellas(p, near, 0.296);
  if ([1, 4, 8, 11, 15, 18].includes(p.key)) {
    // A folded rain mat on the genkan step.
    p.box('paint', p.key % 2 ? 0x474d45 : 0x6a5041, x, 0.248, 0.399, 0.66, 0.017, 0.302);
    for (let i = 0; i < 14; i++)
      p.box('paint', 0x47413a, x - 0.29 + i * 0.044, 0.258, 0.399, 0.015, 0.006, 0.287);
  }
  if ([3, 5, 8, 12, 15, 17, 20].includes(p.key)) {
    const u = x + side * (width * 0.5 + 0.162);
    p.rod('wood', 0x946749, [u, 0.141, 0.233], [u + side * 0.124, 1.249, 0.137], 0.014, 7);
    for (let j = 0; j < 21; j++) {
      const t = (j - 10) * 0.009;
      p.rod(
        'wood',
        tint(0xcd9f65, 0.74 + p.r() * 0.4),
        [u + t, 0.013, 0.251],
        [u + t * 0.215, 0.246, 0.217],
        0.008,
        5,
        false,
      );
    }
    p.rod('paint', 0x4d6453, [u, 0.184, 0.224], [u, 0.221, 0.218], 0.039, 7);
  }
}

function bucket(p, x, y, z, color) {
  const at = (i, v, r) => [x + r * Math.cos((i * Math.PI) / 6), y + v, z + r * Math.sin((i * Math.PI) / 6)];
  for (let i = 0; i < 12; i++) {
    const a = at(i, 0, 0.115),
      b = at(i + 1, 0, 0.115);
    const c = at(i + 1, 0.228, 0.143),
      d = at(i, 0.228, 0.143);
    p.quad('paint', color, a, d, c, b, [0, 0, 1, 1], [0.64, 1, 0.97, 0.72]);
    p.quad('paint', tint(color, 0.45), b, c, d, a);
    p.rod('paint', tint(color, 0.85), d, c, 0.009, 5, false);
  }
  p.rod('paint', tint(color, 0.45), [x, y + 0.01, z], [x, y + 0.025, z], 0.114, 12);
  for (let i = 0; i < 8; i++) {
    const u = (i * Math.PI) / 8,
      v = ((i + 1) * Math.PI) / 8;
    p.rod(
      'metal',
      steel,
      [x + Math.cos(u) * 0.139, y + 0.19 + Math.sin(u) * 0.121, z + 0.031 * Math.sin(u)],
      [x + Math.cos(v) * 0.139, y + 0.19 + Math.sin(v) * 0.121, z + 0.031 * Math.sin(v)],
      0.004,
      4,
      false,
    );
  }
}

export function balconyObjects(p, x, y, w, d) {
  const left = x - w * 0.5 + 0.447;
  const right = x + w * 0.5 - 0.307;
  const z = d * 0.496;
  if (p.key % 2 === 0) {
    // A lidded outdoor storage chest with corner ribs and two steel catches.
    p.box('paint', 0x767d78, left, y + 0.21, z, 0.687, 0.419, 0.377);
    p.box('paint', 0x545e5d, left, y + 0.437, z, 0.721, 0.052, 0.413);
    for (const s of [-1, 1]) {
      p.box('metal', steel, left + s * 0.216, y + 0.393, z + 0.205, 0.059, 0.074, 0.026);
      p.box('paint', 0x979e99, left + s * 0.305, y + 0.212, z + 0.196, 0.032, 0.388, 0.013);
    }
    bucket(p, left + 0.546, y, z, 0x507279);
  } else {
    bucket(p, left, y, z, 0x9ba3a0);
  }
  // Two rectangular planters tucked behind the lower rail.
  for (let j = 0; j < 2; j++) {
    const a = right - j * 0.497;
    p.box('paint', j === 0 ? 0xa48970 : 0xbcc0aa, a, y + 0.114, z, 0.439, 0.222, 0.229);
    p.box('paint', 0x8e7962, a, y + 0.223, z, 0.46, 0.025, 0.253);
    p.box('paint', 0x423930, a, y + 0.241, z, 0.43, 0.015, 0.216);
    for (let k = 0; k < 8; k++) {
      const u = a + (p.r() - 0.5) * 0.367;
      const v = y + 0.362 + p.r() * 0.33;
      const dz = z + (p.r() - 0.5) * 0.15;
      p.rod('paint', 0x536035, [u, y + 0.247, dz], [u, v, dz], 0.006, 4, false);
      for (let m = 0; m < 7; m++) {
        const s = p.r() > 0.5 ? 1 : -1;
        const t = v - p.r() * 0.14,
          tip = [u + s * (0.043 + p.r() * 0.052), t + 0.063, dz + p.r() * 0.037];
        const A = [u, t, dz],
          B = [u + s * 0.034, t + 0.019, dz - 0.023],
          D = [u + s * 0.036, t + 0.039, dz + 0.023];
        const col = tint(j === 0 ? 0x657949 : 0x43583c, 0.54 + 0.73 * p.r());
        p.quad('paint', col, A, B, tip, D);
        p.quad('paint', tint(col, 0.67), D, tip, B, A);
      }
    }
  }
  // Coloured pegs clipped to the laundry rail, empty after the rain.
  const span = x - w * 0.241;
  for (let j = 0; j < 6; j++) {
    const u = span + j * 0.048 + (j > 2 ? 0.124 : 0);
    const color = [0xbab5a8, 0x5d898f, 0x859e9d, 0xc0ad98][(p.key + j) % 4];
    p.box('paint', color, u, y + 1.806, d - 0.036, 0.019, 0.073, 0.043);
    p.box('paint', color, u - 0.016, y + 1.834, d - 0.036, 0.015, 0.029, 0.035);
  }
}

export function windBell(p, x, y, z) {
  const c = 0x49625b;
  p.rod('metal', dark, [x, y, z], [x, y - 0.118, z], 0.0025, 4, false);
  for (let i = 0; i < 10; i++) {
    const anchor = (j, v, r) => [
      x + r * Math.cos((j * Math.PI) / 5),
      y + v,
      z + r * Math.sin((j * Math.PI) / 5),
    ];
    const A = anchor(i, -0.12, 0.014),
      B = anchor(i + 1, -0.12, 0.014);
    const C = anchor(i, -0.15, 0.039),
      D = anchor(i + 1, -0.15, 0.039);
    const E = anchor(i, -0.201, 0.044),
      F = anchor(i + 1, -0.201, 0.044);
    p.quad('metal', c, C, A, B, D);
    p.quad('metal', c, E, C, D, F);
  }
  p.rod('metal', dark, [x, y - 0.195, z], [x, y - 0.284, z], 0.0025, 4, false);
  p.quad(
    'paint',
    0xcbad8e,
    [x + 0.008, y - 0.414, z + 0.016],
    [x + 0.049, y - 0.414, z + 0.021],
    [x + 0.02, y - 0.284, z + 0.004],
    [x - 0.021, y - 0.284, z],
  );
  p.face('paint', 0x62544b, x + 0.007, y - 0.307, z + 0.008, 0.017, 0.006);
}
