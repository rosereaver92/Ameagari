import { Batch, House, tint, tileUV } from './houses-mesh.js';
import { houseFinishes } from './houses-surface.js';
import { roof, canopy } from './houses-roof.js';
import { boundary } from './houses-wall.js';
import { opening, entranceLight, balcony, guard, sudare } from './houses-windows.js';
import { services, aerial, wallCondenser } from './houses-service.js';
import { doorstep, windBell } from './houses-life.js';

// The row is authored by frontage, then refined with a seeded sequence.
// Columns: eaves, ridge direction, siding, porch, upper rail, lights from
// entrance to living room and two upstairs bays (1 = occupied).
const row = [
  [5.59, 'side', 'sugi', 'tile', 'rail', '0101'],
  [5.95, 'hip', 'render', 'steel', 'balcony', '1010'],
  [5.51, 'side', 'beam', 'long', 'rail', '1110'],
  [5.86, 'front', 'sugi', 'long', 'none', '1101'],
  [6.24, 'hip', 'render', 'steel', 'balcony', '0101'],
  [5.68, 'front', 'timber', 'tile', 'rail', '1000'],
  [5.49, 'side', 'beam', 'long', 'none', '0110'],
  [6.09, 'side', 'render', 'steel', 'balcony', '1011'],
  [5.81, 'hip', 'sugi', 'tile', 'rail', '0100'],
  [5.53, 'front', 'beam', 'tile', 'none', '1101'],
  [5.71, 'side', 'timber', 'long', 'rail', '0110'],
  [6.07, 'hip', 'render', 'steel', 'balcony', '1010'],
  [5.48, 'side', 'beam', 'long', 'none', '0101'],
  [5.75, 'front', 'timber', 'tile', 'rail', '1100'],
  [6.14, 'side', 'render', 'steel', 'balcony', '1011'],
  [5.51, 'hip', 'sugi', 'long', 'rail', '0100'],
  [5.73, 'side', 'beam', 'tile', 'none', '1110'],
  [5.97, 'front', 'sugi', 'tile', 'balcony', '1001'],
  [5.36, 'side', 'timber', 'long', 'rail', '0110'],
  [5.82, 'hip', 'render', 'steel', 'none', '1001'],
  [5.47, 'front', 'beam', 'long', 'rail', '0110'],
  [6.13, 'side', 'render', 'tile', 'balcony', '1101'],
];
const plaster = [0xd9cfb8, 0xc0c1ba, 0xf0dfc8, 0xd3c2a8, 0xe2dbca, 0xd3d0c7, 0xb6b9b2];
const timber = [0x87634d, 0x77523e, 0x785442, 0x76513a, 0x624a3d, 0x8e694e];
const slate = [0x5b6269, 0x697077, 0x535c65, 0x616268, 0x586371, 0x6a6560, 0x515254];
const metal = [0x5f5c55, 0x878884, 0x535356, 0x625e55, 0x494647];
const stone = 0xbcb8ae;

function sideWindows(p, width, depth, floor, frame) {
  for (const s of [-1, 1]) {
    const x0 = s * (width * 0.5 + 0.013);
    for (let j = 0; j < 2; j++) {
      const z = -(0.185 + j * 0.281) * depth;
      const y = floor + 1.385;
      const w = j === 0 ? 1.27 : 0.785;
      const h = j === 0 ? 1.076 : 0.682;
      const base = y - h / 2,
        head = y + h / 2;
      const cell = j === 0 && p.key % 4 === 0 ? 4 : 8 + Math.floor(p.r() * 8);
      p.quad(
        'glass',
        0xffffff,
        [x0, base, z + s * w * 0.5],
        [x0, base, z - s * w * 0.5],
        [x0, head, z - s * w * 0.5],
        [x0, head, z + s * w * 0.5],
        tileUV(cell, 4, 4, 0.02),
      );
      const x = x0 + s * 0.012;
      for (const d of [-1, 1]) {
        p.box('metal', frame, x, y + d * h * 0.5, z, 0.089, 0.059, w + 0.093);
        p.box('metal', frame, x, y, z + (d * w) / 2, 0.081, h, 0.053);
      }
      p.box('metal', frame, x, y, z, 0.072, h, 0.035);
      p.box('metal', frame, x0 + s * 0.088, head + 0.095, z, 0.247, 0.057, w + 0.214);
    }
  }
}

function cladding(p, o) {
  const { width: w, depth: d, floor, base, wall, timber: wood, finish, frame } = o;
  const top = base + o.pitch * (o.mode === 'front' ? 0.377 : o.projection) - 0.078;
  const lower = 0.325;
  // Foundation, plaster return and the dirt-catching lip of the sill plate.
  p.box('concrete', stone, 0, 0.165, -d / 2, w + 0.044, 0.34, d + 0.06, {
    uv: p.wallUV(0, 0.165, w, 0.34, 0.34),
    low: 0.49,
    noBottom: true,
  });
  p.box('plaster', wall, 0, (lower + top) * 0.5, -d / 2, w, top - lower, d, {
    uv: p.wallUV(0, (lower + top) * 0.5, w, top - lower, top, 5.1),
    low: 0.69,
    high: 0.89,
    noBottom: true,
  });
  p.box('metal', tint(frame, 0.82), 0, 0.349, 0.034, w + 0.09, 0.047, 0.096);
  p.box('wood', wood, 0, floor - 0.052, 0.021, w + 0.053, 0.108, 0.073);
  const boards = finish === 'sugi' || finish === 'beam' || finish === 'timber';
  if (boards) {
    const y0 = 0.364,
      y1 = finish === 'timber' ? top : finish === 'beam' ? 1.127 : floor - 0.12;
    if (finish === 'sugi') {
      const n = Math.ceil((y1 - y0) / 0.158);
      for (let j = 0; j < n; j++) {
        const step = (y1 - y0) / n;
        const tone = tint(wood, 0.79 + p.r() * 0.3);
        p.box('wood', tone, 0, y0 + step * (j + 0.5), 0.016, w - 0.045, step - 0.003, 0.039 + (j % 2) * 0.005, {
          low: 0.76,
          high: 0.96,
          noBack: true,
        });
      }
    } else {
      const n = Math.ceil(w / 0.168);
      const step = w / n;
      for (let j = 0; j < n; j++) {
        const u = (j + 0.5) * step - w * 0.5;
        const tone = tint(wood, 0.66 + p.r() * 0.61);
        p.box('wood', tone, u, (y0 + y1) / 2, 0.019, step - 0.005, y1 - y0, 0.042, {
          low: 0.59,
          high: 0.87,
          noBack: true,
        });
      }
    }
    p.box('wood', tint(wood, 0.79), 0, y1, 0.04, w, 0.041, 0.067);
  }
  if (finish === 'beam') {
    for (const dy of [2.229, floor + 0.117, floor + 2.085, top - 0.084]) {
      p.box('wood', wood, 0, dy, 0.021, w + 0.008, 0.103, 0.08);
    }
    for (let j = 1; j < 6; j++) {
      p.box('wood', wood, w * (j / 6 - 0.5), floor + (top - floor) / 2, 0.018, 0.097, top - floor, 0.083);
    }
  }
  for (const s of [-1, 1]) {
    const u = s * (w / 2 - 0.039);
    if (finish !== 'render') {
      p.box('wood', wood, u, (top + 0.34) / 2, 0.004, 0.119, top - 0.34, 0.128);
      p.box('wood', wood, u, floor - 0.047, -d * 0.5, 0.135, 0.112, d + 0.072);
    }
    p.box('paint', frame, u, top - 0.085, -d * 0.5, 0.14, 0.164, d + 0.071);
    for (let j = 0; j < 2; j++) {
      const vent = u - s * (0.529 + j * 1.871);
      p.box('concrete', 0x757570, vent, 0.147, 0.036, 0.348, 0.142, 0.054);
      p.face('enamel', 0x85877d, vent, 0.147, 0.066, 0.328, 0.113, tileUV(50));
    }
  }
  sideWindows(p, w, d, floor, frame);
}

function approach(p, x, w, c) {
  const w1 = w + 0.381;
  const d = 0.581;
  p.box('concrete', stone, x, 0.112, d * 0.5, w1, 0.224, d, { low: 0.68 });
  p.box('concrete', tint(c, 0.87), x, 0.067, d + 0.114, w1 + 0.116, 0.134, 0.247, { low: 0.68 });
  for (const [z, y, depth, width] of [
    [d * 0.5, 0.224, d, w1],
    [d + 0.116, 0.134, 0.248, w1 + 0.116],
  ]) {
    const units = Math.ceil(width / 0.308);
    const step = width / units;
    for (let j = 0; j < units; j++) {
      p.box(
        'concrete',
        tint(c, 0.86 + 0.22 * p.r()),
        x - width * 0.5 + step * (j + 0.5),
        y + 0.008,
        z,
        step - 0.004,
        0.016,
        depth + 0.011,
        { noBottom: true },
      );
    }
  }
  // The garden path connects a rectilinear genkan to the slightly curved road.
  const pathWidth = 1.089;
  const laneEdge = p.outer + 0.12;
  const points = [-1, 1].map((s) => p.world([x + s * pathWidth * 0.5, 0.036, 0.795]));
  p.boundary = true;
  const corners = [-1, 1].map((s) => p.world([p.gateX + s * pathWidth * 0.5, 0.014, laneEdge]));
  p.boundary = false;
  const rows = Math.max(2, Math.round((laneEdge - 0.811) / 0.299));
  const vertex = (u, v) => {
    const a = points[0],
      b = points[1],
      e = corners[0],
      f = corners[1];
    return [0, 1, 2].map((j) => (a[j] + (b[j] - a[j]) * u) * (1 - v) + (e[j] + (f[j] - e[j]) * u) * v);
  };
  const paving = [0.261, 0.318, 0.538, 0.48];
  const path = [corners[0], corners[1], points[1], points[0]];
  p.batch.add('concrete', tint(c, 0.37), path, paving);
  for (let i = 0; i < 4; i++) {
    const a = path[i],
      b = path[(i + 1) % 4];
    p.batch.add('concrete', tint(c, 0.69), [[a[0], -0.008, a[2]], [b[0], -0.008, b[2]], b, a], paving);
  }
  const top = (u, v) => {
    const a = vertex(u, v);
    a[1] += 0.004;
    return a;
  };
  for (let j = 0; j < rows; j++)
    for (let k = 0; k < 4; k++) {
      const u = k / 4 + 0.002,
        v = j / rows + 0.003;
      const a = (k + 1) / 4 - 0.002,
        b = (j + 1) / rows - 0.003;
      p.batch.add(
        'concrete',
        tint(c, 0.82 + p.r() * 0.26),
        [top(u, b), top(a, b), top(a, v), top(u, v)],
        [0.17 + u * 0.36, 0.303 + v * 0.193, 0.17 + a * 0.36, 0.303 + b * 0.193],
      );
    }
}

function porch(p, o) {
  const { width: w, timber: wood, finish, entry, lit, frame } = o;
  const old = finish !== 'render';
  const doorWidth = old ? 1.633 : 1.168;
  const side = Math.sign(p.gateX);
  const x = side * Math.min(Math.abs(p.gateX), w * 0.5 - doorWidth * 0.5 - 0.439);
  p.doorX = x;
  const c = old ? wood : frame;
  approach(p, x, doorWidth, old ? 0xb5aa94 : 0xaba8a1);
  doorstep(p, x, doorWidth);
  opening(p, {
    x,
    y: 1.216,
    width: doorWidth,
    height: 1.95,
    door: true,
    lattice: old,
    sections: old ? 2 : 1,
    depth: 0.019,
    frame: c,
    cell: lit[0] === '1' ? (p.key % 2 ? 5 : 3) : 9,
  });
  for (const s of [-1, 1]) {
    p.box(old ? 'wood' : 'paint', c, x + s * (doorWidth * 0.5 + 0.073), 1.227, 0.061, 0.116, 2.067, 0.168);
  }
  p.box(old ? 'wood' : 'paint', c, x, 2.244, 0.065, doorWidth + 0.269, 0.129, 0.19);
  const lampX = x - side * (doorWidth * 0.5 + 0.24);
  entranceLight(p, lampX, 1.971, 0.033, lit[0] === '1' || p.key % 4 === 0, old);
  if (p.key % 3 === 0) {
    p.box('paint', 0x50514e, lampX, 1.388, 0.084, 0.109, 0.163, 0.077);
    p.face('enamel', 0xffffff, lampX, 1.388, 0.129, 0.102, 0.154, tileUV(44));
  }
  if (entry === 'long') {
    o.lower = { x: 0, w: w + 0.274, y: 2.543, projection: 0.851 + p.r() * 0.184 };
  } else {
    const size = doorWidth + 0.81;
    const mid = side * Math.min(Math.abs(x), w * 0.5 - size * 0.5 + 0.037);
    o.lower = { x: mid, w: size, y: 2.505, projection: old ? 1.002 : 0.822 };
  }
  const lower = o.lower;
  canopy(
    p,
    lower.x,
    lower.w,
    lower.y,
    lower.projection,
    entry === 'steel' ? 0.156 : 0.313,
    entry === 'steel' ? frame : o.tile,
    wood,
    o.gutter,
    entry === 'steel',
  );
  if ([2, 3, 7, 12, 15, 17, 20].includes(p.key)) {
    windBell(p, x - side * (doorWidth * 0.5 - 0.132), lower.y - 0.111, lower.projection - 0.091);
  }
}

function groundFloor(p, o) {
  const { width: w, timber: wood, lit, finish, entry, frame } = o;
  const old = finish === 'beam' || finish === 'timber';
  const side = Math.sign(p.doorX);
  const wide = finish === 'beam';
  const width = wide ? 2.945 : finish === 'render' ? 2.19 : 2.634;
  const u = -side * (w * 0.5 - width * 0.5 - 0.666);
  const h = wide ? 1.694 : 1.241;
  const base = wide ? 0.467 : 0.916;
  const cell = lit[1] === '1' ? [1, 0, 2, 3, 7, 5][p.key % 6] : [8, 10, 12, 14][p.key % 4];
  opening(p, {
    x: u,
    y: base + h / 2,
    width,
    height: h,
    frame: old ? wood : frame,
    cell,
    lattice: old,
    sections: width > 2.56 ? 4 : 2,
    barred: !old && p.key % 3 !== 0,
    shade: !old && p.key % 3 === 0,
    shutter: lit[1] === '1' ? 0.084 : 0.459,
  });
  if (entry !== 'long') {
    const color = p.key % 3 === 0 ? 0x65736c : frame;
    p.box('metal', color, u, 2.398, 0.252, width + 0.312, 0.072, 0.571);
    p.box('paint', tint(color, 0.73), u, 2.367, 0.524, width + 0.318, 0.089, 0.052);
    for (const s of [-1, 1]) {
      const x = u + s * width * 0.49;
      p.rod('metal', frame, [x, 2.275, 0.114], [x, 2.376, 0.457], 0.021, 5);
    }
  }
  if ([3, 5, 12, 18].includes(p.key)) sudare(p, u + width * 0.256, 1.752, width * 0.446, 0.908);
  if ([2, 15, 17].includes(p.key)) sudare(p, u - width * 0.18, 2.117, width * 0.539, 0.293);
}

function upperFloor(p, o) {
  const { width: w, finish, rail, lit, frame, timber: wood, floor } = o;
  const old = finish === 'beam';
  const deep = rail === 'balcony';
  const end = w * 0.5;
  const shift = (p.r() - 0.5) * 0.454;
  for (let i = 0; i < 2; i++) {
    const dir = i === 0 ? -1 : 1;
    const main = i === p.key % 2;
    const width = main ? Math.min(2.627, w * 0.5 - 0.831) : Math.min(1.727, w * 0.5 - 1.153);
    const u = dir * w * 0.235 + shift;
    const overAC = wallCondenser(p) && dir === -Math.sign(p.doorX);
    const h = overAC ? 0.96 : deep && main ? 1.877 : main ? 1.386 : 1.108;
    const v = floor + 2.075 - h * 0.5;
    const on = lit[i + 2] === '1';
    const cell = on ? [1, 2, 3, 4, 0, 7][(p.key + i) % 6] : [9, 11, 13, 14, 15][(p.key + i) % 5];
    const c = old ? wood : frame;
    const cover = !(old || finish === 'timber') && (!main || p.key % 2 === 0);
    opening(p, {
      x: u,
      y: v,
      width,
      height: h,
      frame: c,
      cell,
      lattice: old,
      sections: width > 2.4 ? 4 : 2,
      shade: cover,
      shutter: on ? 0.04 : p.key % 3 === 0 ? 0.801 : 0.191,
    });
    if (!overAC && (rail === 'rail' || (rail === 'none' && main && p.key % 2 === 0)))
      guard(p, u, v - h / 2 - 0.047, width + 0.155, c);
    if (cover && main && u + width / 2 + 0.24 < end - 0.3) {
      p.box('metal', c, u + width * 0.5 + 0.165, v, 0.077, 0.198, h + 0.087, 0.136);
    }
    if (!deep && [2, 8, 16].includes(p.key) && !main) sudare(p, u, v + h * 0.131, width * 0.945, h * 0.758);
    if (main && [3, 7, 10, 14, 18].includes(p.key)) {
      const length = p.key === 14 ? 0.498 : 0.306;
      sudare(p, u - dir * width * 0.238, v + h * 0.5 - length * 0.5 + 0.046, width * 0.469, length);
    }
  }
  if (deep) {
    const depth = p.key % 3 === 0 ? 0.787 : 0.654;
    const span = w * (p.key % 2 ? 0.791 : 0.724);
    const center = (p.key % 2 === 0 ? -1 : 1) * 0.269;
    balcony(p, center, floor + 0.118, span, depth, frame, p.key % 4 === 1);
  }
}

export function buildHouses(ctx, materials = houseFinishes(ctx)) {
  const batch = new Batch(ctx.scene, materials);
  for (const plot of ctx.plots) {
    const p = new House(ctx, plot, batch);
    const [base, mode, finish, entry, rail, lit] = row[p.key % row.length];
    const o = {
      width: p.shellWidth,
      depth: 6.754 + p.r() * 1.923,
      base,
      mode,
      finish,
      entry,
      rail,
      lit,
      floor: 2.737 + (base - 5.36) * 0.292,
      projection: 0.574 + p.r() * 0.191,
      pitch: 0.336 + p.r() * 0.123,
      wall: plaster[p.key % plaster.length],
      timber: timber[(p.key + 2) % timber.length],
      frame: metal[p.key % metal.length],
      tile: slate[(p.key * 3 + 1) % slate.length],
      gutter: [0x565450, 0x65594c, 0x595b5e, 0x807d72, 0x484644][p.key % 5],
    };
    cladding(p, o);
    roof(p, o);
    porch(p, o);
    groundFloor(p, o);
    upperFloor(p, o);
    services(p, o);
    if ([1, 3, 7, 14, 16, 19].includes(p.key)) aerial(p, o.width, o.depth, o.base);
    boundary(p);
    if (p.index % 3 === 2 || p.index === 10) batch.flush((p.side < 0 ? 'W ' : 'E ') + p.index);
  }
  batch.flush('outer');
  return materials;
}
