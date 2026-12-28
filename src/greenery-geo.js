import * as T from 'three';
import { houseFrame } from './layout.js';

export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const C = (hex, scale = 1) => new T.Color(hex).multiplyScalar(scale);
export const U = V(0, 1, 0);
export const TAU = Math.PI * 2;
export const between = (a, b, t) => a.clone().lerp(b, t);
export const step = (a, d, t = 1) => a.clone().addScaledVector(d, t);
export const radial = (angle, distance = 1, rise = 0) =>
  V(Math.cos(angle) * distance, rise, Math.sin(angle) * distance);

// Wall heights from houses-wall, rounded up to clear the caps and ironwork.
const wallHeights = [
  1.29, 1.49, 1.28, 1.74, 1.24, 1.49, 1.28, 1.74, 1.28, 1.42, 1.28, 1.48, 1.28, 1.74, 1.24, 1.48, 1.29, 1.48,
  1.24, 1.74, 1.29, 1.48,
];
const spline = (points) => new T.CatmullRomCurve3(points, false, 'catmullrom', 0.57);
export const branchPoint = (points, t) => spline(points).getPoint(t);

// Retain per-plant variation in the vertex attributes while drawing only one
// indexed mesh per material in each section. Coordinates are local to each plot.
export class GardenBatch {
  constructor() {
    this.xyz = [];
    this.uv = [];
    this.rgb = [];
    this.indices = [];
    this.seams = [];
  }
  setPlot(ctx, p) {
    this.lane = ctx.lane;
    this.plot = p;
    const { origin, offset, angle } = houseFrame(ctx, p);
    this.originX = origin.x;
    this.offset = offset;
    this.cos = Math.cos(angle);
    this.sin = Math.sin(angle);
    this.wallHeight = wallHeights[p.index + (p.side > 0 ? 11 : 0)];
    this.posts = ctx.poles.filter((post) => post.side === p.side && Math.abs(post.s - p.s) < p.w * 0.5 + 1.3);
    this.inside = true;
  }
  // Train the centres of woody branches behind the wall. A leaf spray's
  // anchor follows its branch but its individual leaflet angles are preserved.
  guide(point) {
    const p = point.clone();
    const { side, wall, s, gate } = this.plot;
    let lateral = p.x * side;
    const nearPost = 1 - T.MathUtils.smoothstep(Math.abs(-p.z - gate), 1.01, 1.43);
    const top = this.wallHeight + (2.12 - this.wallHeight) * nearPost;
    const minimum = wall + 0.17 - Math.max(0, p.y - top - 0.11) * 1.12;
    if (lateral < minimum + 0.47) {
      lateral = minimum + 0.47 * Math.exp((lateral - minimum - 0.47) / 0.47);
    }
    for (const post of this.posts) {
      const gap = 2.52 - Math.max(0, Math.abs(s - p.z - post.s) - 0.38) * 1.37;
      if (lateral < gap + 0.33) lateral = gap + 0.33 * Math.exp((lateral - gap - 0.33) / 0.33);
    }
    p.x = lateral * side;
    return p;
  }
  vertex(p, u, v, c, k = 1) {
    this.uv.push(u, v);
    this.rgb.push(c.r * k, c.g * k, c.b * k);
    const { side, wall, s, front } = this.plot;
    const laneX = this.lane(s - p.z);
    let lateral = p.x * side;
    if (this.inside) {
      if (p.y < this.wallHeight + 0.08) lateral = Math.max(lateral, wall + 0.128);
      for (const post of this.posts) {
        const dz = Math.abs(s - p.z - post.s);
        if (dz < 0.26 && Math.abs(lateral - 2.22) < 0.29) lateral = 2.22 + Math.sign(lateral - 2.22) * 0.29;
      }
      if (p.y > 1.91) {
        // The facade lies on a straight line, unlike the curved boundary.
        // Hold the branches clear of the balcony, eaves and lower drip edge.
        const depth = 0.94 * T.MathUtils.smoothstep(p.y, 1.91, 2.38);
        const max =
          (front - depth + side * (p.z + this.offset) * this.sin) / this.cos - side * (laneX - this.originX);
        if (lateral > max - 0.17) lateral = max - 0.17 * Math.exp((max - 0.17 - lateral) / 0.17);
      }
    } else if (this.inside === false) {
      lateral = Math.min(wall - 0.107, lateral);
    }
    this.xyz.push(laneX + side * lateral, p.y, p.z - s);
    return this.xyz.length / 3 - 1;
  }
  strip(id, stride, count) {
    for (let i = id; i < id + count; i++) {
      this.indices.push(i, i + 1, i + stride, i + 1, i + 1 + stride, i + stride);
    }
  }
  bake(scene, material, name) {
    if (!this.indices.length) return;
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.xyz, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new T.Float32BufferAttribute(this.rgb, 3));
    g.setIndex(this.indices);
    g.computeVertexNormals();
    const n = g.getAttribute('normal');
    // Keep shading continuous over bark and pottery UV seams.
    const a = V(),
      b = V();
    for (let i = 0; i < this.seams.length; i += 2) {
      const f = this.seams[i],
        l = this.seams[i + 1];
      a.fromBufferAttribute(n, f).add(b.fromBufferAttribute(n, l)).normalize();
      n.setXYZ(f, a.x, a.y, a.z);
      n.setXYZ(l, a.x, a.y, a.z);
    }
    g.computeBoundingSphere();
    const mesh = new T.Mesh(g, material);
    mesh.name = name;
    mesh.userData.batched = true;
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    scene.add(mesh);
  }
  // Parallel transport keeps a tube's cross section from spinning on a bend.
  shoot(points, radii, count, tint, bark = false) {
    if (bark && points.length >= 3) {
      const curve = spline(points);
      const p = [],
        r = [];
      const segments = points.length - 1;
      const smooth = count > 8 ? 5 : count > 5 ? 3 : 2;
      for (let j = 0; j < segments * smooth; j++) {
        const k = Math.floor(j / smooth),
          t = j / smooth - k;
        const q = curve.getPoint(j / (segments * smooth));
        const radius = radii[k] + (radii[k + 1] - radii[k]) * t;
        const knot = Math.sin(Math.PI * t) * radius;
        q.x += knot * 0.074 * Math.cos(j * 0.59);
        q.z += knot * 0.085 * Math.sin(j * 0.72);
        const cuff = 1 + Math.exp(-j * 0.89) * 0.26;
        p.push(q);
        r.push(radius * cuff * (1 + 0.061 * Math.sin(1.09 * j) + 0.045 * Math.sin(j * 3.2)));
      }
      p.push(points.at(-1));
      r.push(radii.at(-1));
      points = p;
      radii = r;
    }
    if (this.inside) points = points.map((p) => this.guide(p));
    const n = points.length;
    const tangent = V(),
      cross = V(),
      axis = V();
    let v = 0;
    for (let j = 0; j < n; j++) {
      tangent.subVectors(points[Math.min(n - 1, j + 1)], points[Math.max(0, j - 1)]).normalize();
      if (j === 0) axis.copy(Math.abs(tangent.x) > 0.87 ? V(0, 0, 1) : V(1, 0, 0));
      axis.addScaledVector(tangent, -axis.dot(tangent)).normalize();
      cross.crossVectors(tangent, axis);
      const start = this.xyz.length / 3;
      if (j > 0) v += points[j].distanceTo(points[j - 1]);
      for (let i = 0; i <= count; i++) {
        const angle = (i * TAU) / count;
        const fluting = bark
          ? Math.sin(4 * angle + j * 0.15) * 0.086 + Math.sin(7 * angle - j * 0.27) * 0.053
          : 0;
        const r = radii[j] * (1 + fluting);
        const pos = step(points[j], axis, r * Math.cos(angle)).addScaledVector(cross, r * Math.sin(angle));
        this.vertex(
          pos,
          (i / count) * Math.max(0.13, TAU * radii[0]),
          v,
          tint,
          (0.82 + (0.18 * j) / (n - 1)) * (1 + fluting * 1.65),
        );
      }
      this.seams.push(start, start + count);
      if (j > 0) this.strip(start - count - 1, count + 1, count);
    }
  }
  // Profiles run over the foot, shoulder, lip, inside edge and damp soil.
  // Rectangular window boxes use the same path swept around a rounded rectangle.
  pot(base, r, h, stretch, profile, tint, rand, count) {
    const phase = rand() * 6;
    const stains = [];
    for (let i = 0; i < count; i++) stains.push(rand() ** 5);
    for (let j = 0; j < profile.length; j++) {
      const [radius, height, light, paint = tint] = profile[j];
      const start = this.xyz.length / 3;
      for (let i = 0; i <= count; i++) {
        const a = (i / count) * TAU;
        const sq = (t) => (stretch > 1 ? Math.sign(t) * Math.abs(t) ** 0.27 : t);
        const x = sq(Math.abs(Math.cos(a)) < 1e-6 ? 0 : Math.cos(a));
        const z = sq(Math.abs(Math.sin(a)) < 1e-6 ? 0 : Math.sin(a));
        const pos = base.clone().add(V(x * radius * r, height * h, -z * radius * r * stretch));
        const rain = 1 - stains[i % count] * (0.35 - 0.13 * height) + 0.025 * Math.cos(3 * a + phase);
        this.vertex(pos, phase + (i / count) * stretch, 0.03 + height * 0.94, paint, light * rain);
      }
      this.seams.push(start, start + count);
      if (j) this.strip(start - count - 1, count + 1, count);
    }
  }
  // A directed, folded strip, never camera-facing. Negative rise at the tip
  // creates the weighted, bowed outer leaves of a rain-soaked plant.
  spray(id, root, direction, width, tint, roll = 0, bend = 0, droop = 0, steps = 1, fold = 0) {
    if (this.inside) root = this.guide(root);
    const d = direction.clone().normalize();
    const right = V(-d.z, 0, d.x);
    if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
    right.normalize().applyAxisAngle(d, roll);
    const normal = V().crossVectors(right, d);
    const segments = fold ? (steps >= 5 ? 4 : 2) : 1;
    const du = id % 4;
    const dv = 3 - Math.floor(id / 4);
    for (let j = 0; j <= steps; j++) {
      const t = j / steps;
      const center = step(root, direction, t);
      center.y += bend * Math.sin(Math.PI * t) - droop * t * t;
      const start = this.xyz.length / 3;
      for (let i = 0; i <= segments; i++) {
        const u = i / segments;
        const p = step(center, right, (u - 0.5) * width);
        const rib = Math.abs(2 * u - 1);
        p.addScaledVector(normal, fold * (rib * 0.32 + rib * rib * 0.68) * Math.sin(Math.PI * t));
        if (this.inside) {
          const lip = this.wallHeight + 0.084;
          if (root.y > lip && root.y < lip + 0.59) {
            // The trailing tip curls back up at the coping. Keep the whole
            // spray together when approached at an oblique angle.
            if (p.y < lip + 0.052) p.y = lip + 0.052 * Math.exp((p.y - lip - 0.052) / 0.052);
          } else if (root.y <= lip) {
            const min = this.plot.wall + 0.131;
            const lateral = p.x * this.plot.side;
            if (lateral < min + 0.16)
              p.x = this.plot.side * (min + 0.16 * Math.exp((lateral - min - 0.16) / 0.16));
          }
        }
        this.vertex(p, (du + u) / 4, (dv + t) / 4, tint, (0.7 + 0.3 * t) * (u === 0.5 ? 0.92 : 1));
      }
      if (j) this.strip(start - segments - 1, segments + 1, segments);
    }
  }
  floret(id, center, normal, r, tint, roll) {
    const side = V(-normal.z, 0, normal.x);
    if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
    side.normalize().applyAxisAngle(normal, roll);
    const along = V().crossVectors(normal, side);
    const index = this.xyz.length / 3;
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 2; i++) {
        const p = step(center, side, (i * 2 - 1) * r).addScaledVector(along, (j * 2 - 1) * r);
        this.vertex(p, ((id % 4) + i) / 4, (3 - Math.floor(id / 4) + j) / 4, tint, 0.9 + 0.1 * j);
      }
    this.strip(index, 2, 1);
  }

  trumpet(root, normal, r, tint, spin) {
    const n = 10;
    const right = V(-normal.z, 0, normal.x).normalize().applyAxisAngle(normal, spin);
    const up = V().crossVectors(normal, right);
    const start = this.vertex(root, 0.625, 0.875, tint, 0.64);
    for (let i = 0; i < n; i++) {
      const a = (i * TAU) / n;
      const p = step(root, normal, r * (0.83 + 0.08 * Math.cos(5 * a)));
      const x = Math.cos(a),
        y = Math.sin(a);
      p.addScaledVector(right, x * r).addScaledVector(up, y * r);
      this.vertex(p, 0.625 + 0.125 * x, 0.875 + 0.125 * y, tint, 1);
      this.indices.push(start, start + i + 1, start + ((i + 1) % n) + 1);
    }
  }
}
