import { hash01, mix, noise1, smooth } from './math';

/** Port of GlowSprites.kt: soft shapes painted once, tinted, then drawn as images. */
type Rgb = [number, number, number];

const gaussian = (r: number, sigma: number) => {
  const edge = Math.exp(-0.5 / (sigma * sigma));
  return Math.min(1, Math.max(0, (Math.exp((-0.5 * r * r) / (sigma * sigma)) - edge) / (1 - edge)));
};

/** `alphaAt` receives coordinates in -1..1. The grain hides colour steps in faint gradients. */
function sprite(w: number, h: number, rgb: Rgb, grain: number, alphaAt: (x: number, y: number) => number) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const image = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const a = alphaAt((x * 2) / (w - 1) - 1, (y * 2) / (h - 1) - 1);
      const noise = grain ? (hash01(x * 7919 + y, 977) * 2 - 1) * grain * Math.min(1, a * 8) : 0;
      image.data.set([...rgb, a * 255 + noise], (y * w + x) * 4);
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

const noise2 = (x: number, y: number, seed: number) => {
  const row = Math.floor(y);
  const f = y - row;
  return mix(noise1(x, seed + row * 131), noise1(x, seed + (row + 1) * 131), f * f * (3 - 2 * f));
};

const fractal = (x: number, y: number, seed: number) =>
  noise2(x, y, seed) * 0.52 +
  noise2(x * 2.1, y * 2.1, seed + 1) * 0.27 +
  noise2(x * 4.3, y * 4.3, seed + 2) * 0.14 +
  noise2(x * 8.7, y * 8.7, seed + 3) * 0.07;

/** Transparent tail at the top, bright head at the bottom. */
export const streak = (rgb: Rgb) =>
  sprite(16, 128, rgb, 0, (x, y) => {
    const along = (y + 1) / 2;
    return along * along * (1 - smooth(0.93, 1, along)) * gaussian(Math.abs(x), 0.42);
  });

export const glow = (rgb: Rgb) => sprite(256, 256, rgb, 3.5, (x, y) => gaussian(Math.hypot(x, y), 0.36));

export const fade = (rgb: Rgb) => sprite(64, 256, rgb, 3, (_, y) => 1 - smooth(-1, 1, y));

export const cloud = (rgb: Rgb, seed: number) =>
  sprite(192, 192, rgb, 2, (x, y) => {
    const warp = fractal(x * 1.6 + 9, y * 1.6, seed + 5) - 0.5;
    const body = smooth(0.26, 0.8, fractal(x * 1.9 + warp * 1.8, y * 1.9 + warp, seed));
    return body * (1 - smooth(0.25, 0.98, Math.hypot(x, y)));
  });
