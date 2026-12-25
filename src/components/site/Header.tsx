import { Ghost as GhostIcon, Menu, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ghostIsOn, onGhostChange, setGhost } from '@/components/ghost/presence';
import type { Dict } from '@/lib/i18n';
import { href, LANG_NAMES, LANGS, type Lang } from '@/lib/lang';
import type { Entry } from './pages';
import { Palette } from './Palette';

interface Props { lang: Lang; path: string; t: Dict['common']; entries: Entry[] }

export default function Header({ lang, path, t, entries }: Props) {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [ghost, setGhostOn] = useState(true);

  useEffect(() => {
    setGhostOn(ghostIsOn());
    const keys = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === 'Escape') setMenu(false);
    };
    addEventListener('keydown', keys);
    const off = onGhostChange(setGhostOn);
    return () => {
      removeEventListener('keydown', keys);
      off();
    };
  }, []);

  const links = [
    { name: 'GhostDesk', url: '/projects/ghostdesk/' },
    { name: 'BookReader', url: '/projects/bookreader/' },
    { name: t.nav.work, url: '/projects/' },
    { name: t.nav.cv, url: '/cv/' },
  ];
  const languages = LANGS.map((code) => (
    <a key={code} href={href(code, path)} hrefLang={code} lang={code} aria-label={LANG_NAMES[code]} aria-current={code === lang ? 'true' : undefined}
      className="grid h-8 min-w-8 place-items-center rounded-[6px] px-1.5 text-[13px] text-label hover:text-ink aria-[current]:bg-active aria-[current]:text-bright">
      {code === 'ar' ? 'ع' : code.toUpperCase()}
    </a>
  ));
  const ghostLabel = ghost ? t.ghostHide : t.ghostShow;

  return (
    <header className="sticky top-0 z-30 border-b border-divider bg-chrome print:hidden">
      <div className="wrap flex h-14 items-center gap-2">
        <a href={href(lang, '/')} className="me-auto font-semibold text-bright">{t.name}</a>
        <nav className="hidden items-center md:flex" aria-label={t.nav.menu}>
          {links.map((l) => (
            <a key={l.url} href={href(lang, l.url)} aria-current={path === l.url ? 'page' : undefined}
              className="rounded-btn px-3 py-1.5 text-sm text-muted transition-colors hover:text-bright aria-[current]:bg-active aria-[current]:text-bright">{l.name}</a>
          ))}
        </nav>
        <span className="mx-1 hidden h-5 w-px bg-line md:block" />
        <button type="button" onClick={() => setSearch(true)} aria-label={t.palette.open} title={`${t.palette.open} (Ctrl K)`} className="grid size-9 cursor-pointer place-items-center rounded-btn text-muted hover:bg-active hover:text-bright"><Search size={17} /></button>
        <button type="button" onClick={() => setGhost(!ghost)} aria-label={ghostLabel} title={ghostLabel} className={`grid size-9 cursor-pointer place-items-center rounded-btn hover:bg-active hover:text-bright ${ghost ? 'text-ink' : 'text-label opacity-60'}`}><GhostIcon size={17} /></button>
        <div className="hidden md:flex" role="group" aria-label={t.language}>{languages}</div>
        <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="site-menu" aria-label={menu ? t.nav.close : t.nav.menu} className="grid size-9 cursor-pointer place-items-center rounded-btn text-ink hover:bg-active md:hidden">{menu ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
      {menu && (
        <div id="site-menu" className="wrap border-t border-divider pb-4 pt-2 md:hidden">
          {links.map((l) => <a key={l.url} href={href(lang, l.url)} className="block border-b border-divider py-3 text-[15px] text-ink">{l.name}</a>)}
          <div className="mt-3 flex gap-1" role="group" aria-label={t.language}>{languages}</div>
        </div>
      )}
      {search && <Palette t={t} entries={entries} onClose={() => setSearch(false)} />}
    </header>
  );
}
