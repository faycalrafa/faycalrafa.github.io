/** Port of AmbientMath.kt from BookReader. */
export const mix = (a: number, b: number, f: number) => a + (b - a) * f;

export const smooth = (e0: number, e1: number, x: number) => {
  const f = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return f * f * (3 - 2 * f);
};

export const hash01 = (a: number, b: number) => {
  let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h & 0xffffff) / 16777216;
};

export const wrap = (x: number, length: number) => x - Math.floor(x / length) * length;

const wave = (time: number, period: number, phase: number) =>
  Math.sin((time / period + phase) * Math.PI * 2);

/** Slow irregular movement in about -1..1: three sines whose periods never line up. */
export const wander = (time: number, period: number, phase: number) =>
  wave(time, period, phase) * 0.55 +
  wave(time, period * 0.437, phase * 1.7) * 0.28 +
  wave(time, period * 1.713, phase * 2.3) * 0.17;

/** Smooth 1D value noise in 0..1. */
export const noise1 = (x: number, seed: number) => {
  const i = Math.floor(x);
  const f = x - i;
  return mix(hash01(i, seed), hash01(i + 1, seed), f * f * (3 - 2 * f));
};
