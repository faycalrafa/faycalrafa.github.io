import { buildBolt } from './bolt';
import { hash01, mix, smooth, wander, wrap } from './math';
import { cloud, fade, glow, streak } from './sprites';

/** Port of RainThunderScene.kt from BookReader, plus splashes on the edges of cards. */
interface Layer { count: number; speed: number; length: number; width: number; alpha: number; sprite: HTMLCanvasElement }

const INTENSITY = 0.8;
const REFERENCE_AREA = 393 * 851;
const FLASH_LIFE = 4;

const pulse = (since: number, decay: number) => (since < 0 ? 0 : smooth(0, 0.05, since) * Math.exp(-decay * since));

export class RainScene {
  onStrike: ((pan: number) => void) | null = null;
  private layers: Layer[];
  private clouds: HTMLCanvasElement[];
  private sky = fade([52, 68, 95]);
  private light = fade([180, 198, 232]);
  private halo = glow([180, 198, 232]);
  private mist = glow([116, 134, 163]);
  private bolt: Path2D | null = null;
  private strike = 0;
  private strikeAt = -99;
  private strikeX = 0;
  private nextStrike = 9;
  private splashes: { x: number; y: number; at: number; seed: number }[] = [];

  constructor() {
    this.layers = [
      { count: 165, speed: 430, length: 19, width: 1.35, alpha: 0.44, sprite: streak([143, 163, 194]) },
      { count: 80, speed: 680, length: 36, width: 2, alpha: 0.56, sprite: streak([168, 186, 214]) },
      { count: 15, speed: 980, length: 82, width: 3.2, alpha: 0.28, sprite: streak([196, 210, 232]) },
    ];
    this.clouds = [11, 28, 45].map((seed) => cloud([95, 114, 145], seed));
  }

  /** Lightning now, at a chosen place if the caller has one. */
  thunder(t: number, w: number, h: number, x?: number) {
    this.strike++;
    this.strikeAt = t;
    const side = hash01(this.strike, 71) < 0.5 ? mix(0.12, 0.36, hash01(this.strike, 72)) : mix(0.62, 0.9, hash01(this.strike, 72));
    this.strikeX = x ?? w * side;
    this.bolt = buildBolt(w, h, this.strike, this.strikeX);
    this.nextStrike = t + mix(14, 26, hash01(this.strike, 105));
    this.onStrike?.((this.strikeX / w) * 2 - 1);
  }

  splash(x: number, y: number, t: number) {
    this.splashes.push({ x, y, at: t, seed: Math.floor(Math.random() * 9999) });
  }

  draw(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
    ctx.clearRect(0, 0, w, h);
    if (t > this.nextStrike) this.thunder(t, w, h);
    const since = t - this.strikeAt;
    const flash = since > FLASH_LIFE ? 0 : pulse(since, 3.2) * 0.75 + pulse(since - 0.38, 2.1);

    this.image(ctx, this.sky, 0, 0, w, h * 0.75, INTENSITY * 0.5);
    this.drawClouds(ctx, w, h, t, flash);
    if (flash > 0.004) this.drawFlash(ctx, w, h, since, flash);
    this.drawLayer(ctx, w, h, t, 0);
    this.image(ctx, this.mist, -w * 0.6, h - 170, w * 2.2, 340, INTENSITY * 0.13);
    this.drawLayer(ctx, w, h, t, 1);
    this.drawRipples(ctx, w, h, t);
    this.drawSplashes(ctx, t);
    this.drawLayer(ctx, w, h, t, 2);
    ctx.globalAlpha = 1;
  }

  private image(ctx: CanvasRenderingContext2D, img: HTMLCanvasElement, x: number, y: number, w: number, h: number, alpha: number) {
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.drawImage(img, x, y, w, h);
  }

  private drawClouds(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, flash: number) {
    const reach = Math.max(w * 0.5, 190);
    for (let i = 0; i < 5; i++) {
      const span = w + reach * 2;
      const x = wrap(hash01(i, 5) * span + t * (3 + i * 1.1), span) - reach;
      const y = h * (0.015 + 0.045 * i) + wander(t, 41 + i * 7, i * 0.21) * 8;
      this.image(ctx, this.clouds[i % 3], x - reach, y - reach * 0.4, reach * 2, reach * 0.8, INTENSITY * (0.26 + 0.14 * flash));
    }
  }

  private drawFlash(ctx: CanvasRenderingContext2D, w: number, h: number, since: number, flash: number) {
    const reach = Math.max(w * 0.6, h * 0.55);
    this.image(ctx, this.light, 0, 0, w, h, INTENSITY * flash * 0.08);
    this.image(ctx, this.halo, this.strikeX - reach * 0.8, -reach * 0.5, reach * 1.6, reach, INTENSITY * flash * 0.2);
    if (!this.bolt) return;
    const alpha = Math.min(1, pulse(since, 5) * 0.7 + pulse(since - 0.38, 3)) * INTENSITY;
    ctx.globalAlpha = alpha * 0.14;
    ctx.strokeStyle = '#8fa8e0';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.stroke(this.bolt);
    ctx.globalAlpha = alpha * 0.8;
    ctx.fillStyle = '#e4ecff';
    ctx.fill(this.bolt);
  }

  /** All drops of a layer share one slant, so a single skew moves and tilts them together. */
  private drawLayer(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, id: number) {
    const layer = this.layers[id];
    const slant = 0.13 + 0.07 * wander(t, 23, 0.1) + 0.012 * id;
    const count = Math.round(layer.count * Math.min(1.5, Math.max(0.4, Math.sqrt((w * h) / REFERENCE_AREA))));
    ctx.save();
    ctx.transform(1, 0, -slant, 1, 0, 0);
    for (let i = 0; i < count; i++) {
      const length = layer.length * mix(0.7, 1.3, hash01(i, 11 + id));
      const travel = h + length * 2;
      const turns = (t * layer.speed * mix(0.85, 1.15, hash01(i, 21 + id))) / travel + hash01(i, 41 + id);
      const cycle = Math.floor(turns);
      const y = (turns - cycle) * travel - length;
      const x = hash01(cycle * 97 + i, 31 + id) * (w + Math.abs(slant) * h);
      this.image(ctx, layer.sprite, x - layer.width / 2, y, layer.width, length, layer.alpha * mix(0.45, 1, hash01(i, 51 + id)) * INTENSITY);
    }
    ctx.restore();
  }

  private drawRipples(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
    const band = Math.min(h * 0.1, 70);
    ctx.strokeStyle = '#a9bbd6';
    for (let i = 0; i < 24; i++) {
      const turns = t / mix(1.1, 1.9, hash01(i, 61)) + hash01(i, 62);
      const cycle = Math.floor(turns);
      const age = turns - cycle;
      const depth = hash01(cycle * 53 + i, 91);
      const r = mix(1.5, mix(7, 17, depth), 1 - (1 - age) ** 2);
      ctx.globalAlpha = smooth(0, 0.08, age) * (1 - age) ** 2 * 0.42 * INTENSITY;
      ctx.lineWidth = mix(0.6, 1.1, depth);
      ctx.beginPath();
      ctx.ellipse(hash01(cycle * 53 + i, 92) * w, h - band * (1 - depth) - 3, r, r * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  private drawSplashes(ctx: CanvasRenderingContext2D, t: number) {
    this.splashes = this.splashes.filter((s) => t - s.at < 0.42);
    ctx.fillStyle = '#c4d2e8';
    for (const s of this.splashes) {
      const age = (t - s.at) / 0.42;
      ctx.globalAlpha = (1 - age) * 0.6 * INTENSITY;
      for (let i = 0; i < 4; i++) {
        const vx = (hash01(s.seed, i) - 0.5) * 26;
        const vy = mix(8, 17, hash01(s.seed, i + 9));
        ctx.fillRect(s.x + vx * age, s.y - 4 * vy * age * (1 - age) - 1, 1.2, 1.2);
      }
    }
  }
}
