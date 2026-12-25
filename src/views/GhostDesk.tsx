import type { ReactNode } from 'react';
import { GithubMark } from '@/components/ui/brand';
import { Limits } from '@/components/ui/Limits';
import { Phone, Section } from '@/components/ui/Section';
import { GHOSTDESK } from '@/data/releases';
import { getDict, type Lang } from '@/lib/i18n';

const IMG = { connect: '/img/ghostdesk/phone-connect.webp', control: '/img/ghostdesk/phone-control-center.webp' } as Record<string, string>;

interface Props { lang: Lang; install?: ReactNode; modes?: ReactNode; downloads?: ReactNode; children?: ReactNode }

export function GhostDesk({ lang, install, modes, downloads }: Props) {
  const { common, ghostdesk: t } = getDict(lang);
  return (
    <>
      <section className="wrap pt-14 md:pt-24" data-say="ghostdesk">
        <p className="flex items-center gap-3 text-lg font-semibold text-bright"><img src="/img/ghostdesk/icon.svg" alt="" width="36" height="36" />GhostDesk</p>
        <h1 className="mt-7 max-w-[14ch] text-[40px] leading-[1.05] tracking-[-0.035em] sm:text-[60px] lg:text-[76px]">{t.title}</h1>
        <p className="mt-6 max-w-[58ch] text-base text-muted md:text-lg" data-read>{t.lead}</p>
        <div className="mt-9 max-w-[820px]">{install}</div>
        <div className="mt-4 flex flex-wrap gap-3"><a href="#downloads" className="btn">{t.install.more}</a><a href={GHOSTDESK.repo} className="btn"><GithubMark />{common.source}</a></div>
        <figure className="mt-14 md:mt-20">
          <img src="/img/ghostdesk/desktop-viewer.webp" alt={t.shotDesktop} width="1280" height="800" className="h-auto w-full rounded-card border border-line-strong" data-wet />
          <figcaption className="mt-3 text-sm text-label">{t.shotNote}</figcaption>
        </figure>
      </section>

      <Section title={t.modes.title} lead={t.modes.lead} say="modes">{modes}</Section>

      <Section title={t.host.title} lead={t.host.lead}>
        <div className="grid gap-5 md:grid-cols-2">
          {[{ ...t.host.panel, img: 'panel', w: 920, h: 1360 }, { ...t.host.terminal, img: 'terminal', w: 880, h: 540 }].map((item) => (
            <article key={item.img} className="card p-6 md:p-8">
              <h3 className="text-xl">{item.name}</h3>
              <p className="mt-2 text-muted">{item.body}</p>
              <img src={`/img/ghostdesk/${item.img}.webp`} alt={item.name} width={item.w} height={item.h} loading="lazy" className="mx-auto mt-8 h-auto w-full max-w-[400px] rounded-card border border-line" />
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-label">{t.host.note}</p>
      </Section>

      <Section title={t.phone.title} lead={t.phone.lead} say="phone">
        <div className="grid gap-5 md:grid-cols-2">
          {t.phone.items.map((item) => (
            <article key={item.img} className="card flex flex-col overflow-hidden px-6 pt-7 md:px-8">
              <h3 className="text-xl">{item.name}</h3>
              <p className="mt-2 text-muted">{item.body}</p>
              <div className="mt-8 h-[400px] overflow-hidden md:h-[460px]"><Phone src={IMG[item.img]} alt={item.name} w={780} h={1688} className="mx-auto w-[250px] md:w-[290px]" /></div>
            </article>
          ))}
          <article className="card overflow-hidden md:col-span-2">
            <div className="p-6 md:p-8"><h3 className="text-xl">{t.phone.gamepadName}</h3><p className="mt-2 max-w-[66ch] text-muted">{t.phone.gamepadBody}</p></div>
            <img src="/img/ghostdesk/phone-gamepad.webp" alt={t.phone.gamepadName} width="1688" height="780" loading="lazy" className="h-auto w-full border-t border-line" />
          </article>
        </div>
      </Section>

      <Section title={t.daily.title}>
        <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {t.daily.items.map((i) => <div key={i.name}><dt className="font-semibold text-bright">{i.name}</dt><dd className="mt-1.5 text-muted">{i.body}</dd></div>)}
        </dl>
      </Section>

      <Limits t={t.limits} />
      <Section id="downloads" title={t.downloads.title} say="downloads">{downloads}</Section>
      <Section title={t.built.title}><p className="-mt-5 max-w-[66ch] text-base text-muted md:text-[17px]" data-read>{t.built.body}</p></Section>
    </>
  );
}
