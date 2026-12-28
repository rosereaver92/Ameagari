import * as T from 'three';

export function rng(seed) {
  let n = seed | 0;
  return () => {
    n = (n + 0x6d2b79f5) | 0;
    let v = Math.imul(n ^ (n >>> 15), 1 | n);
    v ^= v + Math.imul(v ^ (v >>> 7), 61 | v);
    return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
  };
}

export function lane(s) {
  // Flat enough in front for the headlamps to be visible across the bend.
  return (
    1.77 * (1 + Math.tanh((s - 24) / 11)) -
    4.18 * (1 + Math.tanh((s - 54) / 7)) -
    2.92 * (1 + Math.tanh((-s - 14) / 6)) +
    0.11 * Math.sin(s * 0.195)
  );
}

export const yaw = (s) => -Math.atan((lane(s + 0.05) - lane(s - 0.05)) * 10);
export const pos = (s, lateral = 0, y = 0) => new T.Vector3(lane(s) + lateral, y, -s);

export const poles = [
  [-17, -1, 1],
  [-10, 1, 0],
  [-4, -1, 0],
  [4.5, 1, 1],
  [12.4, -1, 1],
  [20.4, 1, 0],
  [25.9, -1, 1],
  [34, 1, 1],
  [41.9, -1, 0],
  [47.5, 1, 1],
  [55, -1, 1],
  [63, 1, 0],
  // Terminal supports on the shoulders of the two cross streets.
  [-23.14, 1, 0],
  [70.73, -1, 0],
].map(([s, side, lamp]) => ({ s, side, lamp: Boolean(lamp) }));

// Survey offsets fitted by tools/fit-lots.mjs. A house has to fit all the
// way to its rear eaves, especially on the inside of a tight bend. Coordinates
// are station adjustment, yaw correction, frontage reduction, and setback.
const surveyAdjustments = {
  0: [-0.143, 0.2372, 0.05, 0.042],
  1: [-0.057, 0.101, 0.167, 0.439],
  5: [-0.102, 0.0858, 0.379, 0],
  6: [-0.065, 0.0639, 0.511, 0.008],
  7: [0.029, -0.0275, 0.54, 0],
  8: [0.163, -0.3179, 0.445, 0.861],
  9: [0.149, -0.1223, 0.123, 0.174],
  15: [0.004, 0.004, 0.147, 0],
  16: [0.06, 0.0537, 0.096, 0.027],
  20: [-0.09, -0.1779, 0.033, 0.059],
  21: [0.09, 0.1724, 0.033, 0],
};
export function houseFrame(ctx, plot) {
  const { s, w, side, fit = [0, 0, 0, 0] } = plot;
  const [offset, turn, shorten, shift] = fit;
  const origin = ctx.pos(s, side * shift);
  origin.z -= offset;
  return {
    origin,
    angle: ctx.yaw(s) + turn,
    offset,
    shellWidth: w - 1.433 - shorten,
    serviceX: -((w - shorten) * 0.5 - 1.03),
  };
}
export const plots = [];
for (const side of [-1, 1]) {
  const rand = rng(side < 0 ? 942 : 15);
  let edge = side === -1 ? -21 : -22.65;
  for (let index = 0; index < 11; index++) {
    const w = 7.72 + rand() * 1.54;
    const s = edge + w / 2;
    let gate = (rand() > 0.5 ? 1 : -1) * (w * 0.5 - 1.35 - rand() * 0.88);
    if (poles.some((p) => p.side === side && Math.abs(p.s - s - gate) < 1.34)) gate = -gate;
    const wall = 2.5 + 0.245 * rand();
    const front = 3.92 + 1.41 * rand();
    const fit = surveyAdjustments[index + (side > 0 ? 11 : 0)];
    plots.push({ index, side, s, w, gate, wall, front, fit });
    edge += w;
  }
}
export function layout(scene) {
  function group(s, lateral = 0, y = 0) {
    const g = new T.Group();
    g.position.copy(pos(s, lateral, y));
    g.rotation.y = yaw(s);
    scene.add(g);
    return g;
  }
  return { scene, plots, poles, lane, yaw, pos, rng, group };
}
