import * as T from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
export const asset = (path) => globalThis.AME_ASSETS?.[path] || './' + path;
export async function loadTextures() {
  const loader = new T.TextureLoader();
  const maps = new Map();
  const names = ['asphalt', 'patch', 'plaster', 'wood', 'metal', 'bark', 'concrete'];
  const keys = [...names, ...names.map((n) => n + '-n'), 'asphalt-arh'];
  await Promise.all(
    keys.map(async (key) => {
      const t = await loader.loadAsync(asset('surface/' + key + '.webp')).catch(() => {
        throw Error('Could not read the ' + key + ' material. Please open a complete copy of Ameagari.html.');
      });
      t.name = key;
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.colorSpace = names.includes(key) ? T.SRGBColorSpace : T.NoColorSpace;
      t.anisotropy = key.includes('asphalt') ? 12 : 6;
      maps.set(key, t);
    }),
  );
  return { tex: (k) => maps.get(k), normal: (k) => maps.get(k + '-n') };
}
export function loadPanorama() {
  return new HDRLoader().loadAsync(asset('dusk.hdr'));
}
