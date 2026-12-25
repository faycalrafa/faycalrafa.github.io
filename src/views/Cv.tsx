import { Download } from 'lucide-react';
import { JOBS, jobPeriod } from '@/data/jobs';
import { CONTACT, CV_PDF } from '@/data/site';
import { getDict, type Lang } from '@/lib/i18n';

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, '');

export function Cv({ lang }: { lang: Lang }) {
  const { common, cv: t } = getDict(lang);
  return (
    <div className="wrap !max-w-[940px] pt-10 md:pt-16" data-say="cv">
      <div className="no-print mb-5 flex justify-end">
        <a className="btn btn-primary" href={CV_PDF[lang]} download><Download size={16} />{t.download}</a>
      </div>
      <article className="cv">
        <header className="cv-head">
          <img src="/img/faycal.webp" alt={common.name} width="360" height="360" />
          <div><h1 className="text-[32px] md:text-[42px]">{common.name}</h1><p className="mt-1 text-muted">{t.role}</p></div>
        </header>
        <div className="cv-contact">
          <a className="ltr" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a className="ltr" href={CONTACT.tel}>{CONTACT.phone}</a>
          <span>{t.location}</span>
          <a className="ltr" href="https://faycalrafa.github.io">faycalrafa.github.io</a>
          <a className="ltr" href={CONTACT.github}>{bare(CONTACT.github)}</a>
          <a className="ltr" href={CONTACT.linkedin}>{bare(CONTACT.linkedin)}</a>
        </div>

        <h2>{t.summaryTitle}</h2>
        <p className="text-muted" data-read>{t.summary}</p>

        <h2>{t.experienceTitle}</h2>
        {JOBS.map((job) => {
          const copy = t.jobs[job.id];
          return (
            <section className="cv-job" key={job.id}>
              <h3>{copy.role} <span>· {copy.company}{lang === 'ar' ? '، ' : ', '}{copy.place}</span></h3>
              <time>{jobPeriod(job, lang, common.present)}</time>
              <ul>{copy.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </section>
          );
        })}

        <h2>{t.skillsTitle}</h2>
        <ul className="cv-skills">{t.skills.map((s) => <li key={s}>{s}</li>)}</ul>

        <div className="cv-pair">
          <section><h2>{t.projectsTitle}</h2>{t.ownProjects.map((p) => <p key={p.name} className="mb-1 text-muted"><strong className="font-semibold text-bright">{p.name}</strong> {p.body}</p>)}</section>
          <section><h2>{t.languagesTitle}</h2>{t.languages.map((l) => <p key={l.name} className="text-muted"><strong className="font-semibold text-bright">{l.name}</strong> {l.level}</p>)}</section>
        </div>
      </article>
    </div>
  );
}
