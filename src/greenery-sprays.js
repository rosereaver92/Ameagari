import * as T from 'three';

// Original, seeded cutouts. Sprays grow from bottom centre, blossoms from
// the centre. A separate mesh bends each of them in world space.
export function paintSprays(rand) {
  const size = 512;
  const atlas = document.createElement('canvas');
  atlas.width = atlas.height = size * 4;
  const g = atlas.getContext('2d');
  const R = (a, b) => a + rand() * (b - a);
  const grey = (v, tint = 0) => {
    const n = Math.round(v);
    return `rgb(${n + tint},${n},${n - tint})`;
  };
  const arc = Math.PI * 2;
  const line = (x, y, u, v, r, c) => {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(u, v);
    g.lineWidth = r;
    g.strokeStyle = c;
    g.stroke();
  };
  function oval(x, y, w, h, angle, c) {
    g.beginPath();
    g.ellipse(x, y, w, h, angle, 0, arc);
    g.fillStyle = c;
    g.fill();
  }
  function leaf(x, y, angle, l, w, value, tint = 0) {
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    const bend = w * R(-0.3, 0.3);
    const grad = g.createLinearGradient(-w, 0, w, -0.18 * l);
    grad.addColorStop(0, grey(value * 0.72, tint));
    grad.addColorStop(0.42, grey(value * 1.04, tint));
    grad.addColorStop(0.54, grey(value * 0.82, tint));
    grad.addColorStop(0.82, grey(value, tint));
    grad.addColorStop(1, grey(value * 0.85, tint));
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(-w * 0.86, -l * 0.13, -w * 1.36, -l * 0.54, bend, -l);
    g.bezierCurveTo(w * 1.23, -l * 0.69, w * 1.03, -l * 0.2, 0, 0);
    g.fill();
    line(0, 0, bend * 0.74, -l * 0.82, Math.max(0.7, w * 0.05), grey(value * 1.14, tint));
    g.restore();
  }

  // Tufts of paired needles. Each tuft is a fan of short new needles
  // and longer spreading older needles over a twig, not a radial star.
  function tuft(x, y, angle, length, age) {
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    line(0, 0, 0, -length * 0.46, length * 0.12, '#7b6a57');
    for (let n = 0; n < 53; n++) {
      const side = n % 2 ? 1 : -1;
      const t = n / 53;
      const base = -length * t * 0.55;
      const a = side * R(0.08, 1.56) * (1.3 - 0.85 * t);
      const l = length * R(0.48, 1);
      const u = Math.sin(a) * l;
      const v = base - Math.cos(a) * l;
      const value = R(100, 193) * age + t * 40;
      g.strokeStyle = grey(value, R(-10, 8) | 0);
      g.lineWidth = R(0.019, 0.046) * length;
      g.beginPath();
      g.moveTo(0, base);
      g.quadraticCurveTo(u * R(0.25, 0.55), base - (base - v) * 0.68, v * 0.012 + u, v);
      g.stroke();
    }
    g.restore();
  }
  function pine(variant) {
    if (variant === 3) {
      tuft(240, 468, -0.55, 145, 0.88);
      tuft(263, 470, 0.58, 161, 0.83);
      tuft(256, 469, -0.06, 222, 1);
      line(257, 506, 255, 444, 14, '#89775c');
      return;
    }
    const skew = [-33, 19][variant];
    for (let k = 0; k < 8; k++) {
      const t = k / 8;
      const base = 505 - 285 * t;
      const s = k % 2 ? 1 : -1;
      const u = 256 + skew * t;
      const x = u + s * R(90, 145) * (1 - t * 0.37);
      const y = base - R(68, 122);
      line(u, base, 256 + skew * (t + 0.125), base - 36, 15 - 10 * t, '#7e7562');
      line(u, base, x, y, 8 - 5 * t, '#88765a');
      tuft(x, y, s * R(0.12, 0.79), R(50, 74), 0.81 + 0.12 * t);
      const xx = u + (x - u) * 0.39;
      const yy = base + (y - base) * 0.39;
      tuft(xx, yy, s * R(-0.19, 0.47), R(45, 76), R(0.81, 1));
      if (k < 4) tuft(xx, yy, s * R(0.76, 1.14), R(49, 83), 0.82);
    }
    tuft(256 + skew, 229, R(-0.35, 0.35), 110, 1.13);
  }

  // Twigs bearing visible individual leaves in different stages of growth.
  function twig(variant) {
    const skinny = variant === 5;
    const hanging = variant === 7;
    const skew = R(-40, 40);
    const count = hanging ? 5 : 8;
    const main = (t) => [256 + skew * t + 19 * Math.sin(Math.PI * t), 505 - 375 * t];
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const [x, y] = main(t),
        [u, v] = main((i + 1) / count);
      line(x, y, u, v, 8 - 5 * t, '#94826c');
      const sign = i % 2 ? -1 : 1;
      const length = R(86, 144) * (1 - 0.5 * t);
      const tx = x + sign * length,
        ty = y - R(40, 100);
      line(x, y, tx, ty, 3.8 - 1.6 * t, '#9b8b68');
      const n = skinny ? 8 : hanging ? 4 : 6;
      for (let j = 0; j < n; j++) {
        const f = (j + 1) / n;
        const u = x + (tx - x) * f,
          v = y + (ty - y) * f;
        const angle = sign * (j % 2 ? R(0.96, 2.1) : R(-0.48, 0.65));
        const l = (skinny ? R(36, 71) : hanging ? R(60, 112) : R(45, 91)) * (1 - 0.18 * t);
        leaf(
          u,
          v,
          j === n - 1 ? sign * 0.63 : angle,
          l,
          l * (skinny ? R(0.11, 0.22) : R(0.16, 0.38)),
          R(135, 226) + t * 19,
          R(-14, 9) | 0,
        );
      }
    }
    for (let i = 0; i < 5; i++) {
      const [x, y] = main(1 - i * 0.061);
      leaf(x, y, i % 2 ? 0.22 * i : -0.32 * i, R(68, 104), R(15, 29), R(168, 237), 6);
    }
  }

  // Large vein detail for the close-range, folded and drooping leaves.
  function blade(type) {
    const hosta = type === 8;
    const glossy = type === 9;
    const thin = type === 10;
    const points = [];
    const veins = [];
    const parts = 105;
    for (const sign of [-1, 1]) {
      const side = [];
      for (let i = 0; i <= parts; i++) {
        const f = i / parts;
        const w = Math.sin(Math.PI * (hosta ? f ** 0.66 : glossy ? f ** 1.25 : f ** 0.91));
        const serration = type === 11 ? (i % 3) * 0.035 : Math.sin(i * 0.25) * 0.017;
        const width = 231 * Math.max(0, w) ** (thin ? 0.39 : 0.69) * (1 + serration);
        side.push([256 + sign * width, 507 - 501 * f]);
        if (i > 10 && i < parts - 1 && i % 10 === 0) veins.push([i, sign, width]);
      }
      points.push(...(sign < 0 ? side : side.reverse()));
    }
    const grad = g.createLinearGradient(18, 0, 487, 0);
    for (const [x, v] of [
      [0, 155],
      [0.06, 210],
      [0.23, 166],
      [0.43, 223],
      [0.49, 198],
      [0.5, 245],
      [0.51, 133],
      [0.75, 189],
      [0.97, 181],
      [1, 236],
    ]) {
      grad.addColorStop(x, grey(v));
    }
    g.beginPath();
    for (const [x, y] of points) g.lineTo(x, y);
    g.closePath();
    g.fillStyle = grad;
    g.fill();
    g.save();
    g.clip();
    for (const [i, s, w] of veins) {
      const y = 507 - (i * 501) / parts;
      g.strokeStyle = 'rgba(243,239,201,.45)';
      g.lineWidth = 2.7;
      g.beginPath();
      g.moveTo(256, thin ? 507 : y + 111);
      g.quadraticCurveTo(256 + s * w * 0.51, y + 19, 256 + s * w, y - 16);
      g.stroke();
    }
    line(256, 507, 256, 22, 4, '#e7e6bd');
    for (let i = 0; i < 850; i++) {
      const x = R(0, 512),
        y = R(0, 512);
      oval(x, y, R(0.7, 3), R(0.5, 2), 0, 'rgba(70,62,32,.16)');
    }
    for (let i = 0; i < 25; i++) {
      const x = R(0, 512),
        y = R(0, 512),
        r = R(2, 7);
      oval(x, y, r, r * 1.3, 0.11, 'rgba(31,43,30,.38)');
      oval(x + r * 0.31, y + r * 0.48, r * 0.68, r * 0.55, 0.2, 'rgba(255,255,239,.68)');
    }
    if (hosta) {
      g.lineWidth = 35;
      g.strokeStyle = 'rgba(255,250,176,.76)';
      g.beginPath();
      for (const [x, y] of points) g.lineTo(x, y);
      g.stroke();
    }
    g.restore();
  }
  function blossom(variant) {
    const count = variant === 12 ? 4 : 11;
    for (let i = 0; i < count; i++) {
      const a = (i * arc) / count + R(-0.08, 0.08);
      g.save();
      g.translate(256, 256);
      g.rotate(a);
      const length = R(176, 233);
      const width = count === 4 ? R(82, 109) : R(28, 47);
      const grad = g.createLinearGradient(0, 0, 0, -length);
      grad.addColorStop(0, grey(130));
      grad.addColorStop(0.24, grey(194));
      grad.addColorStop(0.68, grey(R(206, 252)));
      grad.addColorStop(1, grey(R(177, 235)));
      oval(0, -length * 0.53, width, length * 0.52, 0.06, grad);
      for (let j = -4; j <= 4; j++)
        line(0, -11, j * width * 0.2, -length * (0.92 - Math.abs(j) * 0.08), 2.3, 'rgba(255,255,255,.21)');
      g.restore();
    }
    oval(256, 256, 37, 35, 0, variant === 12 ? '#fff7b2' : '#c97912');
    for (let i = 0; i < 30; i++) oval(256 + R(-24, 24), 256 + R(-24, 24), 5, 7, 0, grey(R(151, 251), 37));
  }
  function fern() {
    for (let i = 0; i < 22; i++) {
      const x = 256 + 24 * Math.sin(i * 0.22);
      const y = 502 - i * 19.5;
      line(x, y, 256 + 24 * Math.sin((i + 1) * 0.22), y - 19.5, 6 - i * 0.185, grey(184));
      if (i < 2) continue;
      for (const s of [-1, 1]) {
        const l = Math.sin(((i + 4) * Math.PI) / 26) ** 0.7 * R(162, 213);
        const angle = s * R(1.05, 1.31);
        leaf(x, y + s * 3, angle, l, R(9, 17), R(137, 231));
        for (let k = 1; k < l / 19; k++) {
          const x2 = x + Math.sin(angle) * k * 17;
          const y2 = y - Math.cos(angle) * k * 17 + s * 3;
          line(x2, y2, x2 + s * 11, y2 - 12, 5, grey(R(138, 208)));
        }
      }
    }
    leaf(233, 95, -0.13, 83, 16, 207);
  }
  function climbingLeaf() {
    line(256, 505, 247, 382, 12, grey(154, 18));
    g.beginPath();
    g.moveTo(251, 391);
    g.bezierCurveTo(194, 392, 191, 468, 49, 454);
    g.bezierCurveTo(110, 398, 96, 329, 128, 302);
    g.bezierCurveTo(95, 289, 54, 213, 12, 143);
    g.bezierCurveTo(89, 170, 134, 148, 174, 197);
    g.bezierCurveTo(199, 131, 238, 93, 260, 8);
    g.bezierCurveTo(277, 105, 327, 111, 343, 213);
    g.bezierCurveTo(400, 167, 441, 198, 499, 164);
    g.bezierCurveTo(444, 242, 461, 266, 371, 315);
    g.bezierCurveTo(419, 356, 412, 402, 471, 463);
    g.bezierCurveTo(347, 471, 297, 389, 251, 391);
    const grad = g.createLinearGradient(94, 408, 387, 34);
    for (const [x, v] of [
      [0, 154],
      [0.28, 205],
      [0.44, 169],
      [0.72, 218],
      [1, 192],
    ])
      grad.addColorStop(x, grey(v));
    g.fillStyle = grad;
    g.fill();
    g.save();
    g.clip();
    for (const [x, y] of [
      [58, 447],
      [18, 151],
      [258, 19],
      [489, 177],
      [458, 458],
    ]) {
      line(248, 388, x, y, 6, '#dfe0c8');
      for (let j = 2; j <= 9; j++) {
        const t = j / 10;
        const u = 248 + (x - 248) * t,
          v = 388 + (y - 388) * t;
        const s = j % 2 ? 1 : -1;
        line(
          u,
          v,
          u + (x - 248) * 0.17 + s * 0.23 * (388 - y),
          v + (y - 388) * 0.17 + s * 0.23 * (x - 248),
          2.7,
          '#c7c7ac',
        );
      }
    }
    for (let i = 0; i < 850; i++) oval(R(0, 512), R(0, 512), R(0.8, 2.4), R(0.8, 3), 0, 'rgba(42,40,18,.18)');
    g.restore();
  }
  function morningGlory() {
    const grad = g.createRadialGradient(256, 256, 8, 256, 256, 236);
    for (const [s, v] of [
      [0, 106],
      [0.22, 255],
      [0.38, 227],
      [0.56, 173],
      [0.82, 232],
      [1, 189],
    ])
      grad.addColorStop(s, grey(v));
    g.fillStyle = grad;
    g.beginPath();
    for (let i = 0; i < 240; i++) {
      const a = (i / 240) * arc;
      const r = 219 + 15 * Math.cos(5 * a) + R(-2, 2);
      g.lineTo(256 + r * Math.cos(a), 256 + r * Math.sin(a));
    }
    g.closePath();
    g.fill();
    for (let k = 0; k < 5; k++) {
      const a = (k * arc) / 5;
      for (let i = 0; i < 14; i++) {
        const aa = a + R(-0.12, 0.12);
        const l = R(167, 218) * (1 - Math.abs(aa - a) * 2.5);
        line(256, 256, 256 + Math.cos(aa) * l, 256 + Math.sin(aa) * l, 6, 'rgba(255,255,255,.32)');
      }
    }
    oval(256, 256, 17, 17, 0, '#e1d49a');
  }
  function grass() {
    for (let i = 0; i < 48; i++) {
      const side = i % 2 ? 1 : -1;
      const h = R(109, 460),
        swing = R(39, 225) * side;
      const base = 256 + R(-40, 42);
      g.fillStyle = grey(R(108, 235), R(-18, 10) | 0);
      g.beginPath();
      g.moveTo(base, 506);
      g.quadraticCurveTo(base + swing * 0.32, 506 - h, 256 + swing, 506 - h * R(0.64, 1));
      g.quadraticCurveTo(base + swing * 0.32 + side * 13, 506 - h, base + side * 14, 506);
      g.fill();
    }
  }
  g.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    g.save();
    g.translate((i % 4) * size, Math.floor(i / 4) * size);
    g.beginPath();
    g.rect(4, 4, 504, 504);
    g.clip();
    if (i === 2) morningGlory();
    else if (i === 6) climbingLeaf();
    else if (i < 4) pine(i);
    else if (i < 8) twig(i);
    else if (i < 12) blade(i);
    else if (i < 14) blossom(i);
    else if (i === 14) fern();
    else grass();
    g.restore();
  }
  return textures(g, atlas.width);
}

function textures(g, n) {
  const image = g.getImageData(0, 0, n, n);
  const pixels = new Uint8Array(image.data.buffer);
  const row = 4 * n;
  const temp = new Uint8Array(row);
  // Match Three's bottom-left UV origin without relying on GL transfer flags.
  for (let y = 0; y < n / 2; y++) {
    const start = y * row,
      end = (n - y - 1) * row;
    temp.set(pixels.subarray(start, start + row));
    pixels.copyWithin(start, end, end + row);
    pixels.set(temp, end);
  }
  // Tinted padding avoids black fringes when filtering small cutouts. The
  // height estimate is used only for fine midribs and the tips of the needles.
  const h = new Float32Array(n * n);
  for (let i = 0; i < pixels.length; i += 4) {
    h[i / 4] = ((pixels[i + 1] - 95) * pixels[i + 3]) / 255;
    if (pixels[i + 3] === 0) {
      pixels[i] = 173;
      pixels[i + 1] = 178;
      pixels[i + 2] = 168;
    }
  }
  const relief = new Uint8Array(n * n);
  for (let y = 0; y < n; y += 2)
    for (let x = 0; x < n; x += 2) {
      const a = y * n + x,
        i = y * n + x * 2;
      const px = x === 0 ? 0 : 1,
        py = y === 0 ? 0 : n;
      const dx = (h[a - px] - h[a + 1]) * 0.007;
      const dy = (h[a - py] - h[a + n]) * 0.007;
      const length = 127 / Math.sqrt(1 + dx * dx + dy * dy);
      relief[i] = 128 + dx * length;
      relief[i + 1] = 128 + dy * length;
      relief[i + 2] = 128 + length;
      relief[i + 3] = 255;
    }
  const map = new T.DataTexture(pixels, n, n);
  const normalMap = new T.DataTexture(relief, n / 2, n / 2);
  for (const t of [map, normalMap]) {
    t.generateMipmaps = true;
    t.minFilter = T.LinearMipmapLinearFilter;
    t.magFilter = T.LinearFilter;
    t.needsUpdate = true;
  }
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  map.name = 'Ameagari · hand-grown sprays';
  normalMap.name = 'Ameagari · leaf veins';
  return { map, normalMap };
}
