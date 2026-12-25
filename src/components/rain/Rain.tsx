import { useEffect, useRef } from 'react';
import { RainScene } from './scene';
import { RainSound } from './sound';
import { isPlaying, onDuck, onSoundSwitch, setPlaying, soundWanted } from './soundSwitch';

/** Fixed behind every page. The ghost can call lightning with a `ghost:thunder` event. */
export default function Rain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const scene = new RainScene();
    const sound = 'AudioContext' in window ? new RainSound(() => new AudioContext()) : null;
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = 0;
    let clock = 4;
    let nextSplash = 0;
    let wet: Element[] = [];

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = innerWidth;
      h = innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (calm.matches) scene.draw(ctx, w, h, 4);
    };

    const landOnCard = () => {
      const card = wet[Math.floor(Math.random() * wet.length)];
      if (!card?.isConnected) return;
      const box = card.getBoundingClientRect();
      if (box.top > 60 && box.top < h) scene.splash(box.left + 8 + Math.random() * (box.width - 16), box.top, clock);
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      clock += Math.min(0.05, (now - last) / 1000);
      last = now;
      if (clock > nextSplash) {
        landOnCard();
        nextSplash = clock + 0.05;
      }
      scene.draw(ctx, w, h, clock);
    };

    // Browsers allow sound only after a click or a key press.
    const wake = (e: Event) => {
      if (isPlaying() || !soundWanted() || calm.matches) return;
      if (e.target instanceof Element && e.target.closest('[data-sound]')) return;
      sound?.start();
    };
    const visibility = () => {
      if (document.hidden) sound?.hide();
      else sound?.show();
      run();
    };

    const run = () => {
      cancelAnimationFrame(frame);
      if (calm.matches) scene.draw(ctx, w, h, 4);
      else if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const collect = () => (wet = [...document.querySelectorAll('.card, [data-wet]')]);
    const thunder = (e: Event) => {
      if (!calm.matches) scene.thunder(clock, w, h, (e as CustomEvent<{ x: number }>).detail?.x);
    };

    const unsubscribe: (() => void)[] = [];
    if (sound) {
      sound.onPlaying = setPlaying;
      scene.onStrike = (pan) => { sound.thunder(pan); };
      addEventListener('click', wake, { capture: true });
      addEventListener('keydown', wake, { capture: true });
      unsubscribe.push(onSoundSwitch((on) => (on ? sound.start() : sound.stop())), onDuck((on) => sound.duck(on)));
    }

    resize();
    collect();
    run();
    addEventListener('resize', resize);
    addEventListener('ghost:thunder', thunder);
    document.addEventListener('visibilitychange', visibility);
    document.addEventListener('astro:page-load', collect);
    calm.addEventListener('change', run);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      removeEventListener('ghost:thunder', thunder);
      document.removeEventListener('visibilitychange', visibility);
      removeEventListener('click', wake, { capture: true });
      removeEventListener('keydown', wake, { capture: true });
      unsubscribe.forEach((off) => off());
      sound?.stop();
      document.removeEventListener('astro:page-load', collect);
      calm.removeEventListener('change', run);
    };
  }, []);

  return <canvas ref={ref} id="rain" aria-hidden="true" />;
}
