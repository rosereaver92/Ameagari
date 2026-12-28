import * as T from 'three';
import { buildHouses } from './houses.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Close the sight lines from the two turns. These houses are never entered,
// but their windows, antennas and ridgelines show in glass and standing water.
function crossStreet(ctx, finishes, sign) {
  const block = new T.Group();
  block.name = sign > 0 ? 'South turn' : 'North turn';
  block.position.set(sign > 0 ? -4.1 : -4.8, 0, sign > 0 ? 22.13 : -71.48);
  block.rotation.y = sign * Math.PI * 0.5;
  ctx.scene.add(block);
  block.updateMatrixWorld(true);
  const indices = sign > 0 ? [6, 7, 9] : [0, 4, 3];
  const plots = indices.map((index, k) => ({
    side: -1,
    index,
    s: (k - 1) * 8.34 + (sign > 0 ? 1.86 : -0.8),
    w: 8.34,
    wall: 2.6,
    front: 4.71,
    gate: (k === 1 ? -1 : 1) * 2.12,
  }));
  const rotated = {
    ...ctx,
    scene: block,
    lane: () => 0,
    yaw: () => 0,
    pos: (s, x = 0, y = 0) => new T.Vector3(x, y, -s),
    plots,
    light(p, c, power, radius, opts) {
      // The visible interiors remain emissive outside the primary light volume.
      // Only fixtures whose light can reach the playable street enter its table.
      const pt = p.applyMatrix4(block.matrixWorld);
      if (Math.abs(pt.x + 4.5) > 8.1) return;
      const d = opts.direction?.clone().transformDirection(block.matrixWorld);
      ctx.light(pt, c, power * 0.85, radius, { ...opts, direction: d });
    },
  };
  block.userData.plots = plots;
  buildHouses(rotated, finishes);
}

export function distance(ctx, finishes) {
  const r = ctx.rng(5204);
  const solid = [],
    bright = [];
  const base = new T.BoxGeometry();
  function piece(x, y, z, w, h, d, paint, tilt = 0, lit = false) {
    const geo = base.clone();
    geo.scale(w, h, d);
    geo.rotateX(tilt);
    geo.translate(x, y, z);
    const c = new T.Color(paint);
    const colors = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i);
    geo.setAttribute('color', new T.BufferAttribute(colors, 3));
    (lit ? bright : solid).push(geo);
  }
  for (const sign of [-1, 1]) {
    const z = sign > 0 ? 25.1 : -74.3;
    crossStreet(ctx, finishes, sign);
    const bottomY = sign > 0 ? -0.24 : -0.235;
    // A poured strip between the last U drains and the intersecting street.
    piece(-4.65, bottomY, z - sign * 2.7, 23, 0.469, 6.1, 0x4e5053);
    for (let i = 0; i < 3; i++) {
      const tx = -17 + i * 14.1 + 2 * r(),
        height = 6.9 + r() * 4.6;
      piece(tx, height / 2, z + sign * 16, 13.4, height, 9.3, 0x646474);
      piece(tx, height + 0.16, z + sign * 16, 13.72, 0.29, 9.56, 0x41414c);
      piece(tx + 1.6, height + 1.16, z + sign * 16, 3.8, 2.1, 3.6, 0x585761);
      if (i !== 1) {
        piece(tx + 2, height + 3.26, z + sign * 16, 0.041, 3.19, 0.041, 0x404552);
        piece(tx + 2, height + 4.72, z + sign * 16, 1.34, 0.039, 0.037, 0x423e44);
        for (let l = 0; l < 7; l++)
          piece(tx + 1.4 + l * 0.19, height + 4.72, z + sign * 16, 0.016, 0.018, 0.82 - 0.055 * l, 0x272c36);
      }
    }
    piece(0, -0.193, z + sign * 3.4, 100, 0.37, 21, 0x34393d);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const h = 7 + r() * 8;
      const x = side * (21 + r() * 11),
        z = 18 - i * 13;
      piece(x, h * 0.5 - 1, z, 12, h + 2, 11, 0x7d8290);
      piece(x, h, z, 12.41, 0.4, 11.4, 0x525763);
      for (let j = 0; j < Math.floor(h / 2.95); j++) {
        piece(x - side * 6.25, 2.86 * j + 0.41, z, 1.36, 0.33, 10.8, 0x596370);
        for (let k = -1; k <= 1; k++) {
          const on = r() < 0.23;
          const wx = x - side * 6,
            wz = z + k * 3.5,
            wy = 2.86 * j + 1.66;
          piece(wx, wy, wz, 0.1, 1.44, 2.35, on ? 0xb28964 : 0x4c5a70, 0, on);
          for (const d of [-1, 0, 1]) piece(wx - side * 0.09, wy, wz + d * 1.14, 0.11, 1.54, 0.076, 0x354352);
          piece(wx - side * 0.084, wy + 0.66, wz, 0.22, 0.115, 2.5, 0x314251);
          piece(wx - side * 0.81, wy - 0.31, wz, 0.042, 0.043, 2.64, 0x263445);
          for (let bar = -4; bar <= 4; bar++)
            piece(wx - side * 0.81, wy - 0.73, wz + bar * 0.32, 0.037, 0.81, 0.034, 0x263445);
        }
      }
    }
  }
  for (const [list, m] of [
    [solid, new T.MeshStandardMaterial({ roughness: 0.72, vertexColors: true })],
    [bright, new T.MeshBasicMaterial({ vertexColors: true })],
  ]) {
    const mesh = new T.Mesh(mergeGeometries(list), m);
    mesh.name = 'Back streets · ' + (list === solid ? 'roofscape' : 'windows');
    ctx.scene.add(mesh);
    for (const g of list) g.dispose();
  }
}
