import { rng } from './layout.js';
// Synthesized foley only. No audio context exists until the listener opts in.
export class AlleySound {
  constructor(moisture = () => 0.68) {
    this.moisture = moisture;
    this.enabled = false;
    this.random = rng(4137);
    this.nextDrop = 0;
    this.side = 1;
  }
  // A capture can supply a monotonically increasing schedule time when
  // rendering the same footsteps into a browser OfflineAudioContext.
  now() {
    return this.atTime ?? this.audio.currentTime;
  }
  setup(context) {
    this.audio = context;
    this.out = context.createGain();
    this.out.gain.value = 0;
    this.out.connect(context.destination);
    const n = context.sampleRate * 5;
    this.noise = context.createBuffer(2, n, context.sampleRate);
    for (let i = 0; i < 2; i++) {
      const channel = this.noise.getChannelData(i);
      for (let j = 0; j < n; j++) channel[j] = this.random() * 2 - 1;
    }
    const bed = context.createBufferSource();
    bed.buffer = this.noise;
    bed.loop = true;
    const wind = context.createBiquadFilter();
    wind.type = 'lowpass';
    wind.frequency.value = 590;
    const air = context.createGain();
    air.gain.value = 0.066;
    bed.connect(wind);
    wind.connect(air);
    air.connect(this.out);
    bed.start();
    const gravel = context.createBiquadFilter();
    gravel.type = 'bandpass';
    gravel.frequency.value = 4850;
    gravel.Q.value = 1.6;
    const hiss = context.createGain();
    hiss.gain.value = 0.0029;
    bed.connect(gravel);
    gravel.connect(hiss);
    hiss.connect(this.out);
    this.idle = context.createGain();
    this.idle.gain.value = 0;
    this.engine = context.createStereoPanner();
    this.idle.connect(this.engine);
    this.engine.connect(this.out);
    for (const hz of [38.5, 77.6, 112.3, 154.8]) {
      const motor = context.createOscillator();
      motor.type = 'sine';
      motor.frequency.value = hz;
      const amp = context.createGain();
      amp.gain.value = 25 / hz;
      motor.connect(amp);
      amp.connect(this.idle);
      motor.start();
    }
  }
  async toggle() {
    if (!this.audio) this.setup(new AudioContext());
    const enable = !this.enabled;
    if (enable) await this.audio.resume();
    this.enabled = enable;
    this.fade(enable);
    return enable;
  }
  fade(on) {
    if (!this.out) return;
    const now = this.now();
    this.out.gain.cancelScheduledValues(now);
    this.out.gain.setTargetAtTime(on ? 0.76 : 0, now, on ? 0.26 : 0.035);
  }
  gate(visible) {
    if (!this.audio || !this.enabled) return;
    this.fade(visible);
  }
  pulse(source, volume, start, attack, decay, pan, frequency, q = 0.65) {
    const c = this.audio;
    const out = c.createGain(),
      p = c.createStereoPanner();
    p.pan.value = pan;
    out.gain.setValueAtTime(0.00001, start);
    out.gain.linearRampToValueAtTime(volume, start + attack);
    out.gain.exponentialRampToValueAtTime(0.00001, start + attack + decay);
    if (frequency) {
      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = frequency;
      filter.Q.value = q;
      source.connect(filter);
      filter.connect(out);
    } else source.connect(out);
    out.connect(p);
    p.connect(this.out);
    if (source.buffer) source.start(start, this.random() * 3);
    else source.start(start);
    source.stop(start + attack + decay + 0.02);
  }
  burst(hz, amp, wait, decay, pan, q) {
    const src = this.audio.createBufferSource();
    src.buffer = this.noise;
    this.pulse(src, amp, this.now() + wait, 0.006 + this.random() * 0.01, decay, pan, hz, q);
  }
  drop(hz, gain, delay, pan) {
    const t = this.now() + delay;
    const src = this.audio.createOscillator();
    src.frequency.setValueAtTime(hz, t);
    src.frequency.exponentialRampToValueAtTime(hz * 1.38, t + 0.024);
    this.pulse(src, gain, t, 0.0011, 0.041 + this.random() * 0.042, pan);
  }
  step(s, x, energy) {
    if (!this.enabled) return;
    const a = energy * (0.74 + 0.28 * this.random());
    const pan = this.side * 0.16;
    this.side *= -1;
    const wet = this.moisture(s, x + pan * 0.55);
    this.burst(126 + this.random() * 43, a * (0.64 - 0.09 * wet), 0, 0.19, pan, 1.08);
    this.burst(595 + this.random() * 105, a * 0.11, 0.028, 0.163, pan, 0.9);
    this.burst(2800 + this.random() * 400, a * (0.013 + 0.038 * wet), 0.052, 0.23, pan, 1.2);
    for (let i = 0; i < Math.round(8 * wet); i++)
      this.drop(
        800 + this.random() * 2600,
        a * 0.0047 * wet,
        0.03 + this.random() * 0.085,
        pan + this.random() * 0.14,
      );
  }
  update(p) {
    if (!this.enabled) return;
    const t = this.now();
    const dist = Math.hypot(p.s - 30, p.lateral - 0.46);
    this.idle.gain.setTargetAtTime(0.022 / (1 + dist * dist * 0.08), t, 0.24);
    const dx = Math.cos(p.yaw) * (0.46 - p.lateral) + Math.sin(p.yaw) * (30 - p.s);
    this.engine.pan.setTargetAtTime(Math.max(-0.8, Math.min(0.8, dx / (dist + 0.1))), t, 0.24);
    if (t > this.nextDrop) {
      const pan = this.random() > 0.5 ? 0.79 : -0.75;
      const volume = 0.002 + this.random() ** 3 * 0.013;
      this.burst(2700, volume * 0.9, 0, 0.135, pan, 1.2);
      this.drop(580 + this.random() * 1040, volume, 0.003, pan);
      this.nextDrop = t + 0.26 + this.random() ** 2 * 3.1;
    }
  }
}
