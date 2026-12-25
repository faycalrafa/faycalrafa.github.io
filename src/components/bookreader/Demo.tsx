import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { duck } from '@/components/rain/soundSwitch';
import { STORY } from '@/data/story';
import type { Dict } from '@/lib/i18n';
import { LANG_NAMES, LANGS, type Lang } from '@/lib/lang';

const SPEEDS = [1, 1.25, 1.5, 0.75];
const SILENT_MS = 62; // per character, when the browser cannot speak

/** A small copy of the app's reader: the spoken paragraph is highlighted and the next one follows. */
export default function Demo({ lang, t }: { lang: Lang; t: Dict['bookreader']['demo'] }) {
  const [text, setText] = useState<Lang>(lang);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const page = useRef<HTMLDivElement>(null);
  const story = STORY[text];
  const voice = voices.find((v) => v.lang.toLowerCase().startsWith(text));

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const load = () => setVoices(speechSynthesis.getVoices());
    const stop = () => { speechSynthesis.cancel(); setPlaying(false); };
    load();
    speechSynthesis.addEventListener('voiceschanged', load);
    document.addEventListener('astro:before-swap', stop);
    return () => {
      speechSynthesis.cancel();
      speechSynthesis.removeEventListener('voiceschanged', load);
      document.removeEventListener('astro:before-swap', stop);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    duck(true);
    return () => duck(false);
  }, [playing]);

  const advance = useCallback(() => {
    if (index + 1 < story.length) setIndex(index + 1);
    else {
      setPlaying(false);
      setIndex(0);
    }
  }, [index, story.length]);

  useEffect(() => {
    if (!playing) return;
    if (!voice) {
      const timer = setTimeout(advance, (story[index].length * SILENT_MS) / speed);
      return () => clearTimeout(timer);
    }
    const speech = new SpeechSynthesisUtterance(story[index]);
    let current = true;
    speech.voice = voice;
    speech.lang = voice.lang;
    speech.rate = speed;
    speech.onend = () => current && advance();
    speech.onerror = () => current && setPlaying(false);
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
    return () => {
      current = false;
      speechSynthesis.cancel();
    };
  }, [playing, index, speed, voice, story, advance]);

  useEffect(() => {
    const box = page.current;
    const line = box?.children[index] as HTMLElement | undefined;
    if (box && line) box.scrollTo({ top: line.offsetTop - box.clientHeight / 3, behavior: 'smooth' });
  }, [index, text]);

  const choose = (code: Lang) => {
    setPlaying(false);
    setIndex(0);
    setText(code);
  };
  const round = 'grid size-11 cursor-pointer place-items-center rounded-full text-ink hover:bg-active disabled:opacity-35 disabled:cursor-default';

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-chrome px-4 py-3">
        <div className="segment" role="group" aria-label={t.textLanguage}>
          {LANGS.map((code) => <button key={code} type="button" lang={code} aria-pressed={text === code} onClick={() => choose(code)}>{LANG_NAMES[code]}</button>)}
        </div>
        <span className="text-sm text-label">{t.chapter} <span className="ltr">{index + 1} / {story.length}</span></span>
      </div>
      <div ref={page} dir={text === 'ar' ? 'rtl' : 'ltr'} lang={text} className="relative h-[330px] overflow-y-auto px-3 py-5 md:px-8" tabIndex={0} role="region" aria-label={t.title}>
        {story.map((p, i) => (
          <p key={p} onClick={() => setIndex(i)} className={`my-1 cursor-pointer rounded-btn border-s-[3px] px-4 py-3 text-lg leading-relaxed transition-colors ${i === index ? 'border-bright bg-active text-bright' : 'border-transparent text-muted hover:text-ink'}`}
            style={text === 'ar' ? { fontFamily: "'Cairo Variable', sans-serif" } : undefined}>{p}</p>
        ))}
      </div>
      <div className="border-t border-line bg-chrome px-4 py-4">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center">
          <span className="text-sm text-label">{playing && !voice ? t.silent : ''}</span>
          <div className="flex items-center gap-3" dir="ltr">
            <button type="button" className={round} aria-label={t.previous} disabled={index === 0} onClick={() => setIndex(index - 1)}><SkipBack size={20} /></button>
            <button type="button" className="grid size-14 cursor-pointer place-items-center rounded-full bg-bright text-canvas hover:bg-white" aria-label={playing ? t.pause : t.play} onClick={() => setPlaying(!playing)}>
              {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" className="translate-x-px" />}
            </button>
            <button type="button" className={round} aria-label={t.next} disabled={index === story.length - 1} onClick={() => setIndex(index + 1)}><SkipForward size={20} /></button>
          </div>
          <button type="button" className="btn ltr !min-h-9 justify-self-end !px-3" aria-label={`${t.speed} ${speed}×`} onClick={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])}>{speed}×</button>
        </div>
      </div>
    </div>
  );
}
