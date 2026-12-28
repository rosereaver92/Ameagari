import * as T from 'three';
import { material } from './utilities-kit.js';

// Preserve independent coatings for the environment probes and lit lenses,
// but put neutral metal and paint in shared, vertex-tinted indexed buffers.
// Group by street section so culling remains useful as the player walks.
export function batchUtilities(ctx, start) {
  const regions = new Map();
  const probes = new Set((ctx.localReflections ?? []).flatMap((p) => p.materials));
  const finishes = [
    material(0xffffff, 0.82, 0.03, { vertexColors: true }),
    material(0xffffff, 0.54, 0.15, { vertexColors: true }),
    material(0xffffff, 0.45, 0.48, { vertexColors: true }),
    material(0xffffff, 0.24, 0.77, { vertexColors: true }),
  ];
  function coating(mat) {
    if (mat.map || mat.transparent || probes.has(mat) || mat.emissive.getHex() !== 0) return mat;
    if (mat.metalness > 0.61) return finishes[3];
    if (mat.metalness > 0.32) return finishes[2];
    return finishes[mat.roughness > 0.65 ? 0 : 1];
  }
  function section(root) {
    if (root.name.startsWith('Utility pole')) {
      const s = -root.position.z;
      return s < 10 ? 'Poles south' : s < 32 ? 'Poles centre' : 'Poles north';
    }
    if (root.name.startsWith('Parked bicycle')) return 'Parked bicycles';
    return root.name;
  }
  const roots = ctx.scene.children.slice(start);
  for (const root of roots) {
    root.updateWorldMatrix(true, true);
    const key = section(root);
    if (!regions.has(key)) regions.set(key, new Map());
    const region = regions.get(key);
    root.traverse((mesh) => {
      if (!mesh.isMesh) return;
      const finish = coating(mesh.material);
      if (!region.has(finish)) region.set(finish, { meshes: [], vertices: 0, indices: 0 });
      const dst = region.get(finish);
      const n = mesh.geometry.attributes.position.count;
      dst.meshes.push(mesh);
      dst.vertices += n;
      dst.indices += mesh.geometry.index?.count ?? n;
    });
  }
  const p = new T.Vector3(),
    normalMatrix = new T.Matrix3();
  for (const [name, materials] of regions)
    for (const [finish, part] of materials) {
      const xyz = new Float32Array(part.vertices * 3),
        normal = new Float32Array(xyz.length);
      const uv = new Float32Array(part.vertices * 2);
      const color = finish.vertexColors ? new Float32Array(xyz.length) : null;
      const Index = part.vertices < 65535 ? Uint16Array : Uint32Array;
      const indices = new Index(part.indices);
      let offset = 0,
        index = 0;
      for (const src of part.meshes) {
        const shape = src.geometry;
        const a = shape.attributes;
        const count = a.position.count;
        const matrix = src.matrixWorld;
        normalMatrix.getNormalMatrix(matrix);
        for (let j = 0; j < count; j++) {
          const n = offset + j;
          p.fromBufferAttribute(a.position, j)
            .applyMatrix4(matrix)
            .toArray(xyz, 3 * n);
          p.fromBufferAttribute(a.normal, j)
            .applyNormalMatrix(normalMatrix)
            .toArray(normal, 3 * n);
          uv[2 * n] = a.uv.getX(j);
          uv[2 * n + 1] = a.uv.getY(j);
          if (color) {
            if (a.color) p.fromBufferAttribute(a.color, j).toArray(color, 3 * n);
            else src.material.color.toArray(color, 3 * n);
          }
        }
        const n = shape.index?.count ?? count;
        if (shape.index) for (let j = 0; j < n; j++) indices[index++] = offset + shape.index.getX(j);
        else for (let j = 0; j < n; j++) indices[index++] = offset + j;
        offset += count;
      }
      const geometry = new T.BufferGeometry();
      geometry.setAttribute('position', new T.BufferAttribute(xyz, 3));
      geometry.setAttribute('normal', new T.BufferAttribute(normal, 3));
      geometry.setAttribute('uv', new T.BufferAttribute(uv, 2));
      if (color) geometry.setAttribute('color', new T.BufferAttribute(color, 3));
      geometry.setIndex(new T.BufferAttribute(indices, 1));
      geometry.computeBoundingBox();
      geometry.computeBoundingSphere();
      const mesh = new T.Mesh(geometry, finish);
      mesh.castShadow = !finish.transparent;
      mesh.receiveShadow = true;
      mesh.userData.batched = true;
      mesh.name = name;
      ctx.scene.add(mesh);
    }
  ctx.scene.remove(...roots);
}
