import { ArrowDown, Menu, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { WhatsappMark } from '@/components/ui/brand';
import { CONTACT } from '@/data/site';
import type { Dict } from '@/lib/i18n';
import { href, LANG_NAMES, LANGS, type Lang } from '@/lib/lang';
import type { Entry } from './pages';
import { Palette } from './Palette';
import { Sidebar } from './Sidebar';
import { SoundButton } from './SoundButton';

interface Props { lang: Lang; path: string; t: Dict['common']; entries: Entry[] }

export default function Header({ lang, path, t, entries }: Props) {
  const [search, setSearch] = useState(false);
  const sidebar = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearch(true);
      }
    };
    addEventListener('keydown', keys);
    return () => removeEventListener('keydown', keys);
  }, []);

  const links = [
    { name: t.nav.build, url: href(lang, '/') + '#build', current: false },
    { name: t.nav.work, url: href(lang, '/projects/'), current: path === '/projects/' },
    { name: t.nav.cv, url: href(lang, '/cv/'), current: path === '/cv/' },
  ];
  const sidebarLinks = [...links, { name: t.nav.contact, url: href(lang, '/') + '#contact', current: false }];
  const languages = LANGS.map((code) => (
    <a key={code} href={href(code, path)} hrefLang={code} lang={code} aria-label={LANG_NAMES[code]} aria-current={code === lang ? 'true' : undefined}
      className="grid h-8 min-w-8 place-items-center rounded-[6px] px-1.5 text-[13px] text-label hover:text-ink aria-[current]:bg-active aria-[current]:text-bright">
      {code === 'ar' ? 'ع' : code.toUpperCase()}
    </a>
  ));

  return (
    <header className="sticky top-0 z-30 border-b border-divider bg-chrome print:hidden">
      <div className="wrap flex h-14 items-center gap-2">
        <button type="button" onClick={() => sidebar.current?.showModal()} aria-haspopup="dialog" aria-controls="site-menu" aria-label={t.nav.menu} className="grid size-9 cursor-pointer place-items-center rounded-btn text-ink hover:bg-active md:hidden"><Menu size={19} /></button>
        <a href={href(lang, '/')} className="me-auto font-semibold text-bright">{t.name}</a>
        <nav className="hidden items-center md:flex" aria-label={t.nav.menu}>
          {links.map((l, i) => (
            <a key={l.url} href={l.url} aria-current={l.current ? 'page' : undefined}
              className="inline-flex items-center gap-1.5 rounded-btn px-3 py-1.5 text-sm text-muted transition-colors hover:text-bright aria-[current]:bg-active aria-[current]:text-bright">
              {l.name}
              {i === 0 && <ArrowDown size={14} aria-hidden="true" />}
            </a>
          ))}
        </nav>
        <span className="mx-1 hidden h-5 w-px bg-line md:block" />
        <button type="button" onClick={() => setSearch(true)} aria-label={t.palette.open} title={`${t.palette.open} (Ctrl K)`} className="grid size-9 cursor-pointer place-items-center rounded-btn text-muted hover:bg-active hover:text-bright"><Search size={17} /></button>
        <SoundButton t={t} />
        <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label={t.nav.whatsapp} data-whatsapp className="btn btn-primary !min-h-9 !px-2.5 lg:!px-3.5"><WhatsappMark size={17} /><span className="hidden lg:inline">WhatsApp</span></a>
        <div className="hidden md:flex" role="group" aria-label={t.language}>{languages}</div>
      </div>
      <Sidebar ref={sidebar} t={t} links={sidebarLinks} languages={languages} />
      {search && <Palette t={t} entries={entries} onClose={() => setSearch(false)} />}
    </header>
  );
}
