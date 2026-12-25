import { CONTACT } from '@/data/site';

export function Footer() {
  const links = [
    ['GitHub', CONTACT.github],
    ['LinkedIn', CONTACT.linkedin],
  ];
  return (
    <footer className="mt-28 border-t border-divider bg-chrome print:hidden">
      <div className="wrap flex justify-center gap-6 py-8 pb-24 text-sm text-muted md:pb-8">
        {links.map(([name, url]) => <a key={url} href={url} className="hover:text-bright">{name}</a>)}
      </div>
    </footer>
  );
}
