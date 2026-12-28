import * as T from 'three';
import { creepers } from './greenery-creepers.js';
import { potteryTexture } from './greenery-finish.js';
import { GardenBatch } from './greenery-geo.js';
import { beds } from './greenery-pots.js';
import { paintSprays } from './greenery-sprays.js';
import { tree } from './greenery-trees.js';

function gardenFinishes(ctx) {
  const materials = {
    wood: new T.MeshStandardMaterial({
      name: 'Bark · rain darkened',
      vertexColors: true,
      map: ctx.tex('bark'),
      normalMap: ctx.normal('bark'),
      normalScale: new T.Vector2(0.84, 0.84),
      roughness: 0.84,
    }),
    crock: new T.MeshStandardMaterial({
      name: 'Ceramic · oxidised garden ware',
      vertexColors: true,
      map: potteryTexture(ctx.rng(7512)),
      normalMap: ctx.normal('plaster'),
      normalScale: new T.Vector2(0.14, 0.14),
      roughness: 0.48,
    }),
    sprays: new T.MeshStandardMaterial({
      name: 'Foliage · leaf and needle clusters',
      vertexColors: true,
      ...paintSprays(ctx.rng(4787)),
      normalScale: new T.Vector2(0.47, 0.47),
      alphaTest: 0.26,
      side: T.DoubleSide,
      roughness: 0.47,
    }),
  };
  materials.sprays.userData.foliage = true;
  return materials;
}
export function buildGreenery(ctx, materials = gardenFinishes(ctx)) {
  const inventory = { trees: {}, planters: 0, troughs: 0, wateringCans: 0, ivy: 0 };
  const sections = new Map();
  for (const p of ctx.plots) {
    const section = Math.floor((p.s + 21) / 17);
    if (!sections.has(section))
      sections.set(section, {
        wood: new GardenBatch(),
        crock: new GardenBatch(),
        sprays: new GardenBatch(),
      });
    const batch = sections.get(section);
    for (const part of Object.values(batch)) part.setPlot(ctx, p);
    // Seeds are independent by plot and layer: trimming a single tree must
    // not rearrange somebody else's pots (or move the other trees).
    for (const [build, seed] of [
      [tree, 473],
      [beds, 5201],
      [creepers, 29851],
    ]) {
      const rand = ctx.rng(seed + p.index * 137 + p.side * 57);
      const R = (a, b) => a + (b - a) * rand();
      const pick = (array) => array[Math.floor(rand() * array.length)];
      build({ ...batch, p, ctx, inventory, rand, pick, R, far: p.s < -13 || p.s > 53 });
    }
  }
  for (const [index, batch] of sections) {
    for (const [key, part] of Object.entries(batch)) {
      part.bake(ctx.scene, materials[key], `Garden ${index} · ${key}`);
    }
  }
  return inventory;
}
