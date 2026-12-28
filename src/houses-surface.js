import * as T from 'three';

// All atlas paint is generated locally. The two large wall maps begin with the
// shared scans so their pits and weathering still agree with the normal maps.
function paint(width, height, render, repeat = false) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  render(g, width, height);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  if (repeat) texture.wrapS = texture.wrapT = T.RepeatWrapping;
  return texture;
}

const clamp = (x) => Math.min(1, Math.max(0, x));

// Remove the four mortar tracks in the scan. This model has physical 190 mm
// blocks, and leaving the scanned joints in place makes ghost courses.
function continuousScan(g, image, x, size, kind) {
  if (kind !== 'concrete') {
    g.drawImage(image, x, 0, size, size);
    return;
  }
  const rows = [
    [0, 100],
    [130, 359],
    [394, 611],
    [646, 853],
    [892, 1024],
  ];
  const columns = [
    [0, 214],
    [282, 721],
    [762, 1024],
  ];
  const rh = rows.reduce((a, [y, b]) => a + b - y, 0);
  const cw = columns.reduce((a, [u, b]) => a + b - u, 0);
  let dx = 0;
  for (const [u, b] of columns) {
    const width = b - u;
    let dy = 0;
    for (const [v, t] of rows) {
      const height = t - v;
      const sx = image.width / 1024,
        sy = image.height / 1024;
      const px = Math.round((dx / cw) * size),
        py = Math.round((dy / rh) * size);
      g.drawImage(
        image,
        u * sx,
        v * sy,
        width * sx,
        height * sy,
        x + px,
        py,
        Math.round(((dx + width) / cw) * size) - px,
        Math.round(((dy + height) / rh) * size) - py,
      );
      dy += height;
    }
    dx += width;
  }
}

// Rain runs off the coping, collects below sill edges, follows the pores down
// in narrow tracks. Ground splash and a lichen tide line weather the footing.
function weathered(kind, texture, rng) {
  const block = kind === 'concrete';
  return paint(
    2048,
    1024,
    (g, w, h) => {
      g.fillStyle = '#b7b7b7';
      g.fillRect(0, 0, w, h);
      const original = texture?.image;
      if (original?.width) {
        for (let x = 0; x < w; x += h) continuousScan(g, original, x, h, kind);
      }
      const buf = g.getImageData(0, 0, w, h);
      const a = buf.data;
      const noise = Float32Array.from({ length: 65536 }, rng);
      function n(x, y) {
        const i = x | 0,
          j = y | 0,
          u = x - i,
          v = y - j;
        const p = i & 255,
          q = (i + 1) & 255;
        const s = (j & 255) << 8,
          t = ((j + 1) & 255) << 8;
        return (
          (noise[p + s] * (1 - u) + noise[q + s] * u) * (1 - v) +
          (noise[p + t] * (1 - u) + noise[q + t] * u) * v
        );
      }
      const traces = Float32Array.from({ length: w }, (_, x) =>
        clamp(n(x * 0.011, 5) * 0.97 + n(x * 0.067, 69) * 0.75 + n(x * 0.3, 41) * 0.53 - 1.19),
      );
      for (let y = 0; y < h; y++) {
        const v = y / h;
        const fromTop = Math.exp(-4.3 * v);
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          const body =
            n(x * 0.007, y * 0.008) * 0.6 + n(x * 0.022, y * 0.025) * 0.31 + n(x * 0.1, y * 0.09) * 0.15;
          const fine = n(x * 0.43, y * 0.43);
          const grit = body + fine * 0.15;
          const run = traces[(x + Math.round(body * 5)) & (w - 1)];
          const length = (0.047 + 0.52 * run + 0.22 * body + n(x * 0.063, 3) * 0.153) * (block ? 1 : 0.78);
          const drips = run * clamp((length - v) * 4.3) * (0.34 + body * 0.934) * (1 - v * 0.71);
          const moss = block ? clamp((v + grit * 0.31 - 1.026) * 9.6) : 0;
          const grain = clamp((grit - 0.4) * 2.65);
          const flecks = (fine - 0.5) * (block ? 0.113 : 0.067);
          const damp =
            1 -
            drips * (block ? 0.344 : 0.185) -
            v ** 7 * (block ? 0.3 : 0.079) -
            fromTop * 0.12 -
            clamp(0.55 - body) * (block ? 0.42 : 0.35) -
            moss * 0.13 +
            flecks;
          const growth = moss * grain;
          a[i] *= damp - growth * 0.16;
          a[i + 1] *= damp - growth * 0.046;
          a[i + 2] *= damp - growth * 0.4;
        }
      }
      g.putImageData(buf, 0, 0);
      if (!block) return;
      // Fine impact pits and exposed aggregate, never a repeated decal per block.
      for (let i = 0; i < 12700; i++) {
        const x = rng() * w,
          y = rng() * h,
          diameter = 0.39 + rng() ** 4 * 2.7;
        g.fillStyle = 'rgba(50,41,33,.31)';
        g.fillRect(x, y, diameter, diameter * 0.74);
        if (diameter > 1.3) {
          g.fillStyle = 'rgba(231,223,210,.43)';
          g.fillRect(x + 0.41, y + diameter * 0.73, diameter, 0.72);
        }
      }
      for (let c = 0; c < 9; c++) {
        let x = rng() * w,
          y = h * (0.08 + rng() * 0.82);
        g.beginPath();
        g.moveTo(x, y);
        const dir = rng() > 0.5 ? 1 : -1;
        const steps = 8 + Math.floor(rng() * 27);
        for (let j = 0; j < steps; j++) {
          x += (rng() - 0.48) * 13 + dir * 2.7;
          y += (rng() - 0.19) * 10;
          g.lineTo(x, y);
        }
        g.strokeStyle = 'rgba(25,21,15,.36)';
        g.lineWidth = 0.55 + rng() * 0.87;
        g.stroke();
      }
    },
    true,
  );
}

// A layer of absorbed light seen through lace, paper and frosted glass. Vary
// the penumbra of plant, lamp and cabinet silhouettes with their depth.
function roomShadow(g, i, rng, w, h) {
  g.save();
  g.filter = 'blur(3px)';
  g.fillStyle = g.strokeStyle = 'rgba(25,19,17,.64)';
  if ([0, 2, 4, 7, 9, 13].includes(i)) {
    const side = i % 4 === 0 ? -1 : 1;
    g.save();
    if (side < 0) {
      g.translate(w, 0);
      g.scale(-1, 1);
    }
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(w * 0.265, 0);
    g.bezierCurveTo(w * 0.234, h * 0.16, w * 0.13, h * 0.59, w * 0.074, h * 0.712);
    g.lineTo(w * 0.148, h + 5);
    g.lineTo(-5, h + 5);
    g.closePath();
    g.fillStyle = 'rgba(55,31,20,.43)';
    g.fill();
    g.restore();
  }
  if (i === 2 || i === 4 || i === 7) {
    const x = (i === 4 ? 0.65 : 0.327) * w;
    g.fillStyle = '#594030';
    g.fillRect(x - 1, -3, 3, 39);
    g.beginPath();
    g.ellipse(x, 43, 9, 14, 0, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(x - 43, 65);
    g.quadraticCurveTo(x - 23, 34, x, 34);
    g.quadraticCurveTo(x + 23, 34, x + 43, 65);
    g.closePath();
    g.fill();
    const halo = g.createRadialGradient(x, 73, 3, x, 73, 69);
    halo.addColorStop(0, 'rgba(255,244,198,.88)');
    halo.addColorStop(1, 'rgba(250,198,105,0)');
    g.fillStyle = halo;
    g.fillRect(x - 73, 63, 146, 96);
  }
  if ([0, 3, 4, 8].includes(i)) {
    const x = w * (i === 0 ? 0.218 : 0.795),
      base = h * 0.95;
    g.fillStyle = 'rgba(37,23,17,.78)';
    g.fillRect(0, base, w, h);
    g.beginPath();
    g.moveTo(x - 21, base);
    g.lineTo(x - 29, base - 45);
    g.lineTo(x + 29, base - 45);
    g.lineTo(x + 21, base);
    g.fill();
    g.fillRect(x - 33, base - 49, 66, 8);
    g.strokeStyle = 'rgba(28,19,14,.62)';
    for (let j = 0; j < 7; j++) {
      const direction = rng() - 0.5;
      const dx = direction * 158,
        dy = -43 - rng() * 85;
      const y = base - 44;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + dx * 0.38, y + dy * 0.852, x + dx, y + dy);
      g.lineWidth = 2 + rng() * 1.7;
      g.stroke();
      for (let k = 0; k < 8; k++) {
        const t = 0.24 + rng() * 0.76;
        const ex = x + dx * t,
          ey = y + dy * t * (1.71 - 0.71 * t);
        const sign = k % 2 ? 1 : -1;
        g.beginPath();
        g.ellipse(ex + sign * 7, ey - 6, 5 + rng() * 4, 7 + rng() * 15, sign * 0.91, 0, Math.PI * 2);
        g.fill();
      }
    }
  }
  if (i === 2) {
    // A potted branch behind the paper screen. Leave the pendant and
    // upper half of the room unobscured, with the far stems out of focus.
    g.save();
    g.filter = 'blur(3.4px)';
    g.fillStyle = 'rgba(49,32,23,.57)';
    g.strokeStyle = 'rgba(34,23,17,.54)';
    const stem = w * 0.704;
    g.fillRect(stem - 25, h * 0.81, 48, 54);
    g.fillRect(stem - 30, h * 0.795, 58, 8);
    for (const [dx, dy] of [
      [-64, -56],
      [49, -113],
      [-31, -94],
      [23, -67],
      [88, -62],
    ]) {
      const top = h * 0.8;
      g.lineWidth = 3.3;
      g.beginPath();
      g.moveTo(stem, top);
      g.quadraticCurveTo(stem + dx * 0.29, top + dy * 0.84, stem + dx, top + dy);
      g.stroke();
      for (let j = 0; j < 8; j++) {
        const t = 0.19 + 0.107 * j,
          orient = j % 2 ? 1 : -1;
        const x = stem + dx * (t * t + 0.58 * t * (1 - t)),
          y = top + dy * (t * t + 1.68 * t * (1 - t));
        g.beginPath();
        g.ellipse(x + orient * 8, y - 5, 4 + j * 0.29, 11 + 5 * Math.sin(j), orient * 0.99, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }
  if (i === 3 || i === 6 || i === 11) {
    g.filter = 'blur(5px)';
    g.fillStyle = 'rgba(37,22,14,.54)';
    g.fillRect(0, h * 0.12, w * 0.223, h * 0.92);
    for (let t = 0; t < 3; t++) {
      g.fillRect(w * 0.217, h * (0.279 + t * 0.213), w * 0.238, 8);
      for (let j = 0; j < 7; j++) {
        const size = 12 + rng() * 29;
        g.fillRect(w * 0.225 + j * 15, h * (0.279 + t * 0.213) - size, 12, size);
      }
    }
  }
  g.restore();
}

function paneTextures(rng) {
  return paint(2048, 1024, (g, w, h) => {
    const lamps = [
      ['#ffe2a2', '#f4ac61', '#8b5136'],
      ['#ffda9d', '#d8965a', '#704733'],
      ['#ffdaad', '#d88c55', '#773927'],
      ['#ffecc5', '#efcc99', '#815f4c'],
      ['#e3cfad', '#bf8d63', '#805744'],
      ['#fab776', '#ea9450', '#572c19'],
      ['#f5dab5', '#cfb794', '#777367'],
      ['#efd7b3', '#9e7246', '#584430'],
    ];
    // The top half of this 4 x 4 atlas is lit. Bottom rows are blue glass.
    const cw = w / 4,
      ch = h / 4;
    for (let i = 0; i < 16; i++) {
      g.save();
      g.translate(cw * (i % 4), Math.floor(i / 4) * ch);
      g.beginPath();
      g.rect(0, 0, cw, ch);
      g.clip();
      const colors =
        lamps[i] ||
        [
          ['#304459', '#17232e', '#10151c'],
          ['#28323f', '#1d252a', '#0d141b'],
          ['#283a47', '#151f27', '#121921'],
          ['#363038', '#1d2529', '#0d141b'],
        ][i % 4];
      const grad = g.createRadialGradient(
        cw * (0.22 + rng() * 0.55),
        ch * 0.15,
        0,
        cw * 0.5,
        ch * 0.1,
        cw * 0.68,
      );
      grad.addColorStop(0, colors[0]);
      grad.addColorStop(0.52, colors[1]);
      grad.addColorStop(1, colors[2]);
      g.fillStyle = grad;
      g.fillRect(0, 0, cw, ch);
      roomShadow(g, i, rng, cw, ch);
      if ([0, 1, 3, 7, 10, 11, 14].includes(i)) {
        // Pleated lace curtain. Fold pitch and direction change along the rail.
        for (let x = 0; x < cw; x++) {
          const fold = x * 0.225 + Math.sin(x * 0.038) * 1.8;
          const val = (0.5 + 0.5 * Math.cos(fold)) ** 2.5;
          g.fillStyle = `rgba(36,24,21,${val * 0.35 + 0.025 * rng()})`;
          g.beginPath();
          g.moveTo(x, 0);
          g.lineTo(x + 1.5, 0);
          const drift = (x / cw - 0.5) * 8 + Math.sin(x * 0.009) * 4;
          g.lineTo(x + 1.5 + drift, ch);
          g.lineTo(x + drift, ch);
          g.fill();
        }
        g.fillStyle = 'rgba(48,22,12,.21)';
        g.fillRect(0, ch * 0.83, cw, 2);
        g.fillRect(0, ch * 0.89, cw, 1);
      }
      if ([3, 5, 9, 13].includes(i)) {
        for (let y = 0; y < ch; y += 8) {
          g.fillStyle = 'rgba(26,22,17,.32)';
          g.fillRect(0, y, cw, 2);
          g.fillStyle = 'rgba(255,244,190,.05)';
          g.fillRect(0, y + 2, cw, 1);
        }
      }
      if (i === 1 || i === 2 || i === 5 || i === 12) {
        // Soft silhouettes behind the paper or frosted glass. Nothing is
        // sampled from the user's machine or a real household.
        g.filter = 'blur(6px)';
        g.fillStyle = 'rgba(42,25,19,.69)';
        const base = (i === 5 ? 0.63 : 0.8) * ch;
        g.fillRect(-10, base, cw * 0.6, ch - base + 8);
        for (let j = 0; j < 8; j++) {
          const ht = (0.06 + rng() * 0.19) * ch;
          g.fillRect((0.04 + rng() * 0.29) * cw, base - ht, 8 + rng() * 28, ht);
        }
        g.beginPath();
        g.moveTo(cw * 0.41, base);
        g.lineTo(cw * 0.395, base - 34);
        g.lineTo(cw * 0.48, base - 34);
        g.lineTo(cw * 0.465, base);
        g.fill();
        for (let j = 0; j < 13; j++) {
          g.beginPath();
          const t = (rng() - 0.5) * 2.37;
          g.ellipse(
            cw * 0.435 + Math.sin(t) * 28,
            base - 32 - Math.cos(t) * 26,
            5,
            23 + rng() * 11,
            t,
            0,
            Math.PI * 2,
          );
          g.fill();
        }
        g.filter = 'none';
      }
      const top = g.createLinearGradient(0, 0, 0, ch);
      top.addColorStop(0, 'rgba(24,16,15,.53)');
      top.addColorStop(0.14, 'rgba(24,16,15,0)');
      top.addColorStop(0.73, 'rgba(24,16,15,0)');
      top.addColorStop(1, 'rgba(12,9,8,.53)');
      g.fillStyle = top;
      g.fillRect(0, 0, cw, ch);
      g.restore();
    }
    const buf = g.getImageData(0, 0, w, h);
    for (let i = 0; i < buf.data.length; i += 4) {
      const grain = (rng() - 0.5) * 7;
      for (let k = 0; k < 3; k++) buf.data[i + k] += grain;
    }
    g.putImageData(buf, 0, 0);
  });
}

const surnames = [
  '石川',
  '田中',
  '松本',
  '坂井',
  '小林',
  '池田',
  '野口',
  '渡辺',
  '森',
  '山口',
  '清水',
  '青木',
  '佐藤',
  '斎藤',
  '高橋',
  '木村',
  '岡本',
  '林',
  '吉田',
  '川口',
  '中村',
  '三浦',
];
const jp = '"Yu Gothic","Hiragino Kaku Gothic ProN","MS Gothic",sans-serif';

function porcelain(rng) {
  // Eight by eight atlas, 256 px per cell. Use UV insets to prevent mip bleed.
  return paint(2048, 2048, (g, w, h) => {
    for (let i = 0; i < 64; i++) {
      g.save();
      g.translate((i % 8) * 256, Math.floor(i / 8) * 256);
      g.beginPath();
      g.rect(0, 0, 256, 256);
      g.clip();
      g.textBaseline = 'middle';
      g.textAlign = 'center';
      if (i < 22) {
        const light = i % 3 !== 1;
        g.fillStyle = light ? '#e1d9be' : '#383836';
        g.fillRect(0, 0, 256, 256);
        g.fillStyle = light ? '#1e1c19' : '#dbdacd';
        g.font = '600 98px "Yu Mincho","MS Mincho",serif';
        const s = surnames[i];
        if (s.length === 1) g.fillText(s, 128, 132);
        else {
          g.fillText(s[0], 128, 79);
          g.fillText(s[1], 128, 182);
        }
      } else if (i < 44) {
        const id = i - 22;
        g.fillStyle = ['#155468', '#1a5063', '#106059', '#25556d'][id % 4];
        g.fillRect(0, 0, 256, 256);
        g.fillStyle = g.strokeStyle = '#e7e9db';
        g.lineWidth = 3.5;
        g.strokeRect(12, 12, 232, 232);
        g.font = `bold 37px ${jp}`;
        g.fillText('若葉二丁目', 128, 60, 208);
        g.font = '700 91px Arial,sans-serif';
        g.fillText(`${(id % 11) + 4}−${id < 11 ? 5 : 6}`, 128, 157, 196);
        g.font = '400 14px Arial,sans-serif';
        g.fillText('W A K A B A   2', 128, 221);
      } else if (i === 44) {
        g.fillStyle = '#bcbcba';
        g.fillRect(0, 0, 256, 256);
        g.fillStyle = '#222526';
        g.fillRect(20, 8, 216, 122);
        for (let j = 0; j < 3; j++) {
          g.fillStyle = ['#646666', '#0b0d0e', '#344352'][j];
          g.beginPath();
          g.arc(128, 68, [47, 41, 21][j], 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = '#bcdfdf';
        g.beginPath();
        g.arc(116, 56, 5, 0, Math.PI * 2);
        g.fill();
        for (let y = 144; y < 181; y += 7)
          for (let x = 38; x < 222; x += 7) {
            g.fillStyle = '#222';
            g.fillRect(x, y, 4, 3);
          }
        g.fillStyle = '#484846';
        g.fillRect(55, 195, 146, 50);
        g.fillStyle = '#e5e3d8';
        g.font = `400 28px ${jp}`;
        g.fillText('呼出', 128, 221);
      } else if (i === 45) {
        // Dog registration plate.
        g.fillStyle = '#f0eddd';
        g.fillRect(0, 0, 256, 256);
        g.fillStyle = '#184956';
        g.font = `bold 154px ${jp}`;
        g.fillText('犬', 128, 138);
      } else if (i === 46) {
        g.fillStyle = '#8c2520';
        g.fillRect(0, 0, 256, 256);
        g.fillStyle = '#f6d8b8';
        g.font = `600 160px ${jp}`;
        g.fillText('〒', 128, 131);
      } else if (i === 47) {
        g.fillStyle = '#c9c4aa';
        g.fillRect(0, 0, 256, 256);
        g.fillStyle = '#3b3e40';
        g.fillRect(12, 18, 231, 51);
        g.fillStyle = '#d5ccaa';
        g.font = `bold 38px ${jp}`;
        g.fillText('室外機', 127, 46);
        for (let y = 82; y < 226; y += 10) {
          g.fillStyle = '#5e5e5e';
          g.fillRect(15, y, 100 + rng() * 125, 3);
        }
      } else if (i === 48 || i === 49) {
        g.fillStyle = i === 48 ? '#c4c0af' : '#a9aca5';
        g.fillRect(0, 0, 256, 256);
        const grad = g.createRadialGradient(122, 127, 4, 128, 128, 122);
        grad.addColorStop(0, '#2d3232');
        grad.addColorStop(0.96, '#141718');
        grad.addColorStop(1, '#646362');
        g.fillStyle = grad;
        g.beginPath();
        g.arc(128, 128, 119, 0, Math.PI * 2);
        g.fill();
        g.translate(128, 128);
        g.fillStyle = '#404747';
        for (let k = 0; k < 3; k++) {
          g.beginPath();
          g.moveTo(15, 8);
          g.bezierCurveTo(120, -8, 122, 103, 34, 98);
          g.quadraticCurveTo(35, 59, -8, 19);
          g.fill();
          g.rotate((Math.PI * 2) / 3);
        }
        g.fillStyle = '#626559';
        g.beginPath();
        g.arc(0, 0, 30, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = i === 48 ? '#c5c6b7' : '#9a9c95';
        g.lineWidth = 1.6;
        for (let r = 9; r < 120; r += 6) {
          g.beginPath();
          g.arc(0, 0, r, 0, Math.PI * 2);
          g.stroke();
        }
        g.lineWidth = 2.2;
        for (let k = 0; k < 16; k++) {
          g.rotate(Math.PI / 8);
          g.beginPath();
          g.moveTo(12, 0);
          g.lineTo(120, 0);
          g.stroke();
        }
      } else if (i === 51 || i === 52) {
        g.fillStyle = i === 51 ? '#c5c2ae' : '#3e5b55';
        g.fillRect(0, 0, 256, 256);
        g.fillStyle = i === 51 ? '#595954' : '#e9dfc6';
        g.font = `bold 124px ${jp}`;
        g.fillText(i === 51 ? '郵便' : 'POST', 128, 128, 221);
      } else {
        g.fillStyle = '#aaa9a1';
        g.fillRect(0, 0, 256, 256);
        g.fillStyle = '#45423d';
        for (let j = 12; j < 255; j += 13) g.fillRect(0, j, 256, 6);
      }
      g.restore();
    }
    const b = g.getImageData(0, 0, w, h);
    for (let i = 0; i < b.data.length; i += 4) {
      const v = (rng() - 0.56) * 18;
      b.data[i] += v;
      b.data[i + 1] += v;
      b.data[i + 2] += v;
    }
    g.putImageData(b, 0, 0);
  });
}

function firedTiles(rng) {
  return paint(
    512,
    512,
    (g, w, h) => {
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++) {
          const v = Math.floor(212 + rng() * 36);
          const grad = g.createLinearGradient(0, j * 128, 0, (j + 1) * 128);
          grad.addColorStop(0, '#68666a');
          grad.addColorStop(0.062, '#9b999e');
          grad.addColorStop(0.225, `rgb(${v},${v},${v})`);
          grad.addColorStop(0.967, `rgb(${v},${v},${v})`);
          grad.addColorStop(1, '#f2eeee');
          g.fillStyle = grad;
          g.fillRect(i * 128, j * 128, 128, 128);
        }
      const b = g.getImageData(0, 0, w, h);
      for (let i = 0; i < b.data.length; i += 4) {
        const v = (rng() - 0.56) * 16;
        b.data[i] += v;
        b.data[i + 1] += v;
        b.data[i + 2] += v;
      }
      g.putImageData(b, 0, 0);
    },
    true,
  );
}

function lampGlass(rng) {
  return paint(128, 128, (g, w, h) => {
    const light = g.createRadialGradient(w * 0.49, h * 0.46, 0, w * 0.5, h * 0.5, w * 0.66);
    light.addColorStop(0, '#fff6dc');
    light.addColorStop(0.55, '#eed2a9');
    light.addColorStop(0.77, '#cea877');
    light.addColorStop(1, '#94673f');
    g.fillStyle = light;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1900; i++) {
      g.fillStyle = rng() > 0.5 ? 'rgba(234,197,122,.14)' : 'rgba(119,87,51,.12)';
      g.fillRect(rng() * w, rng() * h, 0.75, 1.3);
    }
  });
}

export function houseFinishes(ctx) {
  const rng = ctx.rng(4726);
  const materials = {};
  function define(name, roughness, metalness, extra = {}) {
    materials[name] = new T.MeshStandardMaterial({
      name: `house-${name}`,
      vertexColors: true,
      roughness,
      metalness,
      ...extra,
    });
  }
  for (const kind of ['concrete', 'plaster', 'wood']) {
    const source = ctx.tex(kind);
    const map = kind === 'wood' ? source : weathered(kind, source, rng) || source;
    const original = ctx.normal(kind);
    let normal = original;
    if (kind === 'plaster' && original?.isTexture) normal = original.clone();
    if (kind === 'concrete' && original?.image?.width) {
      normal = paint(1024, 1024, (g, w) => continuousScan(g, original.image, 0, w, kind), true) || original;
      if (normal !== original) normal.colorSpace = T.NoColorSpace;
    }
    if (normal && normal !== original) {
      normal.repeat.set(2, 1);
      normal.needsUpdate = true;
    }
    const scale = kind === 'wood' ? 0.38 : kind === 'plaster' ? 0.57 : 0.81;
    define(kind, kind === 'wood' ? 0.72 : 0.87, 0, {
      map,
      normalMap: normal,
      normalScale: new T.Vector2(scale, scale),
    });
  }
  define('ceramic', 0.29, 0.17, { map: firedTiles(rng) });
  define('enamel', 0.53, 0.18, { map: porcelain(rng) });
  define('paint', 0.58, 0.075);
  define('metal', 0.34, 0.53);
  const panes = paneTextures(rng);
  define('glass', 0.193, 0.17, {
    map: panes,
    emissiveMap: panes,
    emissive: 0xffffff,
    emissiveIntensity: 0.97,
    envMapIntensity: 0.65,
  });
  const frosted = lampGlass(rng);
  define('lamp', 0.48, 0.08, {
    map: frosted,
    emissiveMap: frosted,
    emissive: 0xffc489,
    emissiveIntensity: 5.7,
  });
  return materials;
}
