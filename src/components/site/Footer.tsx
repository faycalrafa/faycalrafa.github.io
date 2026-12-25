import { CONTACT } from '@/data/site';
import type { Dict } from '@/lib/i18n';

const REPO = `${CONTACT.github}/faycalrafa.github.io`;

export function Footer({ t }: { t: Dict['common'] }) {
  const links = [
    ['GitHub', CONTACT.github],
    ['LinkedIn', CONTACT.linkedin],
    [t.footer.source, REPO],
  ];
  return (
    <footer className="mt-28 border-t border-divider bg-chrome print:hidden">
      <div className="wrap flex flex-col gap-4 py-8 pb-28 text-sm text-muted md:flex-row md:items-center md:justify-between md:pb-8">
        <p>{t.footer.made}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map(([name, url]) => <a key={url} href={url} className="hover:text-bright">{name}</a>)}
        </div>
      </div>
    </footer>
  );
}
