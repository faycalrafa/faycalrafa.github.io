import { ArrowLeft, Download, ExternalLink } from 'lucide-react';
import { GithubMark } from '@/components/ui/brand';
import { Phone } from '@/components/ui/Section';
import type { Project as Item } from '@/data/projects';
import { getDict, href, type Lang } from '@/lib/i18n';

export function Project({ lang, item }: { lang: Lang; item: Item }) {
  const { common, projects, home } = getDict(lang);
  const copy = projects.items[item.id];
  const alt = (n: number) => `${item.name}, ${common.screenshotOf} ${n}`;
  const tall = item.shots.filter((s) => s.h > s.w);
  const wide = item.shots.filter((s) => s.h <= s.w);
  return (
    <article className="wrap pt-12 md:pt-20" data-say="work">
      <a href={href(lang, '/projects/')} className="inline-flex items-center gap-2 text-sm text-muted hover:text-bright"><ArrowLeft size={15} className="flip" />{common.allProjects}</a>
      <div className="mt-8 flex items-center gap-4">
        <img src={`/img/logos/${item.logo}.webp`} alt="" width="52" height="52" className="size-13 rounded-[12px] bg-chrome object-contain" />
        <div><h1 className="text-3xl md:text-[40px]">{item.name}</h1><p className="ltr mt-1 text-sm text-label">{item.years}</p></div>
      </div>
      <p className="mt-7 max-w-[34ch] text-xl leading-snug text-bright md:text-2xl">{copy.line}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3 empty:hidden">
        {item.download && <a className="btn btn-primary" href={item.download}><Download size={16} />{home.own.download}</a>}
        {item.site && <a className="btn btn-primary" href={item.site}><ExternalLink size={16} />{common.website}</a>}
        {item.repo && <a className="btn" href={item.repo}><GithubMark />{common.source}</a>}
      </div>

      <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
        <div className="space-y-4 text-base text-muted">{copy.body.map((p) => <p key={p} data-read>{p}</p>)}
          {item.kind === 'work' && <p className="text-sm text-label">{projects.privateCode}</p>}
        </div>
        <div>
          <h2 className="text-lg">{item.kind === 'own' ? projects.features : projects.what}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">{copy.did.map((d) => <li key={d} className="py-3 text-ink">{d}</li>)}</ul>
          <h2 className="mt-8 text-lg">{projects.builtWith}</h2>
          <p className="mt-3 flex flex-wrap gap-2">{item.stack.map((s) => <span key={s} className="chip">{s}</span>)}</p>
        </div>
      </div>

      {wide.length > 0 && (
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {wide.map((s, i) => <img key={s.src} src={s.src} alt={alt(i + 1)} width={s.w} height={s.h} loading="lazy" data-wet className={`h-auto w-full rounded-card border border-line ${i === 0 && wide.length % 2 ? 'md:col-span-2' : ''}`} />)}
        </div>
      )}
      {tall.length > 0 && (
        <div className="no-scrollbar mt-16 flex snap-x gap-5 overflow-x-auto pb-2" tabIndex={0} role="group" aria-label={common.screenshotOf}>
          {tall.map((s, i) => <Phone key={s.src} src={s.src} alt={alt(i + 1)} w={s.w} h={s.h} className="w-[220px] shrink-0 snap-start md:w-[240px]" />)}
        </div>
      )}
    </article>
  );
}
