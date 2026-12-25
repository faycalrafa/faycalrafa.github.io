import { CONTACT } from '@/data/site';
import { projectList } from '@/data/projects';
import { href, type Dict, type Lang } from '@/lib/i18n';

export interface Entry { group: 'pages' | 'projects' | 'reach'; name: string; url: string }

/** Everything the search box can open. */
export const entries = (lang: Lang, t: Dict['common']): Entry[] => [
  { group: 'pages', name: t.nav.home, url: href(lang, '/') },
  { group: 'pages', name: t.nav.work, url: href(lang, '/projects/') },
  { group: 'pages', name: t.nav.cv, url: href(lang, '/cv/') },
  { group: 'projects', name: 'GhostDesk', url: href(lang, '/projects/ghostdesk/') },
  { group: 'projects', name: 'BookReader', url: href(lang, '/projects/bookreader/') },
  ...projectList.map((p): Entry => ({ group: 'projects', name: p.name, url: href(lang, `/projects/${p.id}/`) })),
  { group: 'reach', name: 'WhatsApp', url: CONTACT.whatsapp },
  { group: 'reach', name: 'Email', url: `mailto:${CONTACT.email}` },
  { group: 'reach', name: 'GitHub', url: CONTACT.github },
  { group: 'reach', name: 'LinkedIn', url: CONTACT.linkedin },
];
