import { useState } from 'react';
import type { Dict } from '@/lib/i18n';

/** A tiny desktop, drawn with boxes. `fresh` is the empty one of a new session. */
function MiniDesktop({ fresh = false }: { fresh?: boolean }) {
  return (
    <div className="absolute inset-0 bg-[#26313f]" dir="ltr">
      {!fresh && (
        <>
          <div className="absolute left-[7%] top-[13%] h-[58%] w-[52%] rounded-[5px] border border-white/10 bg-[#1b1f27] p-[4%]">
            {[70, 45, 82, 60, 38].map((w, i) => <div key={w} className="mb-[7%] h-[3px] rounded-full" style={{ width: `${w}%`, background: i % 2 ? '#8fb2f2' : '#6b7280' }} />)}
          </div>
          <div className="absolute right-[7%] top-[32%] grid h-[44%] w-[37%] grid-cols-3 content-start gap-[8%] rounded-[5px] border border-white/10 bg-[#20242d] p-[4%]">
            {[1, 2, 3, 4, 5].map((n) => <div key={n} className="aspect-[4/3] rounded-[2px] bg-[#5b8dd9]" />)}
          </div>
        </>
      )}
      {fresh && <img src="/img/ghostdesk/icon.svg" alt="" className="absolute left-1/2 top-[42%] w-[13%] -translate-x-1/2 -translate-y-1/2 opacity-80" />}
      <div className="absolute inset-x-0 bottom-0 flex h-[9%] items-center gap-1 bg-[#14171d] px-[3%]">
        {['#5b8dd9', '#7c6bc4', '#4c9f78'].map((c) => <span key={c} className="size-[7px] rounded-[2px]" style={{ background: c }} />)}
      </div>
    </div>
  );
}

export default function Modes({ t }: { t: Dict['ghostdesk']['modes'] }) {
  const [mode, setMode] = useState(0);
  const dark = mode === 1;
  return (
    <div className="card grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="flex flex-col divide-y divide-line border-b border-line lg:border-b-0 lg:border-e" role="group" aria-label={t.title}>
        {t.options.map((o, i) => (
          <button key={o.name} type="button" aria-pressed={mode === i} onClick={() => setMode(i)}
            className="flex-1 cursor-pointer px-6 py-5 text-start transition-colors first:rounded-ss-card hover:bg-elevated aria-pressed:bg-active lg:last:rounded-es-card">
            <span className="block font-semibold text-bright">{o.name}</span>
            <span className={`mt-1 block text-[15px] ${mode === i ? 'text-ink' : 'text-muted'}`}>{o.body}</span>
          </button>
        ))}
      </div>
      <div className="flex items-end justify-center gap-[6%] px-6 py-12 md:px-10" aria-hidden="true">
        <figure className="w-[62%]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-line-strong bg-black">
            <MiniDesktop />
            <div className={`absolute inset-0 grid place-items-center bg-[#060607] transition-opacity duration-500 ${dark ? 'opacity-100' : 'opacity-0'}`}><span className="text-xs text-label">{t.off}</span></div>
          </div>
          <div className="mx-auto h-5 w-[14%] bg-active" /><div className="mx-auto h-1.5 w-[34%] rounded-full bg-active" />
          <figcaption className="mt-4 text-center text-sm text-muted">{t.desk}</figcaption>
        </figure>
        <figure className="w-[27%]">
          <div className="overflow-hidden rounded-[14px] border border-line-strong bg-black p-1">
            <div className="relative aspect-[9/17] overflow-hidden rounded-[10px] bg-canvas">
              <div className="absolute inset-x-0 top-1/2 aspect-[16/10] -translate-y-1/2 overflow-hidden"><MiniDesktop fresh={mode === 2} /></div>
              <div className="absolute inset-x-[22%] top-[7%] h-[6px] rounded-full bg-active" />
            </div>
          </div>
          <figcaption className="mt-4 text-center text-sm text-muted">{t.viewer}</figcaption>
        </figure>
      </div>
    </div>
  );
}
