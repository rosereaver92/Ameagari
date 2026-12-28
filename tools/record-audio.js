// Render the game's original environmental foley at the same gait and
// time as the recorded playthrough, independent of screen-capture speed.
window.renderFoley = async ({ total, delay, fps }) => {
  const sampleRate = 48000,
    frames = Math.round((sampleRate * total) / fps);
  const c = new OfflineAudioContext(2, frames, sampleRate);
  const { ctx } = window.ame.rig;
  const { audio, walker } = window.ame;
  const f = new audio.constructor(audio.moisture);
  f.setup(c);
  f.enabled = true;
  f.atTime = 0;
  f.fade(true);
  const walk = new walker.constructor(ctx.obstacles);
  let steps = 0,
    end = -1;
  walk.onStep = (...args) => {
    f.step(...args);
    steps++;
  };
  walk.onEnd = () => {
    end = f.atTime;
  };
  for (let i = 0; i < total; i++) {
    f.atTime = i / fps;
    if (i === delay) walk.toggleWalk();
    walk.update(1 / fps);
    f.update(walk.pose());
  }
  f.atTime = total / fps - 0.31;
  f.fade(false);
  const buffer = await c.startRendering();
  let sum = 0,
    peak = 0;
  const channels = [buffer.getChannelData(0), buffer.getChannelData(1)];
  for (const ch of channels)
    for (const v of ch) {
      sum += v * v;
      peak = Math.max(peak, Math.abs(v));
    }
  const rms = Math.sqrt(sum / (frames * 2));
  if (!Number.isFinite(peak) || peak < 0.0005 || peak > 0.96 || rms < 0.0001 || end < 0 || end > total / fps)
    throw Error('Check foley levels or duration');
  const gain = Math.min(6.7, 0.74 / peak, 0.037 / rms);
  const bytes = new Uint8Array(frames * 4);
  const view = new DataView(bytes.buffer);
  for (let i = 0; i < frames; i++)
    for (let j = 0; j < 2; j++) view.setInt16(i * 4 + j * 2, Math.round(32767 * gain * channels[j][i]), true);
  for (let k = 0; k < bytes.length; k += 49152) {
    const chunk = bytes.subarray(k, k + 49152);
    await window.sendFoley(btoa(String.fromCharCode(...chunk)));
  }
  return { frames, sampleRate, steps, peak, rms, gain, renderedPeak: peak * gain, end };
};
