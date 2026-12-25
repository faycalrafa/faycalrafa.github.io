import { Mail, X } from 'lucide-react';
import type { ReactNode, RefObject } from 'react';
import { WhatsappMark } from '@/components/ui/brand';
import { CONTACT } from '@/data/site';
import type { Dict } from '@/lib/i18n';

export interface NavLink { name: string; url: string; current: boolean }
interface Props { ref: RefObject<HTMLDialogElement | null>; t: Dict['common']; links: NavLink[]; languages: ReactNode }

/** Slides in from the side the burger is on. The dialog element keeps focus inside and closes on Escape. */
export function Sidebar({ ref, t, links, languages }: Props) {
  const close = () => ref.current?.close();
  return (
    <dialog ref={ref} id="site-menu" className="sidebar" aria-label={t.nav.menu} onClick={(e) => e.target === ref.current && close()}>
      <div className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-bright">{t.name}</span>
          <button type="button" onClick={close} aria-label={t.nav.close} className="grid size-10 cursor-pointer place-items-center rounded-btn hover:bg-active"><X size={20} /></button>
        </div>
        <nav className="mt-6 flex flex-col gap-1" aria-label={t.nav.menu}>
          {links.map((l) => <a key={l.url} href={l.url} onClick={close} aria-current={l.current ? 'page' : undefined} className="rounded-btn px-3 py-3 text-lg text-ink hover:bg-active aria-[current]:bg-active aria-[current]:text-bright">{l.name}</a>)}
        </nav>
        <div className="mt-auto flex flex-col gap-3">
          <a className="btn btn-primary" href={CONTACT.whatsapp} target="_blank" rel="noreferrer"><WhatsappMark />{t.nav.whatsapp}</a>
          <a className="btn" href={`mailto:${CONTACT.email}`}><Mail size={16} /><span className="ltr">{CONTACT.email}</span></a>
          <div className="mt-2 flex gap-1" role="group" aria-label={t.language}>{languages}</div>
        </div>
      </div>
    </dialog>
  );
}
