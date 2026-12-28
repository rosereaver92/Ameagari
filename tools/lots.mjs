import { plots, rng, yaw, lane } from '../src/layout.js';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// On the two bends a house perpendicular to the local centreline may have
// its rear eaves run into the next house. Check the full rotated roof envelope.
export function boxFor(p, params = [0, 0, 0, 0], extra = 0.53, back = 0.94) {
  const [offset, turn, shorten, shift] = params;
  const r = rng(190805 + (p.index + (p.side > 0 ? 11 : 0)) * 977);
  r();
  const a = yaw(p.s) + turn;
  const c = Math.cos(a),
    q = Math.sin(a);
  const d = 6.754 + r() * 1.923;
  const w = (p.w - 1.433 - shorten) * 0.5 + extra;
  const x0 = lane(p.s) + p.side * shift;
  return [
    [-w, p.front - back],
    [w, p.front - back],
    [w, p.front + d + back],
    [-w, p.front + d + back],
  ].map(([x, z]) => [x0 + p.side * (c * z + q * x), p.s + offset + p.side * (z * q - x * c)]);
}

export function gap(a, b) {
  let space = -Infinity;
  for (const rect of [a, b])
    for (let i = 0; i < 2; i++) {
      const dx = rect[i][0] - rect[i + 1][0],
        ds = rect[i][1] - rect[i + 1][1];
      const m = Math.hypot(dx, ds);
      let amin = Infinity,
        amax = -Infinity,
        bmin = Infinity,
        bmax = -Infinity;
      for (let j = 0; j < 4; j++) {
        const av = a[j][0] * dx + a[j][1] * ds,
          bv = b[j][0] * dx + b[j][1] * ds;
        amin = Math.min(av, amin);
        amax = Math.max(av, amax);
        bmin = Math.min(bv, bmin);
        bmax = Math.max(bv, bmax);
      }
      space = Math.max(space, (amin - bmax) / m, (bmin - amax) / m);
    }
  return space;
}

export function survey(solution) {
  return plots.map((p, i) => {
    const roof = boxFor(p, solution[i]),
      walls = boxFor(p, solution[i], 0.023, 0.03);
    const previous = plots[i - 1];
    const roofGap = p.index ? gap(roof, boxFor(previous, solution[i - 1])) : Infinity;
    const wallGap = p.index ? gap(walls, boxFor(previous, solution[i - 1], 0.023, 0.03)) : Infinity;
    const minFront = Math.min(...walls.slice(0, 2).map(([x, s]) => p.side * (x - lane(s))));
    const frontGap = minFront - p.wall;
    return { i, roofGap, wallGap, frontGap, minFront, roof };
  });
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const fix = (n) => (Number.isFinite(n) ? Number(n.toFixed(3)) : null);
  const report = survey(plots.map((p) => p.fit));
  console.table(
    report.map(({ i, roofGap, wallGap, frontGap, minFront }) => ({
      i,
      eaves: fix(roofGap),
      building: fix(wallGap),
      toBoundary: fix(frontGap),
      toCentre: fix(minFront),
    })),
  );
}
