import { tileUV, tint } from './houses-mesh.js';

const iron = 0x383735,
  grout = 0x88847b;
const block = [0xc1bfb5, 0xd4cdbc, 0xa9a9a1, 0xc0bbb2, 0xd9d3c4];
const cedar = [0x885742, 0x956445, 0x74564a, 0x665348, 0xa67953];
const finish = [
  'slat',
  'solid',
  'sukashi',
  'timber',
  'iron',
  'slat',
  'solid',
  'timber',
  'sukashi',
  'iron',
  'solid',
  'solid',
  'sukashi',
  'timber',
  'iron',
  'sukashi',
  'slat',
  'solid',
  'iron',
  'timber',
  'slat',
  'solid',
];
const illuminated = [1, 2, 3, 5, 7, 9, 12, 14, 16, 17, 19, 21];

// Low-relief joints. Both the beveled lips and chips catch light at a grazing
// angle. A single UV field carries runoff across the staggered courses.
function blockFace(p, c, x, y, z, w, h, top) {
  const b = 0.0045 + p.r() * 0.002;
  const f = z + 0.0065 + p.r() * 0.003;
  const a = x - w / 2,
    d = x + w / 2,
    l = y - h / 2,
    t = y + h / 2;
  const A = [a + b, l + b, f],
    B = [d - b, l + b, f],
    C = [d - b, t - b, f],
    D = [a + b, t - b, f];
  const uv = p.wallUV(x, y, w, h, top);
  const c0 = tint(c, 0.87 + 0.19 * p.r());
  p.quad('concrete', c0, A, B, C, D, uv, [0.87, 0.94, 1, 0.97]);
  p.quad('concrete', c0, [a, l, z], [d, l, z], B, A, uv, 0.74);
  p.quad('concrete', c0, D, C, [d, t, z], [a, t, z], uv, 1.02);
  p.quad('concrete', c0, [a, l, z], A, D, [a, t, z], uv, 0.85);
  p.quad('concrete', c0, B, [d, l, z], [d, t, z], C, uv, 0.82);
}

// 三段松 openwork block. Two lower arches and a crown cast real cutout shadows.
function sukashi(p, c, x, y, z, w) {
  const t = 0.019;
  for (const s of [-1, 1]) {
    p.box('concrete', c, x, y + s * 0.087, z, w, t, 0.125);
    p.box('concrete', c, x + s * (w / 2 - t * 0.5), y, z, t, 0.157, 0.125);
  }
  const span = w * 0.5 - t;
  const z1 = z + 0.045,
    z0 = z - 0.046;
  for (let n = 0; n < 3; n++) {
    const center = x + (n === 0 ? -1 : n === 1 ? 1 : 0) * span * 0.5;
    const base = y + (n === 2 ? -0.023 : -0.079);
    const ht = n === 2 ? 0.089 : 0.073;
    const width = n === 2 ? span * 0.57 : span * 0.5;
    function arch(i, j, depth) {
      const a = (i / 7) * Math.PI;
      return [center + Math.cos(a) * (width - j * t * 0.76), base + Math.sin(a) * (ht - j * t * 0.75), depth];
    }
    for (let i = 0; i < 7; i++) {
      const A = arch(i, 0, z1),
        B = arch(i + 1, 0, z1),
        C = arch(i + 1, 1, z1),
        D = arch(i, 1, z1);
      const E = arch(i, 0, z0),
        F = arch(i + 1, 0, z0),
        G = arch(i + 1, 1, z0),
        H = arch(i, 1, z0);
      const uv = [0.3 + i * 0.01, 0.59, 0.31 + i * 0.01, 0.602];
      p.quad('concrete', c, A, B, C, D, uv, 0.88);
      p.quad('concrete', c, B, A, E, F, uv, 0.94);
      p.quad('concrete', c, D, C, G, H, uv, 0.57);
    }
  }
}

function wing(p, a, b, height, style, c, wood) {
  const x = (a + b) * 0.5,
    w = b - a,
    z = p.outer;
  if (w < 0.05) return;
  const open = style === 'sukashi' && w > 0.33;
  const wooden = style === 'timber' || style === 'slat';
  const base = wooden ? 0.4 : style === 'iron' ? 0.62 : height - (open ? 0.2 : 0);
  const rows = Math.max(1, Math.round(base / 0.2));
  p.box('concrete', grout, x, base * 0.5 - 0.005, z, w, base + 0.01, 0.144, {
    uv: p.wallUV(x, base * 0.5, w, base, height),
    noBottom: true,
    low: 0.56,
  });
  for (let row = 0; row < rows; row++) {
    const v = base / rows;
    const y = v * (row + 0.5);
    const even = p.key % 3 === 0;
    for (let k = a - (!even && row % 2 ? 0.2 : 0); k < b; k += 0.4) {
      const start = Math.max(k, a),
        end = Math.min(k + 0.4, b);
      if (end - start > 0.036)
        blockFace(p, c, (start + end) / 2, y, z + 0.0717, end - start - 0.007, v - 0.008, base);
    }
  }
  if (open) {
    const units = Math.max(1, Math.round(w / 0.4));
    for (let k = 0; k < units; k++) {
      const unit = w / units;
      if (unit > 0.49) p.box('concrete', c, a + (k + 0.5) * unit, base + 0.1, z, unit - 0.004, 0.195, 0.134);
      else sukashi(p, c, a + (k + 0.5) * unit, base + 0.1, z, unit - 0.004);
    }
  }
  const top = open ? height : base;
  const coping = Math.ceil(w / 0.8);
  for (let k = 0; k < coping; k++) {
    const step = w / coping;
    p.box(
      'concrete',
      tint(c, 0.8 + 0.15 * p.r()),
      a + (k + 0.5) * step,
      top + 0.035,
      z,
      step - 0.004,
      0.069,
      0.183,
      { low: 0.65 },
    );
  }
  if (wooden) {
    const h = height - top - 0.079;
    const y = top + 0.077 + h * 0.5;
    const count = Math.ceil(w / 1.76);
    for (let j = 0; j <= count; j++) {
      p.box('wood', wood, a + 0.039 + ((w - 0.078) * j) / count, y, z - 0.027, 0.078, h + 0.08, 0.087);
    }
    for (const dy of [-1, 1]) p.box('wood', tint(wood, 0.76), x, y + dy * h * 0.38, z - 0.017, w, 0.072, 0.062);
    if (style === 'timber') {
      const boards = Math.ceil(w / 0.143);
      const step = w / boards;
      for (let j = 0; j < boards; j++) {
        const col = tint(wood, 0.67 + p.r() * 0.6);
        const mid = a + (j + 0.5) * step;
        const depth = z + 0.042 + p.r() * 0.009;
        p.box('wood', col, mid, y, depth, step - 0.005, h - 0.002, 0.044, {
          low: 0.49 + p.r() * 0.28,
          high: 0.81 + p.r() * 0.17,
        });
        if (j % 2 === 0)
          p.box('wood', tint(col, 0.72), mid - step * 0.5, y, z + 0.075, 0.023, h, 0.018, {
            noBack: true,
            low: 0.55,
          });
        for (const dy of [-1, 1]) {
          const v = y + dy * h * 0.38 + (p.r() - 0.5) * 0.021;
          p.face('metal', 0x594a40, mid, v, depth + 0.024, 0.008, 0.008);
        }
      }
    } else {
      const boards = Math.ceil(h / 0.127);
      const step = h / boards;
      for (let j = 0; j < boards; j++) {
        p.box(
          'wood',
          tint(wood, (0.67 + 0.34 * p.r()) * (0.62 + (0.42 * j) / boards)),
          x,
          top + 0.077 + (j + 0.5) * step,
          z + 0.043,
          w - 0.01,
          step - 0.012,
          0.048,
          { low: 0.73 },
        );
      }
    }
    p.box('wood', wood, x, height + 0.038, z, w, 0.071, 0.188);
    p.box('metal', iron, x, height + 0.079, z, w + 0.003, 0.013, 0.21);
  }
  if (style === 'iron') {
    const y0 = base + 0.145,
      y1 = height + 0.049;
    const color = p.key % 2 === 0 ? 0x514b43 : 0x777d7b;
    for (const y of [y0, y1]) p.box('metal', color, x, y, z, w, 0.043, 0.06);
    const posts = Math.max(1, Math.ceil(w / 1.48));
    for (let j = 0; j <= posts; j++) {
      p.box(
        'metal',
        color,
        a + 0.027 + ((w - 0.054) * j) / posts,
        (base + y1) * 0.5,
        z,
        0.051,
        y1 - base + 0.041,
        0.055,
      );
    }
    const bars = Math.max(2, Math.round(w / 0.103));
    for (let j = 1; j < bars; j++) {
      p.box('metal', tint(color, 0.85), a + (j * w) / bars, (y0 + y1) / 2, z, 0.019, y1 - y0, 0.023);
    }
  }
}

function intercom(p, x, z, alt) {
  const y = alt ? 1.13 : 1.04;
  p.box('paint', 0x373a38, x, y, z + 0.025, 0.112, 0.166, 0.05);
  p.face('enamel', 0xffffff, x, y, z + 0.052, 0.102, 0.154, tileUV(44));
  p.box('metal', 0x979b95, x, y + 0.088, z + 0.05, 0.124, 0.012, 0.075);
  p.rod('metal', 0x454947, [x, y + 0.035, z + 0.052], [x, y + 0.035, z + 0.056], 0.019, 10);
  p.rod('metal', 0x141820, [x, y + 0.035, z + 0.056], [x, y + 0.035, z + 0.058], 0.014, 10);
  p.rod('metal', 0x8d9996, [x - 0.004, y + 0.04, z + 0.058], [x - 0.004, y + 0.04, z + 0.06], 0.0035, 6);
}

function mailbox(p, x, z, red, wallMount) {
  const y = wallMount ? 0.823 : 0.79;
  const color = red ? 0x9c3628 : p.key === 14 ? 0x39524e : p.key % 2 ? 0xaaa79c : 0x51534d;
  if ([2, 4, 8, 11, 15, 20].includes(p.key)) {
    // Through-post letterbox, cast metal flap and finger lip.
    p.box('metal', 0x353330, x, y, z + 0.008, 0.239, 0.123, 0.018);
    p.box('metal', p.key === 2 ? 0x95836a : 0xb8b7b2, x, y, z + 0.02, 0.223, 0.098, 0.019);
    p.box('paint', 0x282728, x, y - 0.009, z + 0.035, 0.194, 0.032, 0.016);
    p.box('metal', 0xb7b4a9, x, y + 0.008, z + 0.045, 0.207, 0.026, 0.015);
    p.box('metal', 0x777869, x, y + 0.042, z + 0.037, 0.243, 0.012, 0.055);
    return;
  }
  const w = wallMount ? 0.337 : p.key === 14 ? 0.28 : 0.25,
    h = red ? 0.284 : p.key === 14 ? 0.259 : 0.21,
    d = red ? 0.121 : 0.089;
  p.box('paint', color, x, y, z + d / 2, w, h, d, { low: 0.78 });
  p.box('metal', tint(color, 0.93), x, y + h / 2 + 0.011, z + d * 0.52, w + 0.017, 0.023, d + 0.027);
  p.box('paint', 0x222320, x, y + h * 0.23, z + d + 0.002, w * 0.79, 0.025, 0.006);
  p.box('metal', tint(color, 1.35), x, y + h * 0.29, z + d + 0.008, w * 0.86, 0.019, 0.018);
  p.box('metal', 0x74756e, x, y - h * 0.26, z + d + 0.006, w * 0.5, 0.035, 0.01);
  p.face('enamel', 0xffffff, x, y - h * 0.26, z + d + 0.013, w * 0.45, 0.026, tileUV(51));
  if (red) p.face('enamel', 0xffffff, x, y - 0.007, z + d + 0.004, 0.079, 0.063, tileUV(46));
  if (p.key === 14) {
    p.box('metal', 0x677773, x, y + h * 0.54, z + d * 0.6, w + 0.034, 0.013, d + 0.051);
    p.box('paint', 0x718078, x, y + 0.011, z + d + 0.006, 0.104, 0.029, 0.012);
    p.face('enamel', 0xffffff, x, y + 0.011, z + d + 0.013, 0.099, 0.026, tileUV(52));
  }
  p.rod(
    'metal',
    0xc3bca9,
    [x + w * 0.37, y - h * 0.22, z + d],
    [x + w * 0.37, y - h * 0.22, z + d + 0.012],
    0.012,
    8,
  );
}

function gateLighting(p, x, z, top, traditional) {
  const on = illuminated.includes(p.key);
  const f = on ? 'lamp' : 'paint';
  const housing = traditional ? 0x3e3830 : 0x494941;
  const y = top + (traditional ? 0.198 : 0.134);
  const w = traditional ? 0.205 : 0.253;
  const h = traditional ? 0.255 : 0.141;
  const d = traditional ? 0.189 : 0.166;
  p.box('metal', housing, x, top + 0.029, z, w + 0.016, 0.065, d + 0.02);
  p.box(f, 0xf3ecd3, x, y, z, w - 0.009, h, d - 0.009);
  for (const side of [-1, 1]) {
    p.box('metal', housing, x + side * (w * 0.5 - 0.007), y, z + d * 0.5 - 0.006, 0.015, h + 0.019, 0.015);
    p.box('metal', housing, x + side * (w * 0.5 - 0.007), y, z - d * 0.5 + 0.006, 0.015, h + 0.019, 0.015);
  }
  p.box('metal', housing, x, y + h * 0.5 + 0.013, z, w + 0.037, 0.026, d + 0.034);
  if (traditional) {
    p.box('metal', housing, x, y + h * 0.5 + 0.037, z, w + 0.006, 0.024, d + 0.002);
    p.box('metal', housing, x, y + h * 0.5 + 0.052, z, w * 0.63, 0.014, d * 0.63);
    for (const dy of [-1, 1]) {
      p.box('metal', housing, x, y + dy * h * 0.276, z + d * 0.5, 0.205, 0.013, 0.011);
      for (const s of [-1, 1]) p.box('metal', housing, x + s * w * 0.5, y + dy * h * 0.276, z, 0.011, 0.013, d);
    }
  }
  if (on)
    p.light(x, y, z + d * 0.5 + 0.078, 0xffbb75, traditional ? 7.3 : 5.7, 3.8, { type: 'porch', glow: 0.075 });
}

function post(p, x, z, top, width, accent, wooden, c) {
  const material = wooden ? 'wood' : 'concrete';
  p.box(material, c, x, top * 0.5, z, width, top, 0.268, {
    uv: p.wallUV(x, top * 0.5, width, top, top, 2.1),
    low: 0.69,
  });
  if (!wooden) {
    for (let t = 0.202; t < top - 0.062; t += 0.2) {
      p.box('concrete', tint(c, 0.64), x, t, z, width + 0.002, 0.005, 0.27);
    }
  }
  p.box('concrete', tint(wooden ? 0xb7aea1 : c, 0.75), x, 0.084, z, width + 0.028, 0.168, 0.298);
  p.box(material, tint(c, 0.78), x, top + 0.018, z, width + 0.056, 0.042, 0.326);
  p.box(material, c, x, top + 0.048, z, width + 0.039, 0.02, 0.312);
  if (!accent) return;
  const street = z + 0.137;
  const y = top - 0.185;
  p.box('metal', 0x534e49, x, y, street + 0.005, 0.109, 0.232, 0.021);
  p.face('enamel', 0xffffff, x, y, street + 0.018, 0.102, 0.225, tileUV(p.key));
  intercom(p, x, street, top > 1.61);
  if (!wooden || p.key % 2 === 0) mailbox(p, x, street, [1, 6, 9, 13, 17].includes(p.key), false);
  if (p.key % 3 === 1 || illuminated.includes(p.key))
    gateLighting(p, x, z, top + 0.059, wooden || [2, 5, 11].includes(p.key));
}

function hinged(p, x, z, gap, wooden) {
  const high = wooden ? 1.29 : 1.1;
  const step = (gap - 0.036) / 2;
  const kind = wooden ? 'wood' : 'metal';
  const color = wooden ? 0x755440 : 0x545450;
  for (const dir of [-1, 1]) {
    const center = x + (dir * step) / 2;
    for (const sign of [-1, 1]) {
      p.box(kind, color, center + sign * (step / 2 - 0.022), high * 0.5 + 0.068, z, 0.042, high, 0.055);
      p.box(
        kind,
        color,
        center,
        high * 0.5 + 0.068 + sign * (high * 0.5 - 0.059),
        z,
        step - 0.061,
        0.08,
        0.052,
      );
      p.rod(
        'metal',
        0x49463f,
        [x + dir * (step + 0.006), high * 0.5 + 0.05 + sign * 0.351, z],
        [x + dir * (step + 0.006), high * 0.5 + 0.157 + sign * 0.351, z],
        0.024,
      );
    }
    const count = wooden ? 11 : 7;
    for (let j = 0; j < count; j++) {
      p.box(
        kind,
        tint(color, 0.88 + p.r() * 0.21),
        center - step * 0.5 + 0.04 + ((step - 0.08) * (j + 0.5)) / count,
        high * 0.5 + 0.067,
        z,
        ((step - 0.08) / count) * (wooden ? 0.73 : 0.29),
        high - 0.137,
        0.034,
      );
    }
    if (!wooden) {
      p.box(kind, color, center, high - 0.202, z, step, 0.032, 0.036);
      p.box(kind, color, center, 0.285, z, step, 0.032, 0.036);
    }
  }
  p.box('metal', 0x99978c, x + 0.05, 0.872, z + 0.032, 0.076, 0.157, 0.036);
  p.rod('metal', 0xcac1ae, [x + 0.05, 0.902, z + 0.058], [x + 0.218, 0.902, z + 0.058], 0.015);
}

function folded(p, x, z, gap) {
  const offset = x - gap * 0.5 + 0.027;
  const n = 7,
    step = 0.063;
  for (let j = 0; j <= n; j++) {
    const u = offset + step * j;
    p.box('metal', 0x77746b, u, 0.574, z, 0.023, 1.01, 0.07);
    if (j < n) {
      p.strut('metal', 0x979488, u, 0.14, u + step, 0.96, z + 0.04, 0.018, 0.019);
      p.strut('metal', 0x979488, u, 0.96, u + step, 0.14, z + 0.067, 0.018, 0.019);
    }
  }
  p.rod(
    'paint',
    0x333130,
    [offset + step * n, 0.065, z - 0.027],
    [offset + step * n, 0.065, z + 0.027],
    0.055,
    10,
  );
}

export function boundary(p) {
  p.boundary = true;
  const { w, key, gateX: x, outer: z } = p;
  const style = finish[key];
  const h = (
    style === 'iron'
      ? [1.16, 1.34]
      : style === 'sukashi'
        ? [1.2, 1.4]
        : style === 'timber'
          ? [1.51, 1.65]
          : [1.2, 1.4]
  )[key % 2];
  const c = block[(key * 3 + 1) % block.length];
  const wood = cedar[(key + 2) % cedar.length];
  const gap = key % 3 === 1 ? 1.56 : 1.416;
  const dx = gap * 0.5;
  const timber = style === 'timber';
  const width = timber ? 0.219 : 0.293;
  const dir = x < 0 ? 1 : -1;
  wing(p, -w * 0.5, x - dx - width, h, style, c, wood);
  wing(p, x + dx + width, w * 0.5, h, style, c, wood);
  const ht = Math.max(h + 0.083, 1.464) + p.r() * 0.108;
  for (const side of [-1, 1]) {
    const primary = side === dir;
    post(
      p,
      x + side * (dx + width * 0.5),
      z,
      ht - (primary ? 0 : 0.087),
      width,
      primary,
      timber,
      timber ? wood : c,
    );
  }
  if ([2, 4, 8, 12, 13, 16, 19, 20].includes(key)) hinged(p, x, z - 0.008, gap, timber);
  if ([1, 5, 14, 17].includes(key)) folded(p, x, z - 0.009, gap);
  if (key % 3 !== 0 || key === 3) {
    const plateX = x + dir * (dx + width + 0.196);
    const plateY = style === 'iron' ? 0.48 : Math.min(1.11, h - 0.314);
    const depth = timber || style === 'slat' ? 0.105 : 0.088;
    p.box('paint', 0x404b4d, plateX, plateY, z + depth, 0.168, 0.174, 0.009);
    p.face('enamel', 0xffffff, plateX, plateY, z + depth + 0.006, 0.166, 0.173, tileUV(22 + key));
    if (key % 4 === 2)
      p.face('enamel', 0xffffff, plateX + 0.149, plateY - 0.049, z + depth + 0.007, 0.074, 0.074, tileUV(45));
    if (timber && key % 2 === 1) mailbox(p, plateX + dir * 0.196, z + 0.102, true, true);
  }
  // Shared party wall between gardens closes the residual angle of the bend.
  p.box('concrete', tint(c, 0.73), -w * 0.5 + 0.044, h * 0.435, z * 0.5 - 0.31, 0.089, h * 0.87, z + 0.734);
  p.boundary = false;
}
