// A single bilateral pass over the six neighbours of each irradiance probe.
// Never filter between packed planes, through abrupt changes of visibility,
// or across the volume boundaries.
export function filterVolume(raw, { width: w, height: h, depth: d }) {
  if (raw.length !== w * h * d * 12) throw new RangeError('Unexpected volume length');
  const out = Buffer.from(raw),
    plane = w * h * 4,
    offsets = [4, -4, w * 4, -w * 4, plane * 3, -plane * 3];
  const sum = new Float64Array(12);
  for (let z = 1; z < d - 1; z++)
    for (let y = 1; y < h - 1; y++)
      for (let x = 1; x < w - 1; x++) {
        const i = ((z * h * 3 + y) * w + x) * 4;
        for (let b = 0; b < 3; b++) for (let c = 0; c < 4; c++) sum[b * 4 + c] = raw[i + b * plane + c];
        let weight = 1;
        for (const delta of offsets) {
          const j = i + delta;
          const diffSky = Math.abs(raw[i + 2] - raw[j + 2]) + Math.abs(raw[i + 1] - raw[j + 1]);
          const diffBounce = Math.abs(raw[i + 3] - raw[j + 3]) + Math.abs(raw[i + plane] - raw[j + plane]);
          const coeff = 0.32 * Math.exp(-diffSky / 42 - diffBounce / 54);
          for (let b = 0; b < 3; b++)
            for (let c = 0; c < 4; c++) sum[b * 4 + c] += coeff * raw[j + b * plane + c];
          weight += coeff;
        }
        for (let b = 0; b < 3; b++)
          for (let c = 0; c < 4; c++) out[i + b * plane + c] = Math.round(sum[b * 4 + c] / weight);
      }
  return out;
}
