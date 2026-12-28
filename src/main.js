import { makeRenderer, qualityModes } from './renderer.js';
import { Walker } from './walker.js';
import { attachControls } from './controls.js';
const $ = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
const qa = query.has('qa');
const coarse = matchMedia('(pointer:coarse)').matches;
const requested = query.get('quality');
const flags = {
  resize: true,
  mode: Object.hasOwn(qualityModes, requested) ? requested : coarse ? 'eco' : 'high',
  snap: true,
  photo: null,
};
let crashed = false;
function fail(e) {
  crashed = true;
  const message = e?.message || String(e);
  console.error(e);
  $('loader').classList.remove('done');
  $('loader').hidden = false;
  $('status').hidden = true;
  $('hud').hidden = true;
  $('progress').hidden = true;
  $('loadError').hidden = false;
  $('loadError').textContent = message;
  $('retry').hidden = false;
  $('retry').onclick = () => location.reload();
  window.ameError = message;
}
function progress(n) {
  $('progress').value = n;
  $('status').textContent =
    n < 0.3
      ? 'Preparing the street'
      : n < 0.61
        ? 'Building the neighbourhood'
        : n < 0.8
          ? 'Tracing reflections'
          : 'Adjusting the lens';
}
async function start() {
  const stamp = performance.now();
  const canvas = $('scene');
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    fail(new Error('The graphics context was lost. Close other GPU-intensive tabs and try again.'));
  });
  const rig = await makeRenderer(canvas, progress, flags.mode, qa);
  const walker = new Walker(rig.ctx.obstacles);
  const controls = attachControls(rig, walker, flags);
  const timing = [];
  const resize = () => {
    rig.resize(innerWidth, innerHeight, flags.mode);
    flags.resize = false;
  };
  window.addEventListener('resize', () => {
    flags.resize = true;
  });
  let previous = 0,
    time = 0;
  let still = 0,
    frameNumber = 0,
    paused = false;
  const draw = (dt, snap) => {
    if (flags.resize) resize();
    const pose = walker.positionCamera(rig.camera);
    rig.draw(dt, time, snap);
    frameNumber++;
    controls.tick(pose);
    if (flags.photo) {
      flags.photo();
      flags.photo = null;
    }
    return pose;
  };
  const loop = (now) => {
    if (crashed) return;
    const elapsed = (now - previous) / 1000;
    if (document.hidden || paused) {
      previous = now;
      requestAnimationFrame(loop);
      return;
    }
    const busy =
      walker.guide ||
      walker.keys.size ||
      walker.stick.x ||
      walker.stick.y ||
      Math.abs(walker.pitch - walker.targetPitch) > 0.0001 ||
      Math.abs(walker.yaw - walker.targetYaw) > 0.0001;
    if (busy || flags.snap || flags.resize || flags.photo) still = 0;
    if (still > 2.9 && !qa && elapsed < 0.063) {
      requestAnimationFrame(loop);
      return;
    }
    previous = now;
    const dt = Math.max(0.001, Math.min(0.1, elapsed));
    time += dt;
    walker.update(dt);
    const pose = draw(dt, flags.snap);
    flags.snap = false;
    if (pose.walking) still = 0;
    else still += dt;
    if (qa && elapsed > 0) {
      timing.push(elapsed * 1000);
      if (timing.length > 1200) timing.shift();
    }
    requestAnimationFrame(loop);
  };
  if (crashed) return;
  draw(0, true);
  progress(1);
  if (qa) {
    // Deliberately opt-in inspection hooks for repeatable off-screen captures.
    // These drive exactly the renderer and movement code used in interactive play.
    window.ame = {
      rig,
      audio: controls.audio,
      walker,
      flags,
      timing,
      get paused() {
        return paused;
      },
      set paused(v) {
        paused = v;
        previous = performance.now();
      },
      pose: () => walker.pose(),
      info: () => ({ ...rig.report(), pose: walker.pose(), frameNumber }),
      draw: (dt = 0, snap = true) => draw(dt, snap),
      goto(p) {
        walker.teleport(p);
        time = 0;
        return draw(0, true);
      },
      frame(dt) {
        time += dt;
        walker.update(dt);
        return draw(dt, false);
      },
      walkFor(sec, dt = 1 / 60) {
        for (let i = 0; i < Math.round(sec / dt); i++) walker.update(dt);
        time += sec;
        return draw(sec, true);
      },
    };
  }
  $('hud').hidden = false;
  $('loader').classList.add('done');
  setTimeout(() => {
    $('loader').hidden = true;
  }, 680);
  if (coarse) controls.notice('Left side to walk · Right side to look', 4800);
  previous = performance.now();
  window.ameLoaded = Math.round(previous - stamp);
  requestAnimationFrame(loop);
}
start().catch(fail);
