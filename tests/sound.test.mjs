import assert from 'node:assert/strict';
import test from 'node:test';
import { load } from './load.mjs';

const { RainSound } = await load('/src/components/rain/sound.ts');
const { RainScene } = await load('/src/components/rain/scene.ts');

const param = () => {
  const calls = [];
  const record = (name) => (...args) => calls.push([name, ...args]);
  return { value: 0, calls, setValueAtTime: record('set'), linearRampToValueAtTime: record('linear'), exponentialRampToValueAtTime: record('exponential'), cancelScheduledValues: record('cancel') };
};

function fakeContext() {
  const made = { gains: [], sources: [], panners: [] };
  const node = (extra) => ({ connect: (target) => target, disconnect() {}, ...extra });
  const keep = (list, item) => (list.push(item), item);
  const ctx = {
    made,
    allowed: false,
    state: 'suspended',
    sampleRate: 800,
    currentTime: 0,
    destination: node(),
    resume() {
      if (ctx.allowed) {
        ctx.state = 'running';
        ctx.onstatechange?.();
      }
      return Promise.resolve();
    },
    suspend: () => Promise.resolve(),
    createGain: () => keep(made.gains, node({ gain: param() })),
    createBiquadFilter: () => node({ frequency: param() }),
    createStereoPanner: () => keep(made.panners, node({ pan: param() })),
    createBufferSource: () => keep(made.sources, node({ playbackRate: param(), start(at) { this.startedAt = at; }, stop() {} })),
    createBuffer(channels, length) {
      const data = Array.from({ length: channels }, () => new Float32Array(length));
      return { getChannelData: (i) => data[i] };
    },
  };
  return ctx;
}

function setup(allowed = true) {
  const ctx = fakeContext();
  ctx.allowed = allowed;
  const sound = new RainSound(() => ctx);
  const reports = [];
  sound.onPlaying = (on) => reports.push(on);
  return { ctx, sound, reports };
}

test('nothing is reported while the browser blocks sound', () => {
  const { sound, reports } = setup(false);
  sound.start();
  assert.deepEqual(reports, []);
});

test('playing is reported once, when the browser allows it', () => {
  const { ctx, sound, reports } = setup(false);
  sound.start();
  ctx.allowed = true;
  sound.start();
  sound.start();
  assert.deepEqual(reports, [true]);
});

test('thunder is heard only while playing and not ducked, starting now', () => {
  const { ctx, sound } = setup();
  assert.equal(sound.thunder(0), false);
  sound.start();
  sound.duck(true);
  assert.equal(sound.thunder(0), false);
  sound.duck(false);
  ctx.currentTime = 12;
  assert.equal(sound.thunder(0), true);
  assert.equal(ctx.made.sources.at(-1).startedAt, 12);
});

test('thunder comes from the side of the strike', () => {
  const { ctx, sound } = setup();
  sound.start();
  sound.thunder(1);
  sound.thunder(5);
  assert.deepEqual(ctx.made.panners.map((p) => p.pan.value), [0.6, 0.6]);
});

test('stop reports silence and fades the sound out', () => {
  const { ctx, sound, reports } = setup();
  sound.start();
  sound.stop();
  assert.deepEqual(reports, [true, false]);
  assert.deepEqual(ctx.made.gains[0].gain.calls.at(-1), ['linear', 0, 0.4]);
});

test('lightning and thunder start in the same frame', () => {
  const context = new Proxy({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) }, { get: (target, key) => target[key] ?? (() => {}) });
  globalThis.document = { createElement: () => ({ getContext: () => context }) };
  globalThis.Path2D = class { moveTo() {} lineTo() {} closePath() {} };
  const scene = new RainScene();
  const pans = [];
  scene.onStrike = (pan) => pans.push(pan);
  scene.thunder(12, 1000, 800, 750);
  assert.deepEqual(pans, [0.5]);
});
