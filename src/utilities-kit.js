import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const vec = (point) => (point.isVector3 ? point : v(...point));
export const pi = Math.PI;
export const material = (color, roughness = 0.68, metalness = 0.0, options = {}) =>
  new T.MeshStandardMaterial({ color, roughness, metalness, ...options });
export const luminous = (color, intensity) =>
  material(0x302a1b, 0.28, 0.04, { emissive: color, emissiveIntensity: intensity });

// Linear transmission through the moulded glass, with mipmaps so individual
// flutes disappear gradually over distance.
export function lightPattern(width, height, strength) {
  const rgba = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width,
        t = (y + 0.5) / height;
      const k = 4 * (y * width + x);
      const energy = Math.round(255 * T.MathUtils.clamp(strength(u, t), 0, 1));
      rgba[k] = rgba[k + 1] = rgba[k + 2] = energy;
      rgba[k + 3] = 255;
    }
  const map = new T.DataTexture(rgba, width, height);
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

export function sub(parent, x = 0, y = 0, z = 0) {
  const part = new T.Group();
  parent.add(part);
  part.position.set(x, y, z);
  return part;
}
export function attach(parent, geometry, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geometry, mat);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

// The scene's static batcher will fuse these shared primitives into spatial chunks.
const cube = new T.BoxGeometry();
const up = v(0, 1, 0);
const tubes = new Map();
const ellipsoids = new Map();
export function box(parent, mat, x, y, z, w, h, d, fillet = 0, segments = 1) {
  if (fillet) {
    // Keep a narrow land between opposing rounds. At a full half-width
    // radius the stock box has a strip of zero-area faces.
    const r = Math.min(fillet, 0.475 * Math.min(w, h, d));
    return attach(parent, new RoundedBoxGeometry(w, h, d, segments, r), mat, x, y, z);
  }
  const m = attach(parent, cube, mat, x, y, z);
  m.scale.set(w, h, d);
  return m;
}
export function cyl(parent, mat, x, y, z, radius, length, n = 10, topRadius = radius, open = false) {
  const key = [n, topRadius / radius, open].join('/');
  let geometry = tubes.get(key);
  if (!geometry) {
    geometry = new T.CylinderGeometry(topRadius / radius, 1, 1, n, 1, open);
    tubes.set(key, geometry);
  }
  const m = attach(parent, geometry, mat, x, y, z);
  m.scale.set(radius, length, radius);
  return m;
}
export function bar(parent, mat, a, b, radius, n = 7, open = false) {
  a = vec(a);
  b = vec(b);
  const delta = b.clone().sub(a);
  const p = a.clone().lerp(b, 0.5);
  const m = cyl(parent, mat, p.x, p.y, p.z, radius, Math.max(0.00001, delta.length()), n, radius, open);
  m.quaternion.setFromUnitVectors(up, delta.normalize());
  return m;
}
export function ellipsoid(parent, mat, x, y, z, rx, ry, rz, n = 14, h = 8) {
  const key = `${n}/${h}`;
  if (!ellipsoids.has(key)) ellipsoids.set(key, new T.SphereGeometry(1, n, h));
  const m = attach(parent, ellipsoids.get(key), mat, x, y, z);
  m.scale.set(rx, ry, rz);
  return m;
}
export function torus(parent, mat, x, y, z, radius, wire, n = 24, h = 6, arc = 2 * pi) {
  return attach(parent, new T.TorusGeometry(radius, wire, h, n, arc), mat, x, y, z);
}
export function lathe(parent, mat, x, y, z, profile, steps = 24) {
  return attach(
    parent,
    new T.LatheGeometry(
      profile.map(([r, h]) => new T.Vector2(r, h)),
      steps,
    ),
    mat,
    x,
    y,
    z,
  );
}
export function pipe(parent, mat, path, radius, steps = 12, sides = 6, closed = false) {
  const curve = new T.CatmullRomCurve3(path.map(vec), closed);
  return attach(parent, new T.TubeGeometry(curve, steps, radius, sides, closed), mat);
}
export function wire(parent, mat, a, b, radius, sag, sway = 0, steps = 15) {
  a = vec(a);
  b = vec(b);
  const middle = a
    .clone()
    .lerp(b, 0.5)
    .add(v(sway * 2, -sag * 2, 0));
  const curve = new T.QuadraticBezierCurve3(a, middle, b);
  attach(parent, new T.TubeGeometry(curve, steps, radius, 5, false), mat);
  return (t) => curve.getPoint(t);
}

// A regular parametric patch. Choose its winding so front-side normals always
// point outwards, including the mirrored side of the car.
export function patch(parent, mat, uCount, vCount, point, flip = false) {
  const pts = [],
    uv = [],
    indices = [];
  for (let j = 0; j <= vCount; j++)
    for (let i = 0; i <= uCount; i++) {
      const u = i / uCount,
        b = j / vCount;
      const p = vec(point(u, b));
      pts.push(p.x, p.y, p.z);
      uv.push(u, b);
      if (i === uCount || j === vCount) continue;
      const k = j * (uCount + 1) + i,
        next = k + uCount + 1;
      if (flip) indices.push(k, next, k + 1, k + 1, next, next + 1);
      else indices.push(k, k + 1, next, k + 1, next + 1, next);
    }
  const geom = new T.BufferGeometry();
  geom.setIndex(indices);
  geom.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
  geom.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geom.computeVertexNormals();
  return attach(parent, geom, mat);
}

export function fittings(ctx) {
  const lampGlass = luminous(0xffc478, 4.27);
  lampGlass.emissiveMap = lightPattern(256, 64, (u, t) => {
    const hot = Math.exp(-((t - 0.386) ** 2) * 13);
    return (0.244 + 0.731 * hot) * (0.9 + 0.1 * Math.cos(88 * pi * u));
  });
  return {
    black: material(0x181a1b, 0.56, 0.18),
    seam: material(0x101419, 0.83),
    rubber: material(0x232327, 0.86),
    wire: material(0x242422, 0.53, 0.18),
    enamel: material(0x344748, 0.43, 0.42),
    iron: material(0x555553, 0.48, 0.54),
    zinc: material(0x888983, 0.52, 0.54),
    steel: material(0xa6a59d, 0.32, 0.7),
    chrome: material(0xbfc4c1, 0.19, 0.84),
    bronze: material(0x83684b, 0.47, 0.44),
    rust: material(0x774830, 0.77, 0.21),
    orange: material(0xd65622, 0.46, 0.18),
    cream: material(0xe4ddca, 0.39, 0.17),
    porcelain: material(0xc3cbc1, 0.31, 0.05),
    oxide: material(0xa29d90, 0.67, 0.23, {
      map: ctx.tex('metal'),
      normalMap: ctx.normal('metal'),
      normalScale: new T.Vector2(0.29, 0.29),
    }),
    lamp: luminous(0xffaf55, 8.5),
    lampGlass,
    lampLip: luminous(0xfaa358, 1.25),
  };
}
