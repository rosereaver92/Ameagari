import { plots, lane } from '../src/layout.js';
import { boxFor, gap, survey } from './lots.mjs';

// A small geometric layout tool used during the survey. It solves the
// clearance constraint between adjacent rotated eaves. Movement is distributed
// over angle and offset first, before reducing a house's front width.
const keys = [0, 1, 5, 6, 7, 8, 9, 15, 16, 20, 21];
const x = plots.map(() => [0, 0, 0, 0]);
const weights = plots.map((_p, i) => {
  if (!keys.includes(i)) return [0, 0, 0, 0];
  const corner = [0, 1, 8, 20, 21].includes(i);
  return [corner ? 0.35 : 0.23, corner ? 0.134 : 0.061, 0.29, 0.49];
});
const checks = [];
for (let i = 0; i < plots.length; i++) {
  const p = plots[i];
  const box = (j) => boxFor(plots[j], x[j]);
  if (p.index) checks.push([[i - 1, i], () => gap(box(i - 1), box(i)) - 0.106]);
  if (keys.includes(i))
    checks.push([
      [i],
      () => {
        const walls = boxFor(p, x[i], 0.023, 0.03);
        let margin = Infinity;
        for (const [xx, s] of walls.slice(0, 2)) margin = Math.min(margin, p.side * (xx - lane(s)));
        return margin - Math.max(p.wall + 1.031, 3.795);
      },
    ]);
}
const clamp = (v, bottom, top) => Math.min(top, Math.max(bottom, v));
function pass(relax) {
  for (const [indices, f] of checks) {
    const c = f();
    if (c >= -0.00002) continue;
    let norm = 0;
    const steps = [];
    for (const k of indices) {
      const params = x[k];
      for (let j = 0; j < 4; j++)
        if (weights[k][j]) {
          params[j] += 0.00001;
          const slope = (f() - c) / 0.00001;
          params[j] -= 0.00001;
          if (j > 1 && slope < 0 && params[j] === 0) continue;
          const step = slope * weights[k][j] ** 2;
          norm += step * slope;
          steps.push([params, j, step]);
        }
    }
    for (const [params, j, v] of steps)
      params[j] = clamp(
        params[j] - (0.84 * c * v) / Math.max(0.0000001, norm),
        [-0.7, -0.41, 0, 0][j],
        [0.7, 0.41, 0.55, 1.39][j],
      );
  }
  for (const params of x) for (let j = 0; j < 4; j++) params[j] *= 1 - relax;
}
for (let i = 0; i < 680; i++) pass(i < 470 ? 0.076 * (1 - i / 470) ** 2 : 0);
for (const v of x) for (let j = 0; j < 4; j++) v[j] = Number(v[j].toFixed(j === 1 ? 4 : 3));
console.log(JSON.stringify(Object.fromEntries(keys.map((i) => [i, x[i]]))));
const report = survey(x);
console.table(
  report
    .filter((p) => keys.includes(p.i) || p.roofGap < 0.06)
    .map(({ i, roofGap, wallGap, frontGap, minFront }) => ({
      i,
      gap: roofGap.toFixed(2),
      shell: wallGap.toFixed(2),
      yard: frontGap.toFixed(2),
      setback: minFront.toFixed(2),
    })),
);
