import { BookOpen, Download, FileArchive, Folder, Globe } from 'lucide-react';
import type { ReactNode } from 'react';
import { GithubMark } from '@/components/ui/brand';
import { Limits } from '@/components/ui/Limits';
import { Phone, Section } from '@/components/ui/Section';
import { BOOKREADER } from '@/data/releases';
import { getDict, type Lang } from '@/lib/i18n';

const ICONS = [BookOpen, FileArchive, Folder, Globe];
const shot = (name: string) => `/img/bookreader/${name}.webp`;

export function BookReader({ lang, demo, version }: { lang: Lang; demo?: ReactNode; version?: ReactNode; children?: ReactNode }) {
  const { common, bookreader: t } = getDict(lang);
  const reader = lang === 'ar' ? 'ar-reader' : 'en-reader';
  const buttons = (
    <div className="flex flex-wrap gap-3">
      <a href={BOOKREADER.apk} className="btn btn-primary"><Download size={16} />{t.download}</a>
      <a href={BOOKREADER.repo} className="btn"><GithubMark />{common.source}</a>
    </div>
  );
  return (
    <>
      <section className="wrap grid items-center gap-14 pt-14 md:grid-cols-[minmax(0,1fr)_300px] md:pt-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20" data-say="bookreader">
        <div>
          <p className="flex items-center gap-3 text-lg font-semibold text-bright"><img src="/img/bookreader/icon.webp" alt="" width="36" height="36" className="rounded-[9px]" />BookReader</p>
          <h1 className="mt-7 max-w-[12ch] text-[40px] leading-[1.05] tracking-[-0.035em] sm:text-[56px] lg:text-[72px]">{t.title}</h1>
          <p className="mt-6 max-w-[52ch] text-base text-muted md:text-lg" data-read>{t.lead}</p>
          <div className="mt-9">{buttons}</div>
          <p className="mt-5 flex flex-wrap items-center gap-3 text-sm text-label">{version}{t.requires}</p>
        </div>
        <Phone src={shot(reader)} alt={t.shotReader} eager className="mx-auto w-[270px] md:w-full" />
      </section>

      <Section title={t.demo.title} lead={t.demo.lead} say="demo">{demo}</Section>

      <Section title={t.opens.title} say="opens">
        <dl className="grid gap-x-14 gap-y-9 sm:grid-cols-2">
          {t.opens.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <div key={item.name} className="flex gap-4">
                <Icon size={21} className="mt-0.5 shrink-0 text-label" aria-hidden="true" />
                <div><dt className="font-semibold text-bright">{item.name}</dt><dd className="mt-1 max-w-[46ch] text-muted">{item.body}</dd></div>
              </div>
            );
          })}
        </dl>
      </Section>

      <Section title={t.listen.title}>
        <div className="grid gap-5 md:grid-cols-3">
          {t.listen.items.map((item) => (
            <article key={item.img} className="card flex flex-col overflow-hidden px-6 pt-7">
              <h3 className="text-lg">{item.name}</h3>
              <p className="mt-2 text-[15px] text-muted">{item.body}</p>
              <div className="mt-auto pt-8"><div className="h-[380px] overflow-hidden"><Phone src={shot(item.img)} alt={item.name} className="mx-auto w-[230px]" /></div></div>
            </article>
          ))}
        </div>
      </Section>

      <Section title={t.arabic.title} lead={t.arabic.body} say="arabic">
        <div className="no-scrollbar -mx-5 flex gap-5 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:px-0">
          {['ar-library', lang === 'ar' ? 'en-reader' : 'ar-reader', 'ar-settings'].map((s) => <Phone key={s} src={shot(s)} alt={`BookReader, ${common.screenshotOf}`} className="w-[230px] shrink-0 md:w-full" />)}
        </div>
      </Section>

      <Limits t={t.limits} />
      <Section title={t.built.title}>
        <p className="-mt-5 max-w-[66ch] text-base text-muted md:text-[17px]" data-read>{t.built.body}</p>
        <div className="mt-8">{buttons}</div>
      </Section>
    </>
  );
}
