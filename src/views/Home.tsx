import { ArrowRight, Download } from 'lucide-react';
import type { ReactNode } from 'react';
import { ProjectRow } from '@/components/site/ProjectRow';
import { Portrait } from '@/components/ui/Portrait';
import { Phone, Section } from '@/components/ui/Section';
import { JOBS, jobPeriod } from '@/data/jobs';
import { projectList } from '@/data/projects';
import { BOOKREADER } from '@/data/releases';
import { CONTACT } from '@/data/site';
import { getDict, href, type Lang } from '@/lib/i18n';

/** `contact` is passed in because it is an interactive island and the rest of the page is not. */
export function Home({ lang, contact }: { lang: Lang; contact?: ReactNode; children?: ReactNode }) {
  const dict = getDict(lang);
  const t = dict.home;
  const gd = href(lang, '/projects/ghostdesk/');
  const br = href(lang, '/projects/bookreader/');
  return (
    <>
      <section className="wrap flex min-h-[calc(100svh-56px)] flex-col justify-center py-20" data-say="hero">
        <div className="flex items-center gap-4 md:gap-5">
          <Portrait alt={dict.common.name} className="size-[72px] md:size-24" />
          <div>
            <p className="text-lg font-semibold leading-tight text-bright md:text-xl">{dict.common.name}</p>
            <p className="mt-1 flex items-center gap-2.5 text-sm text-muted md:text-[15px]"><span className="size-2 shrink-0 rounded-full bg-ok" aria-hidden="true" />{t.status}</p>
          </div>
        </div>
        <h1 className="mt-5 max-w-[17ch] text-[40px] leading-[1.06] tracking-[-0.035em] sm:text-[56px] lg:text-[72px]">{t.title}</h1>
        <p className="mt-6 max-w-[58ch] text-base text-muted md:text-lg" data-read>{t.lead}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#contact" className="btn btn-primary">{t.ctaTalk}</a>
          <a href={href(lang, '/cv/')} className="btn">{t.ctaCv}</a>
        </div>
      </section>

      <Section id="build" title={t.own.title} lead={t.own.lead} className="!pt-8">
        <article className="card overflow-hidden" data-say="ghostdesk">
          <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
            <div className="flex flex-col p-6 md:p-10">
              <img src="/img/ghostdesk/icon.svg" alt="" width="44" height="44" />
              <h3 className="mt-5 text-2xl"><a href={gd}>GhostDesk</a></h3>
              <p className="mt-3 text-muted" data-read>{t.own.ghostdesk}</p>
              <div className="mt-7 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
                <a href={gd} className="btn btn-primary">{t.own.see} GhostDesk<ArrowRight size={16} className="flip" /></a>
                <a href={`${gd}#downloads`} className="btn"><Download size={16} />{t.own.download}</a>
              </div>
            </div>
            <a href={gd} tabIndex={-1} aria-hidden="true" className="block min-h-[220px] overflow-hidden border-t border-line lg:border-s lg:border-t-0">
              <img src="/img/ghostdesk/desktop-viewer.webp" alt="" width="1280" height="800" className="h-full w-full object-cover object-top" />
            </a>
          </div>
        </article>

        <article className="card mt-5 overflow-hidden" data-say="bookreader">
          <div className="grid lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
            <a href={br} tabIndex={-1} aria-hidden="true" className="order-2 flex h-[300px] justify-center gap-4 overflow-hidden border-t border-line bg-canvas px-6 pt-10 md:h-[420px] md:gap-6 lg:order-1 lg:border-e lg:border-t-0">
              <Phone src="/img/bookreader/ar-library.webp" alt="" className="mt-14 h-max w-[31%] max-w-[210px]" />
              <Phone src="/img/bookreader/en-reader.webp" alt="" className="h-max w-[34%] max-w-[230px]" />
              <Phone src="/img/bookreader/en-studio.webp" alt="" className="mt-14 h-max w-[31%] max-w-[210px]" />
            </a>
            <div className="flex flex-col p-6 md:p-10 lg:order-2">
              <img src="/img/bookreader/icon.webp" alt="" width="44" height="44" className="rounded-[10px]" />
              <h3 className="mt-5 text-2xl"><a href={br}>BookReader</a></h3>
              <p className="mt-3 text-muted" data-read>{t.own.bookreader}</p>
              <div className="mt-7 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
                <a href={br} className="btn btn-primary">{t.own.see} BookReader<ArrowRight size={16} className="flip" /></a>
                <a href={BOOKREADER.apk} className="btn"><Download size={16} />{t.own.download}</a>
              </div>
            </div>
          </div>
        </article>
      </Section>

      <Section title={t.work.title} lead={t.work.lead} say="work">
        <div className="card divide-y divide-line overflow-hidden">
          {projectList.map((p) => <ProjectRow key={p.id} name={p.name} logo={`/img/logos/${p.logo}.webp`} line={dict.projects.items[p.id].line} years={p.years} url={href(lang, `/projects/${p.id}/`)} />)}
        </div>
      </Section>

      <Section title={t.experience.title} lead={t.experience.lead} say="experience">
        <ol>
          {JOBS.map((job) => {
            const copy = dict.cv.jobs[job.id];
            return (
              <li key={job.id} className="grid gap-x-8 gap-y-1 border-t border-line py-6 md:grid-cols-[190px_1fr]">
                <span className="text-sm text-label md:pt-0.5">{jobPeriod(job, lang, dict.common.present)}</span>
                <div>
                  <h3 className="flex flex-wrap items-center gap-x-2.5 text-[17px] leading-snug">
                    {copy.role}<span className="font-normal text-muted">{copy.company}</span>
                  </h3>
                  <p className="mt-2 max-w-[68ch] text-muted">{copy.points[0]}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <a href={href(lang, '/cv/')} className="btn mt-4">{t.experience.full}<ArrowRight size={16} className="flip" /></a>
      </Section>

      <Section title={t.skills.title} say="skills">
        <dl className="grid gap-x-14 gap-y-8 md:grid-cols-2">
          {t.skills.rows.map((r) => (
            <div key={r.name}>
              <dt className="font-semibold text-bright">{r.name}</dt>
              <dd className="mt-1.5 max-w-[52ch] text-muted">{r.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" title={t.contact.title} lead={t.contact.lead} say="contact">
        <div className="max-w-[720px]">
          {contact}
          <p className="mt-4 text-sm text-label">{t.contact.note}</p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <a className="link ltr" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a className="link ltr" href={CONTACT.tel}>{CONTACT.phone}</a>
          </p>
        </div>
      </Section>
    </>
  );
}
