import * as T from 'three';

class Grid {
  constructor(ctx) {
    this.ctx = ctx;
    this.vertices = [];
    this.colors = [];
    this.st = [];
    this.faces = [];
  }
  vertex(x, y, s, c, k, u, v) {
    this.vertices.push(this.ctx.lane(s) + x, y, -s);
    this.colors.push(c.r * k, c.g * k, c.b * k);
    this.st.push(u, v);
  }
  top(x0, x1, s0, s1, y, c, k = 1) {
    const j = this.vertices.length / 3;
    this.vertex(x0, y, s0, c, k, x0, s0);
    this.vertex(x1, y, s0, c, k, x1, s0);
    this.vertex(x1, y, s1, c, k, x1, s1);
    this.vertex(x0, y, s1, c, k, x0, s1);
    this.faces.push(j, j + 1, j + 2, j, j + 2, j + 3);
  }
  // Slab faces follow the exact same stations as the top triangles.
  // Looking across a lower channel lip should reveal concrete below
  // the apron, even from a grazing angle.
  edge(x, s0, s1, base, y, c) {
    const j = this.vertices.length / 3;
    const [a, b] = x < 0 ? [s0, s1] : [s1, s0];
    this.vertex(x, base, a, c, 0.31, a, base);
    this.vertex(x, base, b, c, 0.31, b, base);
    this.vertex(x, y, b, c, 0.61, b, y);
    this.vertex(x, y, a, c, 0.61, a, y);
    this.faces.push(j, j + 1, j + 2, j, j + 2, j + 3);
  }
  block(x, s, wide, long, base, y, color, bevel = 0) {
    const c = color.isColor ? color : new T.Color(color);
    const xa = x - wide * 0.5,
      xb = x + wide * 0.5,
      sa = s - long * 0.5,
      sb = s + long * 0.5;
    this.top(xa + bevel, xb - bevel, sa + bevel, sb - bevel, y, c);
    const ring = (q) => [
      [xa + q, sa + q],
      [xb - q, sa + q],
      [xb - q, sb - q],
      [xa + q, sb - q],
    ];
    const outer = ring(0),
      inner = ring(bevel);
    for (let i = 0; i < 4; i++) {
      const n = (i + 1) % 4,
        [x0, s0] = outer[i],
        [x1, s1] = outer[n];
      const j = this.vertices.length / 3;
      this.vertex(x0, base, s0, c, 0.39, x0 + s0, base);
      this.vertex(x1, base, s1, c, 0.39, x1 + s1, base);
      this.vertex(x1, y - bevel, s1, c, 0.76, x1 + s1, y - bevel);
      this.vertex(x0, y - bevel, s0, c, 0.76, x0 + s0, y - bevel);
      this.faces.push(j, j + 1, j + 2, j, j + 2, j + 3);
      if (!bevel) continue;
      this.vertex(x0, y - bevel, s0, c, 0.78, x0 + s0, 0);
      this.vertex(x1, y - bevel, s1, c, 0.78, x1 + s1, 0);
      this.vertex(inner[n][0], y, inner[n][1], c, 1.08, x1 + s1, bevel);
      this.vertex(inner[i][0], y, inner[i][1], c, 1.08, x0 + s0, bevel);
      this.faces.push(j + 4, j + 5, j + 6, j + 4, j + 6, j + 7);
    }
  }
  add(name, params) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.vertices, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(this.st, 2));
    g.setIndex(this.faces);
    g.computeVertexNormals();
    const m = new T.MeshStandardMaterial({ name, vertexColors: true, ...params });
    const mesh = new T.Mesh(g, m);
    mesh.name = name;
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    this.ctx.scene.add(mesh);
    return mesh;
  }
}
function ironCast(ctx) {
  const c = document.createElement('canvas');
  c.width = c.height = 768;
  const g = c.getContext('2d');
  g.translate(384, 384);
  g.fillStyle = '#414341';
  g.fillRect(-384, -384, 768, 768);
  function circle(x, y, r, stroke, w = 1, fill = '') {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.strokeStyle = stroke;
    g.lineWidth = w;
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    g.stroke();
  }
  circle(0, 0, 364, '#a39888', 14);
  circle(0, 0, 329, '#191a1d', 8);
  circle(0, 0, 299, '#9b9f9e', 10);
  for (let i = 0; i < 54; i++) {
    g.rotate((Math.PI * 2) / 54);
    g.fillStyle = '#6b6b62';
    g.fillRect(312, -8, 26, 16);
    if (i % 9 === 1) circle(324, 0, 10, '#9d9685', 3, '#151616');
  }
  for (let j = 0; j < 5; j++) {
    const n = 10 + 6 * j;
    g.save();
    for (let i = 0; i < n; i++) {
      g.rotate((Math.PI * 2) / n);
      const x = 88 + j * 44;
      g.beginPath();
      g.moveTo(x - 15, 0);
      g.lineTo(x, -15);
      g.lineTo(x + 15, 0);
      g.lineTo(x, 15);
      g.closePath();
      g.lineWidth = 7;
      g.strokeStyle = i % 3 ? '#a1a094' : '#959286';
      g.stroke();
    }
    g.restore();
  }
  circle(0, 0, 64, '#a0a094', 11, '#484a4b');
  for (let i = 0; i < 5; i++) {
    g.rotate((Math.PI * 2) / 5);
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(-40, -39, 0, -52);
    g.quadraticCurveTo(40, -39, 0, 0);
    g.fillStyle = '#afa996';
    g.fill();
  }
  circle(0, 0, 9, '#272923', 3, '#817970');
  for (const x of [-219, 219]) {
    g.fillStyle = '#202326';
    g.fillRect(x - 23, -36, 46, 72);
    g.fillStyle = '#827c75';
    g.fillRect(x - 20, -7, 40, 14);
  }
  const pixels = g.getImageData(0, 0, 768, 768);
  const a = pixels.data,
    r = ctx.rng(7512);
  for (let i = 0; i < a.length; i += 4) {
    const d = (r() + r() - 1) * 40;
    a[i] += d;
    a[i + 1] += d;
    a[i + 2] += d;
  }
  g.putImageData(pixels, 0, 0);
  const map = new T.CanvasTexture(c);
  map.anisotropy = 12;
  map.colorSpace = T.SRGBColorSpace;
  const bump = map.clone();
  bump.colorSpace = T.NoColorSpace;
  const cast = new T.MeshStandardMaterial({
    map,
    metalness: 0.63,
    roughness: 0.335,
    bumpMap: bump,
    bumpScale: 0.00195,
  });
  const dark = new T.MeshStandardMaterial({ color: 0x252627, roughness: 0.45, metalness: 0.34 });
  const rim = new T.MeshStandardMaterial({ color: 0x70695e, roughness: 0.28, metalness: 0.71 });
  const cap = new T.CircleGeometry(1, 72),
    ring = new T.RingGeometry(0.908, 0.942, 72);
  for (const [s, x, r0] of [
    [3.06, -0.872, 0.318],
    [12.68, 1.47, 0.128],
    [17.74, 0.44, 0.319],
    [25.04, -1.47, 0.132],
    [33.5, -0.51, 0.328],
    [44.6, 0.81, 0.314],
    [-4.34, 0.66, 0.314],
    [53.3, 0.52, 0.314],
  ]) {
    const base = ctx.group(s, x);
    base.rotation.y += r() * 2;
    for (const [geometry, mat, y, size] of [
      [cap, dark, 0.002, 1],
      [ring, rim, 0.004, 1],
      [cap, cast, 0.005, 0.893],
    ]) {
      const o = new T.Mesh(geometry, mat);
      o.rotation.x = -Math.PI * 0.5;
      o.scale.setScalar(size * r0);
      o.position.y = y;
      o.receiveShadow = true;
      o.name = 'Wakaba · inspection cover';
      o.userData.excludeGI = true;
      base.add(o);
    }
  }
}
function leafFall(ctx) {
  const r = ctx.rng(191607);
  const drift = new Grid(ctx),
    pebbles = new Grid(ctx);
  const colors = [0x67512d, 0x6f663a, 0x998945, 0x8c512e, 0x62551e, 0xba8d56, 0x736534, 0x315330];
  for (let i = 0; i < 970; i++) {
    const side = r() > 0.5 ? 1 : -1;
    const s = -16 + r() * 76;
    const x = side * (r() < 0.86 ? 1.84 - r() ** 3 * 0.49 : r() * 1.75);
    if (i % 3 === 0) {
      const c = new T.Color(colors[i % colors.length]);
      const len = 0.022 + r() * 0.053;
      const w = len * (0.12 + r() * 0.165);
      const angle = r() * 6.28,
        ca = Math.cos(angle),
        sa = Math.sin(angle);
      const j = drift.vertices.length / 3;
      for (let k = 0; k < 5; k++)
        for (let d = -1; d <= 1; d++) {
          const along = (k / 4 - 0.5) * len;
          const across = d * w * (0.047 + Math.sin((k / 4) * Math.PI));
          const y = 0.0012 + Math.abs(d) * 0.002 + Math.abs(k - 2) ** 2 * r() * 0.0015;
          drift.vertex(
            x + ca * along - sa * across,
            y,
            s + sa * along + ca * across,
            c,
            d === 0 ? 1.23 : 0.82,
            k * 0.015,
            d * 0.013,
          );
          if (k > 0 && d > -1) {
            const q = j + k * 3 + d + 1;
            drift.faces.push(q - 4, q - 1, q, q - 4, q, q - 3);
          }
        }
    } else {
      const k = 0.0019 + r() ** 3 * 0.012;
      pebbles.block(
        x,
        s,
        k * 1.6,
        k * 1.18,
        0,
        k * 0.46,
        new T.Color(0x65625b).multiplyScalar(0.41 + r()),
        k * 0.16,
      );
    }
  }
  drift.add('Washed leaves', {
    side: T.DoubleSide,
    roughness: 0.296,
    normalMap: ctx.normal('wood'),
  }).userData.excludeGI = true;
  pebbles.add('Kerb aggregate', { roughness: 0.68 }).userData.excludeGI = true;
}
export function buildChannels(ctx) {
  let grates = 0;
  const paving = new Grid(ctx),
    iron = new Grid(ctx),
    drain = new Grid(ctx),
    apron = new Grid(ctx);
  const r = ctx.rng(455);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 160; j++) {
      const s = -24.0 + (j + 0.5) * 0.6;
      const edge = side * 2.01;
      const cast = new T.Color(0x817e78).multiplyScalar(0.7 + r() * 0.39);
      const cap = new T.Color(0xaaa69a).multiplyScalar(0.69 + r() * 0.41);
      // Slab, both cheeks and the invert of a type-U rain channel.
      const tone = new T.Color(0x77756b).multiplyScalar(0.52 + r() * 0.32);
      for (let q = 0; q < 2; q++) {
        const s0 = s - 0.3 + q * 0.3;
        apron.top(side > 0 ? 2.16 : -12, side > 0 ? 12 : -2.16, s0, s0 + 0.3, -0.003, tone);
        apron.edge(side * 2.16, s0, s0 + 0.3, -0.048, -0.003, tone);
        // Recessed bedding under both construction joints. Slab, channel
        // and asphalt sample the bend at different intervals.
        for (const x of [side * 1.86, side * 2.16]) {
          apron.top(x - 0.032, x + 0.032, s0, s0 + 0.3, -0.026, tone, 0.32);
        }
      }
      paving.block(edge, s, 0.302, 0.6, -0.22, -0.155, 0x252929);
      for (const sign of [-1, 1]) {
        paving.block(edge + 0.126 * sign, s, 0.049, 0.598, -0.155, -0.007, cast, 0.0038);
      }
      drain.top(edge - 0.102, edge + 0.102, s - 0.3, s + 0.3, -0.086, new T.Color(0x151c1e));
      const grate = (j + (side > 0 ? 6 : 1)) % 9 === 0 || r() < 0.045;
      if (grate) {
        grates++;
        for (const x of [-0.099, 0.099]) iron.block(edge + x, s, 0.016, 0.594, -0.046, -0.002, 0x57534c, 0.002);
        for (const x of [-0.049, 0.049]) iron.block(edge + x, s, 0.011, 0.59, -0.043, -0.014, 0x373534);
        for (let l = 0; l < 21; l++) {
          const length = 0.585 / 21;
          iron.block(edge, s - 0.29 + length * (l + 0.5), 0.193, 0.009, -0.038, -0.003, 0x68665e, 0.0016);
        }
      } else {
        const height = -0.001 + r() * 0.003;
        // Two L-shaped lifting recesses leave a real open slot between covers.
        paving.block(edge, s, 0.207, 0.551, -0.047, height, cap, 0.005);
        for (const z of [-1, 1])
          for (const x of [-1, 1]) {
            paving.block(edge + x * 0.069, s + z * 0.285, 0.067, 0.022, -0.041, height - 0.0004, cap, 0.0019);
          }
      }
    }
  }
  const mortar = {
    map: ctx.tex('concrete'),
    normalMap: ctx.normal('concrete'),
    normalScale: new T.Vector2(0.97, 0.97),
    roughness: 0.665,
  };
  paving.add('U-drain · precast cheeks, covers and bed', mortar);
  apron.add('Garden aprons', { ...mortar, roughness: 0.79 });
  iron.add('Drain grilles', { map: ctx.tex('metal'), roughness: 0.33, metalness: 0.61 });
  drain.add('Drain water', { roughness: 0.127, metalness: 0.32 });
  return { covered: 320 - grates, grates };
}

export function buildCurbs(ctx) {
  const sections = buildChannels(ctx);
  ironCast(ctx);
  leafFall(ctx);
  return sections;
}
