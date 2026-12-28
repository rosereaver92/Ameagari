import { tileUV, tint } from './houses-mesh.js';
import { balconyObjects } from './houses-life.js';

const dark = 0x242526;
const fixture = 0x454239;

export function opening(p, params) {
  const {
    x,
    y,
    width: w,
    height: h,
    frame,
    cell,
    lattice = false,
    door = false,
    depth: z = 0,
    sections = 2,
    shade = false,
    barred = false,
    shutter = 0,
  } = params;
  const wood = lattice || door;
  const kind = wood ? 'wood' : 'metal';
  const base = y - h / 2,
    head = y + h / 2;
  const edge = x - w / 2;
  const innerW = w - 0.078;
  const innerH = h - 0.074;
  p.box('paint', dark, x, y, z + 0.035, w + 0.052, h + 0.053, 0.088, { noBack: true });
  p.face('glass', 0xffffff, x, y, z + 0.081, innerW, innerH, tileUV(cell, 4, 4, 0.015));
  if (cell < 8) {
    const c = [0xffbd73, 0xffbc78, 0xffcb89, 0xffdbab, 0xffc887, 0xffaa64, 0xffe6be, 0xffc083][cell];
    const power = [2.6, 2.1, 2.4, 2.5, 1.9, 2.2, 2.1, 1.4][cell];
    p.light(x, y, z + 0.294, c, Math.min(10, w * h * power) * (lattice ? 0.8 : 1) * (1 - shutter), 5.2, {
      type: 'window',
      direction: p.outward(0.172),
      angle: 1.465,
    });
  }
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 - 0.021),
      v = y + s * (h / 2 - 0.021);
    p.box(kind, frame, u, y, z + 0.081, 0.062, h + 0.025, 0.111);
    p.box(kind, frame, x, v, z + 0.086, w - 0.084, 0.063, 0.109);
    p.box(kind, tint(frame, 1.12), u + s * 0.044, y, z + 0.027, 0.033, h + 0.084, 0.068);
    p.box(kind, tint(frame, 0.85), x, v + s * 0.04, z + 0.044, w + 0.094, 0.034, 0.099);
  }
  for (let j = 1; j < sections; j++) {
    const u = x + innerW * (j / sections - 0.5);
    p.box(kind, frame, u, y, z + 0.107, 0.044, innerH, 0.05);
    p.box(kind, tint(frame, 0.78), u - 0.024, y, z + 0.117, 0.019, innerH, 0.038);
  }
  if (lattice || door) {
    const n = door ? (p.key % 3 === 0 ? 8 : 5) : 3;
    const steps = door ? (p.key % 2 === 0 ? 2 : 4) : Math.max(3, Math.floor(h / 0.301));
    for (let i = 0; i < sections; i++) {
      const left = x - innerW * 0.5 + (i * innerW) / sections;
      for (let j = 1; j < n; j++) {
        p.box(
          kind,
          tint(frame, door ? 0.9 : 0.76),
          left + ((innerW / sections) * j) / n,
          y,
          z + 0.102,
          door ? 0.023 : 0.015,
          innerH,
          0.031,
          { noBack: true, noTop: true, noBottom: true },
        );
      }
    }
    for (let j = 1; j < steps; j++) {
      p.box(kind, frame, x, y + innerH * (j / steps - 0.5), z + 0.108, innerW, door ? 0.029 : 0.019, 0.035, {
        noBack: true,
      });
    }
    if (door) {
      // Solid lower kick boards and a bronze pull.
      p.box(kind, tint(frame, 0.93), x, base + 0.186, z + 0.126, w - 0.094, 0.286, 0.031);
      for (let j = 1; j < sections; j++)
        p.box(kind, frame, x + innerW * (j / sections - 0.5), base + 0.181, z + 0.145, 0.05, 0.289, 0.027);
      const u = sections === 1 ? x + w * 0.31 : x + 0.068;
      p.rod('metal', 0x9e8d70, [u, y - 0.164, z + 0.199], [u, y + 0.098, z + 0.199], 0.016, 8);
      for (const v of [y - 0.157, y + 0.091]) {
        p.rod('metal', 0x827154, [u, v, z + 0.105], [u, v, z + 0.199], 0.015, 7, false);
      }
    }
  } else {
    if (h > 1.31 || p.key % 3 === 1) p.box(kind, frame, x, base + h * 0.39, z + 0.106, w - 0.085, 0.037, 0.036);
    p.box('metal', tint(frame, 1.1), x, base - 0.034, z + 0.078, w + 0.206, 0.043, 0.19);
    p.box('metal', tint(frame, 0.64), x, base - 0.053, z + 0.167, w + 0.202, 0.016, 0.018);
  }
  if (shade) {
    const cover = shutter * h;
    p.box('metal', frame, x, head + 0.091, z + 0.126, w + 0.138, 0.146, 0.168);
    p.box('paint', dark, x, head + 0.024, z + 0.124, w + 0.109, 0.012, 0.141);
    if (cover > 0.04) {
      p.box('paint', tint(frame, 1.46), x, head - cover * 0.5, z + 0.152, w - 0.017, cover, 0.036);
      for (let j = 0; j < cover - 0.02; j += 0.059) {
        p.box('metal', tint(frame, 0.79), x, head - j, z + 0.173, w - 0.023, 0.01, 0.009, { noBack: true });
      }
    }
  }
  if (barred) {
    const count = Math.max(3, Math.ceil(w / 0.126));
    for (let j = 0; j <= count; j++) {
      p.box('metal', frame, edge + (w * j) / count, y, z + 0.208, 0.017, h + 0.085, 0.02, { noBack: true });
    }
    for (const s of [-1, 1]) {
      p.box('metal', frame, x, y + s * h * 0.364, z + 0.203, w + 0.128, 0.027, 0.039);
      for (const dir of [-1, 1]) {
        p.box('metal', frame, x + (dir * (w + 0.08)) / 2, y + s * h * 0.364, z + 0.109, 0.026, 0.032, 0.202);
      }
    }
  }
}

// Mesh low sill rails are common on upper sliding windows without a full balcony.
export function guard(p, x, y, w, c) {
  for (const v of [y, y + 0.462]) {
    p.box('metal', c, x, v, 0.329, w, 0.031, 0.034);
    for (const s of [-1, 1]) p.box('metal', c, x + (s * w) / 2, v, 0.167, 0.029, 0.031, 0.339);
  }
  const count = Math.ceil(w / 0.103);
  for (let j = 0; j <= count; j++) {
    p.box('metal', c, x + w * (j / count - 0.5), y + 0.231, 0.326, 0.015, 0.47, 0.02);
  }
}

function hangingRail(p, x, y, w, d, c) {
  for (const dir of [-1, 1]) {
    const u = x + dir * (w * 0.5 - 0.19);
    p.box('metal', c, u, y + 0.879, d - 0.085, 0.042, 1.816, 0.04);
    p.rod('metal', c, [u, y + 1.745, d - 0.443], [u, y + 1.745, d + 0.326], 0.022, 7);
    p.rod('metal', c, [u, y + 1.462, d - 0.087], [u, y + 1.745, d + 0.251], 0.015, 6, false);
    for (let j = 0; j < 3; j++) {
      const z = d + 0.237 - 0.273 * j;
      p.rod('paint', 0x666762, [u - 0.023, y + 1.77, z], [u + 0.023, y + 1.77, z], 0.035);
    }
  }
  const z = d - 0.036;
  p.rod('metal', 0xcdcbbd, [x - w / 2 - 0.115, y + 1.79, z], [x + w / 2 + 0.116, y + 1.79, z], 0.017, 8);
  for (const s of [-1, 1])
    p.rod(
      'paint',
      0x51858b,
      [x + s * (w / 2 + 0.096), y + 1.79, z],
      [x + s * (w / 2 + 0.123), y + 1.79, z],
      0.022,
      7,
    );
  for (let j = 0; j < (p.key % 3) + 2; j++) {
    const u = x + w * 0.23 + j * 0.096;
    const v = y + 1.712;
    const hue = j === 0 ? 0x648ba7 : 0xafb5ad;
    p.tube(
      'paint',
      hue,
      [
        [u - 0.026, v + 0.086, z - 0.012],
        [u, v + 0.091, z + 0.021],
        [u, v, z + 0.021],
        [u + 0.189, v - 0.089, z + 0.026],
        [u - 0.175, v - 0.089, z + 0.015],
        [u, v, z + 0.021],
      ],
      0.005,
      4,
    );
  }
}

export function balcony(p, x, y, w, d, frame, solid = false) {
  p.box('paint', tint(frame, 0.71), x, y - 0.061, d * 0.5, w + 0.08, 0.122, d + 0.02);
  p.box('metal', frame, x, y - 0.102, d, w + 0.135, 0.14, 0.088);
  p.box('metal', tint(frame, 0.7), x, y - 0.167, d + 0.05, w + 0.12, 0.025, 0.02);
  const c = tint(frame, 1.04);
  const posts = Math.max(2, Math.ceil(w / 1.125));
  for (let j = 0; j <= posts; j++) {
    const u = x + w * (j / posts - 0.5);
    p.box('metal', c, u, y + 0.463, d, 0.05, 1.022, 0.052);
    p.box('metal', tint(frame, 0.78), u, y - 0.127, d * 0.5, 0.062, 0.105, d);
    p.rod('metal', tint(frame, 0.82), [u, y - 0.478, 0.042], [u, y - 0.149, d - 0.143], 0.038, 5);
  }
  for (const v of [y + 0.09, y + 0.913, y + 0.98]) {
    p.box('metal', frame, x, v, d, w + 0.084, 0.038, 0.06);
    for (const s of [-1, 1]) p.box('metal', frame, x + s * w * 0.5, v, d * 0.5, 0.044, 0.038, d + 0.018);
  }
  const n = Math.ceil(w / 0.112);
  for (let j = 1; j < n; j++) {
    p.box('metal', c, x + w * (j / n - 0.5), y + 0.494, d, 0.019, 0.829, 0.021, { noBack: true });
  }
  if (solid) {
    p.box('paint', 0x797771, x, y + 0.456, d - 0.039, w, 0.716, 0.03);
    for (let j = 0; j <= posts; j++) {
      p.box('metal', frame, x + w * (j / posts - 0.5), y + 0.456, d - 0.011, 0.035, 0.715, 0.036);
    }
  }
  for (const s of [-1, 1])
    for (let t = 0.135; t < d - 0.068; t += 0.112) {
      p.box('metal', frame, x + s * w * 0.5, y + 0.5, t, 0.02, 0.843, 0.019);
    }
  hangingRail(p, x, y, w, d, frame);
  balconyObjects(p, x, y, w, d);
}

export function sudare(p, x, y, w, h) {
  const base = y - h * 0.5;
  const top = y + h * 0.5;
  const n = Math.max(15, Math.round(h / 0.012));
  for (let j = 0; j < n; j++) {
    p.box(
      'wood',
      tint(0xe4b67f, 0.63 + p.r() * 0.53),
      x,
      base + (h * j) / n,
      0.215 + p.r() * 0.003,
      w,
      0.01,
      0.009,
      { noBack: true, noBottom: true, noTop: true },
    );
  }
  const roll = h < 0.52 ? 0.071 : 0.057;
  const ties = Math.ceil(w / 0.179);
  for (let j = 0; j < ties; j++) {
    const u = x + w * ((j + 0.5) / ties - 0.5);
    for (const s of [-1, 1]) {
      p.box('wood', 0x72583d, u + s * 0.006, y, 0.224, 0.005, h, 0.007, { noBack: true });
    }
    if (j === 0 || j === ties - 1) {
      p.rod('wood', 0x6a553d, [u - 0.008, base, 0.222], [u + 0.008, base, 0.222], roll + 0.004, 10, false);
      p.rod('metal', 0x443d34, [u, top, 0.218], [u, top + 0.036, 0.055], 0.007, 6, false);
    }
  }
  p.rod('wood', 0xa7875f, [x - w * 0.5, top, 0.218], [x + w * 0.5, top, 0.218], 0.019, 7);
  p.rod('wood', 0xc2a275, [x - w * 0.5, base, 0.222], [x + w * 0.5, base, 0.222], roll, 12);
  for (const s of [-1, 1]) {
    const u = x + s * (w * 0.5 + 0.002);
    p.rod('wood', 0x745637, [u, base, 0.222], [u + s * 0.004, base, 0.222], roll * 0.47, 9);
  }
  const end = x + w * 0.42;
  p.rod('wood', 0x88755e, [end, base + 0.029, 0.218], [end + 0.024, base - 0.162, 0.242], 0.003, 4);
  p.rod('wood', 0x705543, [end + 0.024, base - 0.162, 0.242], [end + 0.024, base - 0.201, 0.242], 0.009, 6);
}

export function entranceLight(p, x, y, z, on, old) {
  const f = on ? 'lamp' : 'paint';
  const c = old ? 0x393631 : 0x78736a;
  const w = old ? 0.144 : 0.132;
  const h = old ? 0.305 : 0.228;
  p.box('metal', fixture, x, y, z + 0.042, w + 0.031, h + 0.063, 0.075);
  p.box(f, 0xf5ebcf, x, y, z + 0.123, w, h, 0.111);
  for (const s of [-1, 1]) {
    p.box('metal', c, x, y + s * (h * 0.5 + 0.009), z + 0.117, w + 0.025, 0.021, 0.162);
    p.box('metal', c, x + s * w * 0.48, y, z + 0.176, 0.011, h, 0.011);
    if (old) p.box('metal', c, x, y + s * h * 0.257, z + 0.182, w, 0.013, 0.012);
  }
  if (on) p.light(x, y, z + 0.291, 0xffbf79, old ? 10 : 7.8, 4.27, { type: 'porch', glow: 0.071 });
}
