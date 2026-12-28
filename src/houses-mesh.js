import * as T from 'three';
import { houseFrame } from './layout.js';

const byHex = new Map();
export function rgb(hex) {
  if (typeof hex !== 'number') return hex;
  let value = byHex.get(hex);
  if (!value) {
    value = new T.Color(hex);
    byHex.set(hex, value);
  }
  return value;
}

export const tint = (hex, gain) => rgb(hex).clone().multiplyScalar(gain);
export const tileUV = (cell, columns = 8, rows = columns, margin = 0.024) => [
  ((cell % columns) + margin) / columns,
  1 - (Math.floor(cell / columns) + 1 - margin) / rows,
  ((cell % columns) + 1 - margin) / columns,
  1 - (Math.floor(cell / columns) + margin) / rows,
];

// Construct indexed, vertex-tinted batches directly. Even the tiny ceramic
// endcaps, shutters and metal clips are part of the same small set of draws.
export class Batch {
  constructor(scene, materials) {
    this.scene = scene;
    this.materials = materials;
    this.sets = new Map();
  }

  add(kind, color, points, uv, shade = 1, rotateUV = false) {
    let dst = this.sets.get(kind);
    if (!dst) {
      dst = { pos: [], colors: [], uv: [], index: [] };
      this.sets.set(kind, dst);
    }
    const offset = dst.pos.length / 3;
    const c = rgb(color);
    const [u, v, u2, v2] = uv;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      dst.pos.push(p[0], p[1], p[2]);
      const s = typeof shade === 'number' ? shade : shade[i];
      dst.colors.push(c.r * s, c.g * s, c.b * s);
      const n = rotateUV ? (i + 1) % 4 : i;
      dst.uv.push(n === 1 || n === 2 ? u2 : u, n < 2 ? v : v2);
    }
    dst.index.push(offset, offset + 1, offset + 2);
    if (points.length === 4) dst.index.push(offset, offset + 2, offset + 3);
  }

  flush(label) {
    for (const [kind, dst] of this.sets) {
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(dst.pos, 3));
      geo.setAttribute('color', new T.Float32BufferAttribute(dst.colors, 3));
      geo.setAttribute('uv', new T.Float32BufferAttribute(dst.uv, 2));
      geo.setIndex(dst.index);
      geo.computeVertexNormals();
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
      const mesh = new T.Mesh(geo, this.materials[kind]);
      mesh.name = `Homes ${label} · ${kind}`;
      mesh.userData.batched = true;
      mesh.castShadow = mesh.receiveShadow = true;
      this.scene.add(mesh);
    }
    this.sets.clear();
  }
}

const fullUV = [0, 0, 1, 1];
const pi2 = Math.PI * 2;
const ringLut = new Map();
function unitRing(sides) {
  if (!ringLut.has(sides))
    ringLut.set(
      sides,
      Array.from({ length: sides }, (_, i) => [Math.cos((i * pi2) / sides), Math.sin((i * pi2) / sides)]),
    );
  return ringLut.get(sides);
}

// All facade measurements are in metres. Looking from the street, x is right,
// y is height, +z comes out towards the eye. Only the garden boundary follows
// the lane curve. The house itself is a rectilinear structure fitted to its plot.
export class House {
  constructor(ctx, plot, batch) {
    Object.assign(this, plot);
    this.ctx = ctx;
    this.batch = batch;
    this.key = this.index + (this.side > 0 ? 11 : 0);
    this.r = ctx.rng(190805 + this.key * 977);
    this.boundary = false;
    Object.assign(this, houseFrame(ctx, plot));
    this.cs = Math.cos(this.angle);
    this.sn = Math.sin(this.angle);
    this.gateX = -this.side * this.gate;
    this.outer = this.front - this.wall;
    this.uvShift = this.r() * 4;
  }
  world([x, y, z]) {
    const { side, s, front, cs, sn, origin } = this;
    if (this.boundary) {
      const t = s - side * x;
      return [this.ctx.lane(t) + side * (front - z), y, -t];
    }
    return [origin.x + side * ((front - z) * cs + x * sn), y, origin.z + side * (x * cs - (front - z) * sn)];
  }
  light(x, y, z, color, intensity, radius, options = {}) {
    this.ctx.light(new T.Vector3(...this.world([x, y, z])), color, intensity, radius, options);
  }
  outward(dip = 0) {
    return new T.Vector3(-this.side * this.cs, -dip, this.side * this.sn).normalize();
  }
  quad(kind, col, A, B, C, D, uv = fullUV, shade = 1, rotateUV = false) {
    this.batch.add(
      kind,
      col,
      [this.world(A), this.world(B), this.world(C), this.world(D)],
      uv,
      shade,
      rotateUV,
    );
  }
  tri(kind, col, A, B, C, uv = fullUV, shade = 1) {
    this.batch.add(kind, col, [this.world(A), this.world(B), this.world(C)], uv, shade);
  }
  face(kind, col, x, y, z, w, h, uv = fullUV, shade = 1) {
    const a = x - w / 2,
      b = x + w / 2,
      l = y - h / 2,
      t = y + h / 2;
    this.quad(kind, col, [a, l, z], [b, l, z], [b, t, z], [a, t, z], uv, shade);
  }
  wallUV(x, y, w, h, wallHeight, scale = 3.8) {
    const a = this.uvShift + (x - w * 0.5) / scale;
    return [
      a,
      0.008 + (0.984 * (y - h * 0.5)) / wallHeight,
      a + w / scale,
      0.008 + (0.984 * (y + h * 0.5)) / wallHeight,
    ];
  }
  box(kind, col, x, y, z, w, h, d, options = {}) {
    const a = x - w / 2,
      b = x + w / 2,
      l = y - h / 2,
      t = y + h / 2,
      f = z + d / 2,
      k = z - d / 2;
    const A = [a, l, f],
      B = [b, l, f],
      C = [b, t, f],
      D = [a, t, f];
    const E = [a, l, k],
      F = [b, l, k],
      G = [b, t, k],
      H = [a, t, k];
    const wall = kind === 'plaster' || kind === 'concrete';
    const u = x * 0.44 + y * 0.076 + this.uvShift;
    const v = wall ? 0.31 + 0.1 * Math.sin(x * 11 + y * 3 + z * 2) : y * 0.53 + z * 0.15;
    const horizontal = kind === 'wood' && w > h * 1.6;
    const uv =
      kind === 'lamp'
        ? fullUV
        : options.uv ||
          (horizontal
            ? [v, u, v + h * 0.72, u + w * 0.46]
            : [u, v, u + w * 0.55, wall ? Math.min(0.824, v + h * 0.48) : v + h * 0.48]);
    const sideUV =
      kind === 'lamp' ? fullUV : wall ? [u, uv[1], u + d * 0.39, uv[3]] : [u, v, u + d * 0.55, v + h * 0.48];
    const topUV =
      kind === 'lamp' ? fullUV : [u, v, u + w * 0.55, wall ? Math.min(0.545, v + d * 0.31) : v + d * 0.48];
    const low = options.low ?? 0.93;
    const top = options.high ?? 1;
    const shade = [low, low, top, top];
    this.quad(kind, col, A, B, C, D, uv, shade, horizontal);
    this.quad(kind, col, B, F, G, C, sideUV, shade);
    this.quad(kind, col, E, A, D, H, sideUV, shade);
    if (!options.noTop) this.quad(kind, col, D, C, G, H, topUV, top);
    if (!options.noBottom) this.quad(kind, col, E, F, B, A, topUV, low * 0.87);
    if (!options.noBack) this.quad(kind, col, F, E, H, G, uv, shade, horizontal);
  }
  // Mitred timbers on gable ends or sloped coping. Width lies in the XY plane.
  strut(kind, col, ax, ay, bx, by, z, width, depth) {
    const dx = bx - ax,
      dy = by - ay;
    const length = Math.hypot(dx, dy);
    if (length < 0.0001) return;
    const du = (-dy / length) * width * 0.5,
      dv = (dx / length) * width * 0.5;
    const f = z + depth / 2,
      k = z - depth / 2;
    const A = [ax - du, ay - dv, f],
      B = [bx - du, by - dv, f],
      C = [bx + du, by + dv, f],
      D = [ax + du, ay + dv, f];
    const E = [ax - du, ay - dv, k],
      F = [bx - du, by - dv, k],
      G = [bx + du, by + dv, k],
      H = [ax + du, ay + dv, k];
    const uv = [this.uvShift, 0.2, this.uvShift + width * 0.59, 0.2 + length * 0.4];
    this.quad(kind, col, A, B, C, D, uv, 1, true);
    this.quad(kind, col, B, F, G, C, uv);
    this.quad(kind, col, E, A, D, H, uv);
    this.quad(kind, col, D, C, G, H, uv, 1, true);
    this.quad(kind, col, E, F, B, A, uv, 0.74, true);
    this.quad(kind, col, F, E, H, G, uv, 0.88, true);
  }
  rod(kind, col, A, B, r, sides = 8, caps = true) {
    const axis = new T.Vector3(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
    const length = axis.length();
    if (length < 0.0001) return;
    axis.normalize();
    const ref = Math.abs(axis.y) > 0.9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0);
    const u = new T.Vector3().crossVectors(axis, ref).normalize().multiplyScalar(r);
    const v = new T.Vector3().crossVectors(axis, u);
    const a = [],
      b = [];
    for (const [c, s] of unitRing(sides)) {
      const dx = c * u.x + s * v.x,
        dy = c * u.y + s * v.y,
        dz = c * u.z + s * v.z;
      a.push([A[0] + dx, A[1] + dy, A[2] + dz]);
      b.push([B[0] + dx, B[1] + dy, B[2] + dz]);
    }
    for (let i = 0; i < sides; i++) {
      const n = (i + 1) % sides;
      this.quad(kind, col, a[i], a[n], b[n], b[i], [i / sides, 0, (i + 1) / sides, length * 0.52]);
      if (caps && i > 0 && n > 0) {
        this.tri(kind, col, b[0], b[i], b[n]);
        this.tri(kind, col, a[0], a[n], a[i]);
      }
    }
  }
  tube(kind, col, points, r, sides = 8) {
    for (let i = 1; i < points.length; i++) {
      this.rod(kind, col, points[i - 1], points[i], r, sides, false);
      if (i < points.length - 1) {
        const a = new T.Vector3(...points[i - 1]);
        const b = new T.Vector3(...points[i]);
        const q = new T.Vector3(...points[i + 1]);
        const v = q
          .sub(a)
          .normalize()
          .multiplyScalar(r * 0.96);
        this.rod(kind, col, b.clone().sub(v).toArray(), b.add(v).toArray(), r * 1.115, sides);
      }
    }
  }
}
