import { hash01, mix } from './math';

const POINTS = 33;

/** Midpoint displacement between two ends, outlined as a strip that narrows towards its tip. */
function limb(path: Path2D, x0: number, y0: number, x1: number, y1: number, half0: number, half1: number, seed: number) {
  const xs = new Array<number>(POINTS);
  const ys = new Array<number>(POINTS);
  xs[0] = x0; ys[0] = y0;
  xs[POINTS - 1] = x1; ys[POINTS - 1] = y1;
  for (let step = POINTS - 1; step > 1; step /= 2) {
    const half = step / 2;
    for (let i = half; i < POINTS - 1; i += step) {
      const dx = xs[i + half] - xs[i - half];
      const dy = ys[i + half] - ys[i - half];
      const push = (hash01(seed * 41 + i, 77) - 0.5) * 0.4;
      xs[i] = (xs[i + half] + xs[i - half]) / 2 - dy * push;
      ys[i] = (ys[i + half] + ys[i - half]) / 2 + dx * push;
    }
  }
  const halfAt = (i: number) => mix(half0, half1, i / (POINTS - 1));
  path.moveTo(xs[0] - half0, ys[0]);
  for (let i = 1; i < POINTS; i++) path.lineTo(xs[i] - halfAt(i), ys[i]);
  for (let i = POINTS - 1; i >= 0; i--) path.lineTo(xs[i] + halfAt(i), ys[i]);
  path.closePath();
  return { xs, ys };
}

/** A tapered, branching bolt. The same strike number always gives the same bolt. */
export function buildBolt(w: number, h: number, strike: number, startX: number) {
  const path = new Path2D();
  const length = Math.min(h * 0.52, 420);
  const lean = startX > w / 2 ? -1 : 1;
  const trunk = limb(path, startX, -8, startX + lean * length * mix(0.05, 0.3, hash01(strike, 73)), length, 1.15, 0.3, strike * 8);
  for (let b = 0; b < 5; b++) {
    const from = 7 + b * 5;
    const id = strike * 8 + b;
    const side = hash01(id, 74) < 0.5 ? -1 : 1;
    const reach = length * mix(0.16, 0.34, hash01(id, 75)) * (1 - b * 0.1);
    limb(path, trunk.xs[from], trunk.ys[from], trunk.xs[from] + side * reach * mix(0.5, 0.95, hash01(id, 76)), trunk.ys[from] + reach, 0.6, 0.15, id + 1);
  }
  return path;
}
