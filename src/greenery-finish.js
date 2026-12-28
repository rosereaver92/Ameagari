import * as T from 'three';

// A shared slip/stain field for pots and the handles of the watering cans.
// Vertex colours supply the clay and glaze hues. Horizontal phase varies per pot.
export function potteryTexture(rand) {
  const tile = document.createElement('canvas');
  const n = 512;
  tile.width = tile.height = n;
  const g = tile.getContext('2d');
  const phase = g.createImageData(n, n);
  const a = phase.data;
  const lut = Float32Array.from({ length: 256 * 256 }, rand);
  const mix = (x, y, t) => x * (1 - t) + y * t;
  const sample = (x, y) => lut[(x & 255) + 256 * (y & 255)];
  function noise(x, y) {
    const i = Math.floor(x),
      j = Math.floor(y);
    let u = x - i,
      v = y - j;
    u = u * u * (3 - 2 * u);
    v = v * v * (3 - 2 * v);
    return mix(mix(sample(i, j), sample(i + 1, j), u), mix(sample(i, j + 1), sample(i + 1, j + 1), u), v);
  }
  for (let y = 0; y < n; y++) {
    const v = y / n;
    for (let x = 0; x < n; x++) {
      const u = x / n,
        i = (x + n * y) * 4;
      const grain = rand();
      const broad = noise(u * 16, v * 5);
      const pool = noise(u * 64, v * 33);
      const thin = noise(u * 128, v * 5);
      const stain = (1 - broad) * Math.max(0, thin - 0.5) * 95;
      const speck = grain < 0.018 ? 63 : 0;
      const lime = Math.max(0, noise(u * 32, v * 18) - 0.45) * Math.max(0, v - 0.38) * 79;
      const base = 220 + grain * 21 - stain + pool * 23 - speck + lime;
      const moss = Math.max(0, v - 0.53) * noise(u * 64, v * 43) * broad * 94;
      a[i] = base - moss;
      a[i + 1] = base - moss * 0.46;
      a[i + 2] = base - 5 - moss;
      a[i + 3] = 255;
    }
  }
  g.putImageData(phase, 0, 0);
  const texture = new T.CanvasTexture(tile);
  texture.colorSpace = T.SRGBColorSpace;
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.name = 'Thrown slip · mineral stains and drip marks';
  return texture;
}
