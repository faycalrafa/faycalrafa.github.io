import { Search } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Dict } from '@/lib/i18n';
import type { Entry } from './pages';

interface Props { t: Dict['common']; entries: Entry[]; onClose: () => void }

export function Palette({ t, entries, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const found = useMemo(() => entries.filter((e) => e.name.toLowerCase().includes(query.trim().toLowerCase())), [entries, query]);

  useEffect(() => { dialog.current?.showModal(); }, []);
  useEffect(() => { dialog.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }); }, [active]);

  const keys = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step && found.length) {
      e.preventDefault();
      setActive((active + step + found.length) % found.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      dialog.current?.querySelector<HTMLAnchorElement>('[aria-selected="true"]')?.click();
    }
  };

  return (
    <dialog ref={dialog} onClose={onClose} onClick={(e) => e.target === dialog.current && dialog.current.close()} aria-label={t.palette.open}
      className="mx-auto mt-[12vh] w-[min(560px,calc(100vw-32px))] rounded-[18px] border border-line-strong bg-elevated p-0 text-ink backdrop:bg-black/60">
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search size={17} className="shrink-0 text-label" />
        <input autoFocus value={query} onKeyDown={keys} onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          placeholder={t.palette.placeholder} aria-label={t.palette.placeholder} role="combobox" aria-expanded="true" aria-controls="palette-list"
          aria-activedescendant={found.length ? `palette-${active}` : undefined}
          className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-label" />
      </div>
      <div id="palette-list" role="listbox" className="max-h-[46vh] overflow-y-auto p-2">
        {found.length === 0 && <p className="px-3 py-6 text-center text-sm text-muted">{t.palette.empty}</p>}
        {found.map((e, i) => (
          <div key={e.url}>
            {(i === 0 || found[i - 1].group !== e.group) && <div className="px-3 pb-1 pt-3 text-xs text-label">{t.palette[e.group]}</div>}
            <a id={`palette-${i}`} role="option" aria-selected={i === active} tabIndex={-1} href={e.url} onMouseMove={() => setActive(i)} onClick={() => dialog.current?.close()}
              className="block rounded-btn px-3 py-2 text-sm aria-selected:bg-active aria-selected:text-bright">{e.name}</a>
          </div>
        ))}
      </div>
    </dialog>
  );
}
