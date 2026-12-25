/** Rain and thunder made from noise in the browser: no audio files. */
const RAIN = 0.3;
const WHISPER = 0.04;
const LOOP_SECONDS = 8;

const white = () => Math.random() * 2 - 1;

/** Pink noise with tiny drops in it. The end is blended into the start, so the loop has no seam. */
function rainChannel(rate: number) {
  const n = Math.floor(rate * LOOP_SECONDS);
  const seam = Math.floor(rate * 0.5);
  const raw = new Float32Array(n + seam);
  let a = 0, b = 0, c = 0, drop = 0, decay = 0;
  for (let i = 0; i < raw.length; i++) {
    const w = white();
    a = 0.99765 * a + w * 0.099046;
    b = 0.963 * b + w * 0.2965164;
    c = 0.57 * c + w * 1.0526913;
    if (Math.random() < 45 / rate) {
      drop = Math.random() ** 3 * 0.5;
      decay = Math.exp(-1 / (rate * (0.001 + Math.random() * 0.004)));
    }
    drop *= decay;
    raw[i] = (a + b + c + w * 0.1848) * 0.12 + drop * white();
  }
  const out = raw.slice(0, n);
  for (let i = 0; i < seam; i++) {
    const f = i / seam;
    out[i] = raw[i] * Math.sqrt(f) + raw[n + i] * Math.sqrt(1 - f);
  }
  return out;
}

function rumbleChannel(rate: number) {
  const out = new Float32Array(rate * 7);
  let last = 0;
  for (let i = 0; i < out.length; i++) {
    last = (last + 0.02 * white()) / 1.02;
    out[i] = last * 3.5;
  }
  return out;
}

export class RainSound {
  onPlaying: (on: boolean) => void = () => {};
  private create: () => AudioContext;
  private ctx: AudioContext | null = null;
  private bus: GainNode | null = null;
  private rain: GainNode | null = null;
  private rumble: AudioBuffer | null = null;
  private wanted = false;
  private playing = false;
  private ducked = false;

  constructor(create: () => AudioContext) {
    this.create = create;
  }

  /** Safe to call again. Until the browser allows sound the context stays suspended and nothing is reported. */
  start() {
    this.wanted = true;
    if (!this.ctx) this.build();
    if (this.ctx!.state === 'running') this.arrive();
    else void this.ctx!.resume().catch(() => {});
  }

  stop() {
    this.wanted = false;
    if (!this.playing) return;
    this.playing = false;
    this.fade(this.bus!, 0, 0.4);
    setTimeout(() => { if (!this.wanted) void this.ctx?.suspend(); }, 450);
    this.onPlaying(false);
  }

  hide() {
    if (this.playing) void this.ctx!.suspend();
  }

  show() {
    if (this.playing) void this.ctx!.resume().catch(() => {});
  }

  duck(on: boolean) {
    this.ducked = on;
    if (this.rain) this.fade(this.rain, on ? WHISPER : RAIN, 0.6);
  }

  /** Two pulses, 0.38 s apart like the flash, then a long low tail. `pan` is -1 (left) to 1 (right). */
  thunder(pan: number) {
    const ctx = this.ctx;
    if (!ctx || !this.playing || this.ducked || ctx.state !== 'running') return false;
    const now = ctx.currentTime;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const side = ctx.createStereoPanner();
    source.buffer = this.rumble;
    source.playbackRate.value = 0.8 + Math.random() * 0.3;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.exponentialRampToValueAtTime(70, now + 4.5);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.55, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.2, now + 0.36);
    gain.gain.linearRampToValueAtTime(0.5, now + 0.46);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.4);
    side.pan.value = Math.max(-1, Math.min(1, pan)) * 0.6;
    source.connect(filter).connect(gain).connect(side).connect(this.bus!);
    source.start(now);
    source.stop(now + 5.5);
    source.onended = () => side.disconnect();
    return true;
  }

  private build() {
    const ctx = (this.ctx = this.create());
    this.bus = ctx.createGain();
    this.bus.gain.value = 0;
    this.bus.connect(ctx.destination);
    this.rain = ctx.createGain();
    this.rain.gain.value = this.ducked ? WHISPER : RAIN;
    this.rain.connect(this.bus);

    const loop = ctx.createBuffer(2, Math.floor(ctx.sampleRate * LOOP_SECONDS), ctx.sampleRate);
    for (const side of [0, 1]) loop.getChannelData(side).set(rainChannel(ctx.sampleRate));
    this.rumble = ctx.createBuffer(1, ctx.sampleRate * 7, ctx.sampleRate);
    this.rumble.getChannelData(0).set(rumbleChannel(ctx.sampleRate));

    const source = ctx.createBufferSource();
    source.buffer = loop;
    source.loop = true;
    const high = ctx.createBiquadFilter();
    high.type = 'highpass';
    high.frequency.value = 250;
    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = 5200;
    source.connect(high).connect(low).connect(this.rain);
    source.start();
    ctx.onstatechange = () => { if (ctx.state === 'running') this.arrive(); };
  }

  private arrive() {
    if (!this.wanted || this.playing) return;
    this.playing = true;
    this.fade(this.bus!, 1, 3.5);
    this.onPlaying(true);
  }

  private fade(node: GainNode, to: number, seconds: number) {
    const now = this.ctx!.currentTime;
    node.gain.cancelScheduledValues(now);
    node.gain.setValueAtTime(node.gain.value, now);
    node.gain.linearRampToValueAtTime(to, now + seconds);
  }
}
