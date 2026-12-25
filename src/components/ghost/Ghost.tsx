import { useCallback, useEffect, useRef, useState } from 'react';
import type { Dict } from '@/lib/i18n';
import { GhostBrain, type Mood } from './brain';
import { GhostSvg } from './GhostSvg';

interface Props { t: Dict['ghost']; contactHref: string }
interface Speech { text: string; contact: boolean; id: number }

const TRICKS = ['boo', 'umbrella', 'poof'] as const;
const QUIET = 11_000; // least time between two remarks
const CONTACT_FIRST = 55_000;
const CONTACT_AGAIN = 200_000;
const CONTACT_MAX = 3;
const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

export default function Ghost({ t, contactHref }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    localStorage.removeItem('ghost'); // the old switch is gone; forget what it stored
    setMounted(true);
  }, []);
  return mounted ? <LiveGhost t={t} contactHref={contactHref} /> : null;
}

function LiveGhost({ t, contactHref }: Props) {
  const [mood, setMood] = useState<Mood>('calm');
  const [speech, setSpeech] = useState<Speech | null>(null);
  const ghost = useRef<HTMLButtonElement>(null);
  const body = useRef<SVGPathElement>(null);
  const pupils = useRef<SVGGElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const brain = useRef<GhostBrain | null>(null);
  const words = useRef(t);
  const busy = useRef(false); // a trick or a hover is playing
  const lastSaid = useRef(0);
  const trick = useRef(0);
  const timers = useRef<number[]>([]);
  words.current = t;

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  const say = useCallback((text: string, contact = false) => {
    lastSaid.current = Date.now();
    const id = lastSaid.current;
    setSpeech({ text, contact, id });
    later(() => setSpeech((now) => (now?.id === id ? null : now)), contact ? 13_000 : 2600 + text.length * 45);
  }, []);

  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const told = new Set<string>();
    const live = new GhostBrain(
      { ghost: ghost.current!, body: body.current!, pupils: pupils.current!, mark: mark.current!, bubble: () => bubble.current },
      {
        mood: (m) => { if (!busy.current) setMood(m); },
        reading: (section) => {
          const lines = section && words.current.says[section];
          if (!lines || told.has(section) || Date.now() - lastSaid.current < QUIET) return;
          told.add(section);
          say(pick(lines));
        },
        sleepy: () => {
          setMood('sleep');
          say(pick(words.current.sleepy));
        },
      },
      calm,
    );
    brain.current = live;
    live.start();

    const been = localStorage.getItem('ghost-met');
    later(() => say(pick(been ? words.current.back : words.current.greet)), 2200);
    localStorage.setItem('ghost-met', '1');

    let asked = 0;
    const askLater = (ms: number) => later(() => {
      if (document.hidden || busy.current) return askLater(15_000);
      say(words.current.contact[asked % words.current.contact.length], true);
      if (++asked < CONTACT_MAX) askLater(CONTACT_AGAIN);
    }, ms);
    askLater(CONTACT_FIRST);

    const visible = () => (document.hidden ? live.stop() : live.start());
    addEventListener('pointermove', live.move, { passive: true });
    addEventListener('scroll', live.awake, { passive: true });
    addEventListener('keydown', live.awake);
    document.addEventListener('visibilitychange', visible);
    document.addEventListener('astro:page-load', live.newPage);
    return () => {
      live.stop();
      timers.current.forEach(clearTimeout);
      removeEventListener('pointermove', live.move);
      removeEventListener('scroll', live.awake);
      removeEventListener('keydown', live.awake);
      document.removeEventListener('visibilitychange', visible);
      document.removeEventListener('astro:page-load', live.newPage);
    };
  }, [say]);

  const settle = () => {
    busy.current = false;
    if (brain.current) {
      brain.current.held = false;
      brain.current.headroom = 0;
    }
    setMood('calm');
  };

  const hover = () => {
    if (busy.current || !brain.current) return;
    brain.current.held = true;
    setMood('happy');
    if (Date.now() - lastSaid.current > 4000) say(pick(t.hover));
  };
  const leave = () => {
    if (!busy.current) settle();
  };

  const click = () => {
    const live = brain.current;
    if (busy.current || !live) return;
    busy.current = true;
    live.held = true;
    const next = TRICKS[trick.current++ % TRICKS.length];
    live.headroom = { boo: 16, umbrella: 22, poof: 0 }[next];
    setMood(next);
    if (next === 'boo') {
      say(pick(t.boo));
      dispatchEvent(new CustomEvent('ghost:thunder', { detail: { x: live.x } }));
      later(settle, 1500);
    } else if (next === 'umbrella') {
      say(pick(t.umbrella));
      live.held = false;
      later(settle, 7000);
    } else {
      setSpeech(null);
      later(() => {
        live.teleport();
        setMood('pop');
        say(pick(t.poof));
      }, 440);
      later(settle, 1700);
    }
  };

  const write = () => {
    setSpeech(null);
    const here = document.getElementById('contact');
    if (!here) return location.assign(contactHref);
    here.scrollIntoView({ behavior: 'smooth' });
    here.querySelector('textarea')?.focus({ preventScroll: true });
  };

  return (
    <div className="ghost-layer" data-mood={mood}>
      <div ref={mark} className="ghost-mark" aria-hidden="true" />
      <button ref={ghost} type="button" className="ghost" aria-label={t.label} onPointerEnter={(e) => e.pointerType === 'mouse' && hover()} onPointerLeave={leave} onClick={click}>
        <GhostSvg bodyRef={body} pupilsRef={pupils} />
      </button>
      {speech && (
        <div ref={bubble} className="ghost-bubble" dir="auto">
          <div key={speech.id}>
            {speech.text}
            {speech.contact && (
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" className="btn btn-primary" onClick={write}>{t.contactYes}</button>
                <button type="button" className="btn" onClick={() => setSpeech(null)}>{t.contactNo}</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
