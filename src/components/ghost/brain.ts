import { bodyPath } from './GhostSvg';
import { firstFree, overlaps, type Box } from './space';

export type Mood = 'calm' | 'read' | 'happy' | 'boo' | 'umbrella' | 'poof' | 'pop' | 'sleep';
interface Line { x: number; y: number; w: number }
interface Reading { el: HTMLElement; lines: Line[]; index: number; at: number }
export interface Nodes {
  ghost: HTMLElement; body: SVGPathElement; pupils: SVGGElement; mark: HTMLElement; bubble: () => HTMLElement | null;
}
interface Hooks { mood: (m: Mood) => void; reading: (section: string | undefined) => void; sleepy: () => void }

const WPS_PX = 300; // reading speed, in pixels of text per second
const MAX_LINES = 6;
const SLEEP_AFTER = 50;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Moves the ghost. React owns what it says and which face it wears; this owns where it is. */
export class GhostBrain {
  x = -60;
  y = 160;
  private vx = 0;
  private vy = 0;
  private t = 0;
  private last = 0;
  private frame = 0;
  private timer = 0;
  private plan: 'read' | 'follow' | 'rest' = 'rest';
  private planEnds = 2.2;
  private rest = { x: 0.9, y: 0.7 };
  private reading: Reading | null = null;
  private seen = new WeakMap<Element, number>();
  private cursor = { x: 0, y: 0, at: -99 };
  private lastInput = 0;
  private asleep = false;
  /** Where to stand on a phone while reading; `dy` is measured from the top of the text. */
  private spot: { dy: number; x: number } | null = null;
  private nextLook = 0;
  /** No free spot on a phone: wait half behind the screen edge and let taps through. */
  private peek = false;
  /** Rectangles seen at the last look: `solid` is the headline and photos, `busy` adds controls. */
  private solid: Box[] = [];
  private busy: Box[] = [];
  /** Which place the bubble took last, so it does not jump between two good ones. */
  private seat = 0;
  held = false;
  /** Extra room between the ghost and its bubble, for a trick that needs the space above. */
  headroom = 0;

  constructor(private n: Nodes, private hooks: Hooks, private calm: boolean) {
    if (innerWidth < 768) this.y = innerHeight - 74;
    if (calm) {
      this.x = innerWidth - 44;
      this.y = innerHeight - 60;
    } else if (document.documentElement.dir !== 'rtl') {
      // Float in from the side where a line of text ends, which is usually empty.
      this.x = innerWidth + 60;
    } else {
      this.rest.x = 0.1;
    }
    if (innerWidth < 768) this.rest = { x: document.documentElement.dir === 'rtl' ? 0.08 : 0.92, y: 0.86 };
  }

  start = () => {
    this.stop();
    if (this.calm) {
      this.timer = window.setInterval(this.still, 400);
      this.still();
    } else if (!document.hidden) {
      this.last = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }
  };

  stop = () => {
    cancelAnimationFrame(this.frame);
    clearInterval(this.timer);
  };

  move = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') this.cursor = { x: e.clientX, y: e.clientY, at: this.t };
    this.awake();
  };

  awake = () => {
    this.lastInput = this.t;
    if (!this.asleep) return;
    this.asleep = false;
    this.hooks.mood('calm');
  };

  /** Forget the old page after a navigation. */
  newPage = () => {
    this.drop();
    this.plan = 'rest';
    this.planEnds = this.t + 1;
    this.awake();
  };

  /** Appear somewhere else at once. */
  teleport() {
    this.drop();
    this.x = innerWidth * (this.x > innerWidth / 2 ? 0.08 + Math.random() * 0.15 : 0.78 + Math.random() * 0.14);
    this.y = innerHeight * (0.25 + Math.random() * 0.5);
    this.vx = this.vy = 0;
    this.rest = { x: this.x / innerWidth, y: this.y / innerHeight };
    this.plan = 'rest';
    this.planEnds = this.t + 4;
  }

  private still = () => {
    this.look();
    const corner = { x: innerWidth - 44, y: innerHeight - 60 };
    const free = firstFree([corner], this.busy, 28);
    this.x = free ? corner.x : innerWidth - 2;
    this.y = corner.y;
    this.letTapsThrough(!free);
    this.paint(0, 0);
  };

  private tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.t += dt;
    if (!this.asleep && this.t - this.lastInput > SLEEP_AFTER) {
      this.asleep = true;
      this.drop();
      this.hooks.sleepy();
    }
    if (!this.asleep && !this.held) this.think();
    if (this.t > this.nextLook) {
      this.nextLook = this.t + 0.25;
      this.look();
      if (!this.held) this.settle();
    }
    const goal = this.goal();
    const pull = this.held ? 0 : 15;
    this.vx += ((goal.x - this.x) * pull - this.vx * 6) * dt;
    this.vy += ((goal.y - this.y) * pull - this.vy * 6) * dt;
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > 900) {
      this.vx *= 900 / speed;
      this.vy *= 900 / speed;
    }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.paint(Math.sin(this.t * 1.9) * 5, clamp(this.vx * 0.04, -16, 16));
  };

  private think() {
    if (this.reading) {
      const box = this.reading.el.getBoundingClientRect();
      if (!this.reading.el.isConnected || box.bottom < 90 || box.top > innerHeight - 70) this.finish(0.4);
      else this.readOn();
      return;
    }
    if (this.t < this.planEnds) return;
    const next = this.pickText();
    const mouse = this.t - this.cursor.at < 4 && innerWidth > 767;
    if (next && !(mouse && Math.random() < 0.3)) return this.open(next);
    this.plan = mouse ? 'follow' : 'rest';
    this.planEnds = this.t + (mouse ? 4 : 3) + Math.random() * 3;
    if (this.plan !== 'rest') return;
    this.rest = innerWidth < 768
      ? { x: Math.random() < 0.5 ? 0.08 : 0.92, y: 0.3 + Math.random() * 0.55 }
      : { x: Math.random() < 0.5 ? 0.05 : 0.95, y: 0.35 + Math.random() * 0.4 };
  }

  /** Measure what the ghost must not cover. Done a few times a second, not on every frame. */
  private look() {
    const view = { left: 0, top: 0, right: innerWidth, bottom: innerHeight };
    const boxes = (selector: string) =>
      [...document.querySelectorAll(selector)]
        .filter((el) => !el.closest('.ghost-layer'))
        .map((el) => el.getBoundingClientRect())
        .filter((box) => box.width > 0 && overlaps(box, view));
    this.solid = boxes('h1, [data-clear]');
    this.busy = [...this.solid, ...boxes('a, button, input, textarea')];
  }

  /** Move the resting place along an edge when it covers something, or hide behind the edge. */
  private settle() {
    const w = innerWidth;
    const h = innerHeight;
    const phone = w < 768;
    if (phone) this.letTapsThrough(!firstFree([this], this.busy, 23));
    if (this.plan !== 'rest' && !phone) return;
    this.peek = false;
    if (firstFree([this.place()], this.busy, 28)) return;
    if (this.plan === 'rest') {
      const m = phone ? 30 : 48;
      const edges = document.documentElement.dir === 'rtl' ? [m, w - m] : [w - m, m];
      const spots = [0.86, 0.7, 0.54, 0.38, 0.24].flatMap((f) => edges.map((x) => ({ x, y: f * h })));
      const free = firstFree(spots, this.busy, 28);
      if (free) {
        this.rest = { x: free.x / w, y: free.y / h };
        return;
      }
    }
    this.peek = phone;
  }

  private letTapsThrough(on: boolean) {
    this.n.ghost.style.pointerEvents = on ? 'none' : '';
  }

  private pickText() {
    const fits = [...document.querySelectorAll<HTMLElement>('[data-read]')].filter((el) => {
      const box = el.getBoundingClientRect();
      return box.width > 0 && box.top > 84 && box.top < innerHeight - 120;
    });
    const fresh = fits.filter((el) => this.t - (this.seen.get(el) ?? -999) > 60);
    return fresh.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
  }

  private open(el: HTMLElement) {
    this.seen.set(el, this.t);
    const box = el.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(el);
    const lines: Line[] = [];
    for (const r of range.getClientRects()) {
      const same = lines.find((l) => Math.abs(l.y - (r.top - box.top)) < 9);
      if (same) {
        const right = Math.max(same.x + same.w, r.right - box.left);
        same.x = Math.min(same.x, r.left - box.left);
        same.w = right - same.x;
      } else if (r.width > 2) lines.push({ x: r.left - box.left, y: r.top - box.top, w: r.width });
    }
    if (!lines.length) return;
    this.plan = 'read';
    this.reading = { el, lines: lines.slice(0, MAX_LINES), index: 0, at: this.t + 0.9 };
    this.hooks.mood('read');
    this.hooks.reading(el.closest<HTMLElement>('[data-say]')?.dataset.say);
    if (innerWidth < 768) this.findSpot(box);
  }

  /** A phone has no margin, so look for room just below or above the text. */
  private findSpot(box: DOMRect) {
    const rtl = document.documentElement.dir === 'rtl';
    const edge = rtl ? 30 : innerWidth - 30;
    const other = rtl ? innerWidth - 30 : 30;
    const below = box.bottom + 28;
    const above = box.top - 30;
    const spots = [{ x: edge, y: below }, { x: edge, y: above }, { x: other, y: below }, { x: other, y: above }];
    this.look();
    const free = firstFree(spots, this.busy, 26);
    this.spot = free ? { x: free.x, dy: free.y - box.top } : null;
  }

  private readOn() {
    const r = this.reading!;
    if (this.t - r.at < r.lines[r.index].w / WPS_PX) return;
    r.index++;
    r.at = this.t;
    if (r.index >= r.lines.length) this.finish(1.2 + Math.random() * 2);
  }

  private finish(pause: number) {
    this.drop();
    this.hooks.mood('calm');
    this.plan = 'rest';
    this.rest = { x: this.x / innerWidth, y: this.y / innerHeight };
    this.planEnds = this.t + pause;
  }

  private drop() {
    this.reading = null;
    this.spot = null;
    this.n.mark.dataset.on = 'false';
  }

  private goal() {
    const at = this.place();
    if (!this.peek) return at;
    return { x: at.x < innerWidth / 2 ? 2 : innerWidth - 2, y: at.y };
  }

  /** Beside the text when there is a margin, otherwise along an edge. */
  private place() {
    const w = innerWidth;
    const h = innerHeight;
    const rtl = document.documentElement.dir === 'rtl';
    if (w < 768) {
      if (this.reading && this.spot) {
        const top = this.reading.el.getBoundingClientRect().top;
        return { x: this.spot.x, y: clamp(top + this.spot.dy, 96, h - 40) };
      }
      return { x: clamp(this.rest.x * w, 30, w - 30), y: clamp(this.rest.y * h, 96, h - 40) };
    }
    if (this.reading) {
      const box = this.reading.el.getBoundingClientRect();
      const line = this.reading.lines[Math.min(this.reading.index, this.reading.lines.length - 1)];
      const y = clamp(box.top + line.y + 14, 110, h - 60);
      const before = rtl ? box.right + 50 : box.left - 50;
      if (before > 34 && before < w - 34) return { x: before, y };
      const widest = Math.max(...this.reading.lines.map((l) => (rtl ? box.width - l.x : l.x + l.w)));
      return { x: clamp(rtl ? box.right - widest - 50 : box.left + widest + 50, 40, w - 40), y };
    }
    if (this.plan === 'follow') {
      const side = this.cursor.x > w / 2 ? -96 : 96;
      return { x: clamp(this.cursor.x + side, 40, w - 40), y: clamp(this.cursor.y - 54, 110, h - 50) };
    }
    return { x: clamp(this.rest.x * w, 40, w - 40), y: clamp(this.rest.y * h, 110, h - 50) };
  }

  /** Where the eyes look, in -1..1 on both axes. */
  private gaze() {
    const r = this.reading;
    let tx = this.cursor.x;
    let ty = this.cursor.y;
    if (r) {
      const box = r.el.getBoundingClientRect();
      const line = r.lines[r.index];
      const f = clamp(((this.t - r.at) * WPS_PX) / line.w, 0, 1);
      const back = document.documentElement.dir === 'rtl';
      // Sweep the eyes along each line, start to end, wherever the ghost is standing.
      const lean = Math.sign(box.left + box.width / 2 - this.x);
      return { x: lean * 0.45 + ((back ? 1 - f : f) - 0.5) * 1.1, y: clamp((box.top + line.y - this.y) / 90, -0.6, 0.8) };
    }
    if (this.t - this.cursor.at > 12) return { x: Math.sin(this.t * 0.7) * 0.6, y: 0 };
    tx -= this.x;
    ty -= this.y;
    const d = Math.hypot(tx, ty) || 1;
    const reach = Math.min(1, d / 60);
    return { x: (tx / d) * reach, y: (ty / d) * reach };
  }

  private paint(bob: number, tilt: number) {
    const { ghost, body, pupils, mark } = this.n;
    ghost.style.transform = `translate3d(${this.x.toFixed(1)}px, ${(this.y + bob).toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
    if (!this.calm) {
      body.setAttribute('d', bodyPath(this.t, 1.5));
      const look = this.gaze();
      pupils.setAttribute('transform', `translate(${(look.x * 2.6).toFixed(2)} ${(look.y * 4).toFixed(2)})`);
    }
    if (this.reading && this.t > this.reading.at - 0.4) {
      const box = this.reading.el.getBoundingClientRect();
      mark.dataset.on = 'true';
      mark.dir = document.documentElement.dir;
      mark.style.width = `${box.width + 24}px`;
      mark.style.height = `${box.height + 10}px`;
      mark.style.transform = `translate(${box.left - 12}px, ${box.top - 5}px)`;
    }
    const bubble = this.n.bubble();
    if (bubble) this.placeBubble(bubble);
  }

  /** Above the ghost, and inside the page margin while it reads, so the text stays free. */
  private placeBubble(bubble: HTMLElement) {
    let lo = 12;
    let hi = innerWidth - 12;
    if (this.reading) {
      const box = this.reading.el.getBoundingClientRect();
      if (this.x < box.left && box.left > 160) hi = box.left - 18;
      if (this.x > box.right && innerWidth - box.right > 160) lo = box.right + 18;
    }
    bubble.style.maxWidth = `${Math.min(250, hi - lo)}px`;
    const bw = bubble.offsetWidth;
    const bh = bubble.offsetHeight;
    const x = clamp(this.x - bw / 2, lo, hi - bw);
    // On a phone the bubble also keeps off buttons and links, when there is room.
    const above = this.y - 44 - bh - this.headroom;
    const below = this.y + 42;
    const tops = innerWidth < 768 ? [above, below, above - 56, below + 56, above - 112, innerHeight - bh - 12] : [above, below, innerHeight - bh - 12];
    const fits = (y: number, keep: Box[]) =>
      y >= 72 && y + bh < innerHeight - 8 && !keep.some((o) => overlaps({ left: x, top: y, right: x + bw, bottom: y + bh }, o));
    const pick = (keep: Box[]) => (tops[this.seat] !== undefined && fits(tops[this.seat], keep) ? this.seat : tops.findIndex((y) => fits(y, keep)));
    let seat = innerWidth < 768 ? pick(this.busy) : pick(this.solid);
    if (seat < 0) seat = pick(this.solid);
    this.seat = seat < 0 ? tops.length - 1 : seat;
    // Only a bubble with buttons needs taps; any other lets them reach the page.
    bubble.style.pointerEvents = bubble.querySelector('button') ? 'auto' : 'none';
    bubble.style.transform = `translate3d(${x.toFixed(1)}px, ${tops[this.seat].toFixed(1)}px, 0)`;
  }
}
