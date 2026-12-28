import { lane, yaw } from './layout.js';
const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
const smooth = (a, b, t) => {
  const u = clamp((t - a) / (b - a), 0, 1);
  return u * u * (3 - 2 * u);
};
const ease = (a, b, speed, dt) => a + (b - a) * (1 - Math.exp(-speed * dt));
const nearAngle = (a, b) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a));
export const limits = { start: -9, end: 47, width: 1.524, height: 1.625 };
export const defaultPose = { s: -0.72, lateral: 0.018, pitch: 0.036, yaw: -0.063, eye: limits.height };
// Includes the bumper and the swept area of both wing mirrors plus shoulder room.
// The keeper uses substeps, including when a tab catches up after a long frame.
const car = { s: 29.985, lateral: 0.48, halfWidth: 0.958, halfLength: 1.823 };
const bodyRadius = 0.212;
export function slide(from, to, obstacles = []) {
  to.s = clamp(to.s, limits.start, limits.end);
  to.x = lane(to.s) + clamp(to.x - lane(to.s), -limits.width, limits.width);
  for (const o of [car, ...obstacles]) {
    const s0 = o.s - o.halfLength - bodyRadius,
      s1 = o.s + o.halfLength + bodyRadius;
    const minX = o.lateral - o.halfWidth - bodyRadius,
      maxX = o.lateral + o.halfWidth + bodyRadius;
    const x = to.x - lane(to.s),
      before = from.x - lane(from.s);
    if (to.s <= s0 || to.s >= s1 || x <= minX || x >= maxX) continue;
    if (before <= minX + 0.00001) to.x = lane(to.s) + minX;
    else if (before >= maxX - 0.00001) to.x = lane(to.s) + maxX;
    else if (from.s <= s0 + 0.00001) to.s = s0;
    else if (from.s >= s1 - 0.00001) to.s = s1;
    else to.x = lane(to.s) + minX;
  }
  return to;
}
export function guideOffset(s) {
  const u = smooth(21.3, 27.5, s) * (1 - smooth(32.4, 37.7, s));
  return (0.16 * Math.sin(0.285 * s) - 0.071 * Math.sin(0.63 * s)) * (1 - u) - 1.11 * u;
}
export class Walker {
  constructor(obstacles = []) {
    this.obstacles = obstacles;
    this.keys = new Set();
    this.stick = { x: 0, y: 0 };
    this.sensitivity = 1;
    this.steady = false;
    this.onStep = () => {};
    this.onEnd = () => {};
    this.teleport();
  }
  teleport(pose = {}) {
    const p = { ...defaultPose, ...pose };
    this.s = p.s;
    this.x = lane(p.s) + p.lateral;
    this.pitch = this.targetPitch = p.pitch;
    this.yaw = this.targetYaw = p.yaw;
    this.vx = this.vs = this.energy = this.phase = this.travel = 0;
    this.nextStep = 0.48;
    this.eye = p.eye;
    this.guide = 0;
    this.stopKeys();
  }
  stopKeys() {
    this.keys.clear();
    this.stick.x = 0;
    this.stick.y = 0;
  }
  look(dx, dy) {
    this.guide = 0;
    this.targetYaw -= dx * 0.00239 * this.sensitivity;
    this.targetPitch = clamp(this.targetPitch - dy * 0.00216 * this.sensitivity, -1.34, 1.34);
  }
  toggleWalk() {
    if (this.guide) {
      this.guide = 0;
      return;
    }
    this.guide = this.s > limits.end - 1 ? -1 : this.s < limits.start + 1 ? 1 : Math.cos(this.yaw) < 0 ? -1 : 1;
    this.stopKeys();
  }
  turn() {
    this.guide = 0;
    this.targetYaw = nearAngle(this.yaw, yaw(this.s) + (Math.cos(this.yaw) > 0 ? Math.PI : 0));
    this.targetPitch = 0.023;
  }
  update(dt) {
    dt = clamp(dt, 0, 0.1);
    const held = (k) => Number(this.keys.has(k));
    const forward = held('KeyW') - held('KeyS') + this.stick.y;
    const strafe = held('KeyD') - held('KeyA') + this.stick.x;
    const turn = held('ArrowLeft') - held('ArrowRight'),
      tilt = held('ArrowUp') - held('ArrowDown');
    if (forward || strafe || turn || tilt) this.guide = 0;
    this.targetYaw += turn * dt * 1.52;
    this.targetPitch = clamp(this.targetPitch + tilt * dt * 1.14, -1.34, 1.34);
    let goalX, goalS;
    if (this.guide) {
      const sign = this.guide;
      const s = this.s;
      const limit = sign > 0 ? limits.end : limits.start;
      const remaining = Math.abs(limit - s);
      const near = s + 0.8 * sign,
        far = s + sign * 7;
      const path = lane(near) + guideOffset(near);
      const xLook = lane(far) + 0.25 * guideOffset(far);
      const pan = Math.atan2(this.x - xLook, 7 * sign);
      this.targetYaw = nearAngle(this.yaw, pan + 0.099 * Math.sin(s * 0.53) + 0.045 * Math.sin(s * 0.82));
      this.targetPitch = 0.026 + Math.sin(0.36 * s + 0.55) * 0.046 + Math.cos(0.72 * s) * 0.017;
      const speed = (1.34 + 0.076 * Math.cos(s * 0.275)) * Math.min(1, remaining * 1.5);
      goalX = clamp((path - this.x) * 1.62, -1.15, 1.15);
      goalS = sign * speed;
      if (remaining < 0.082) {
        this.guide = 0;
        this.onEnd();
      }
    } else {
      const k =
        (held('ShiftLeft') || held('ShiftRight') ? 2.54 : 1.515) / Math.max(1, Math.hypot(strafe, forward));
      goalX = (Math.cos(this.yaw) * strafe - Math.sin(this.yaw) * forward) * k;
      goalS = (Math.sin(this.yaw) * strafe + Math.cos(this.yaw) * forward) * k;
    }
    const response = this.guide ? 3.13 : 22.2;
    this.yaw = ease(this.yaw, this.targetYaw, response, dt);
    this.pitch = ease(this.pitch, this.targetPitch, response, dt);
    this.vs = ease(this.vs, goalS, 12, dt);
    this.vx = ease(this.vx, goalX, 12, dt);
    if (Math.abs(this.vs) + Math.abs(this.vx) < 0.00015) {
      this.vs = 0;
      this.vx = 0;
    }
    const oldS = this.s,
      oldX = this.x;
    const steps = Math.max(1, Math.ceil(dt / 0.016));
    for (let i = 0; i < steps; i++) {
      const to = slide(
        this,
        { s: this.s + (this.vs * dt) / steps, x: this.x + (this.vx * dt) / steps },
        this.obstacles,
      );
      this.x = to.x;
      this.s = to.s;
    }
    const moved = Math.hypot(this.x - oldX, this.s - oldS);
    this.energy = ease(this.energy, Math.min(1.34, moved / Math.max(0.0001, dt * 1.5)), 10, dt);
    this.travel += moved;
    this.phase += moved * (Math.PI / 0.735);
    if (this.travel >= this.nextStep) {
      this.onStep(this.s, this.x, this.energy);
      this.nextStep += 0.735;
    }
  }
  pose() {
    const stride = this.phase;
    const amount = this.steady ? 0 : this.energy;
    const side = amount * (0.018 * Math.sin(stride) + 0.0023 * Math.sin(stride * 3.2));
    return {
      s: this.s,
      x: this.x,
      lateral: this.x - lane(this.s),
      eye: this.eye + amount * (0.018 * Math.sin(stride * 2 - 0.42) + 0.0034 * Math.cos(stride * 4.1)),
      sway: side,
      yaw: this.yaw + amount * 0.0017 * Math.cos(stride),
      pitch: this.pitch + amount * (0.0038 * Math.sin(stride * 2 + 0.7) + 0.00092 * Math.sin(stride * 5.061)),
      roll: amount * (0.0042 * Math.sin(stride - 0.36) + 0.00081 * Math.sin(stride * 3.06)),
      walking: this.energy > 0.055,
      guide: this.guide,
      distance: this.travel,
    };
  }
  positionCamera(camera) {
    const p = this.pose();
    camera.position.set(p.x + p.sway * Math.cos(p.yaw), p.eye, -p.s - p.sway * Math.sin(p.yaw));
    camera.rotation.set(p.pitch, p.yaw, p.roll, 'YXZ');
    return p;
  }
}
