import { Download, Mail, MapPin, Smartphone } from 'lucide-react';
import { LinkedinMark, WhatsappMark } from '@/components/ui/brand';
import { Portrait } from '@/components/ui/Portrait';
import { JOBS, jobPeriod } from '@/data/jobs';
import { CONTACT, CV_PDF } from '@/data/site';
import { SKILL_LEVELS } from '@/data/skills';
import { getDict, type Lang } from '@/lib/i18n';

const Dots = ({ level, label }: { level: number; label: string }) => (
  <span className="cv-dots" role="img" aria-label={`${level} ${label}`}>
    {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= level ? 'on' : ''} />)}
  </span>
);

/** The same sections, in the same order, as the CV Faycal wrote. */
export function Cv({ lang }: { lang: Lang }) {
  const { common, cv: t } = getDict(lang);
  return (
    <div className="wrap !max-w-[960px] pt-10 md:pt-16" data-say="cv">
      <div className="no-print mb-5 flex justify-end">
        <a className="btn btn-primary" href={CV_PDF[lang]} download><Download size={16} />{t.download}</a>
      </div>
      <article className="cv">
        <header className="cv-head">
          <Portrait alt={common.name} className="cv-photo" />
          <div><h1><span>{t.firstName}</span> <span className="cv-last">{t.lastName}</span></h1><p className="cv-role">{t.role}</p></div>
        </header>
        <ul className="cv-contact">
          <li><Mail aria-hidden="true" /><a className="ltr" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          <li><Smartphone aria-hidden="true" /><a href={CONTACT.whatsapp} aria-label="WhatsApp"><WhatsappMark size={14} /></a><a className="ltr" href={CONTACT.tel}>{CONTACT.phone}</a></li>
          <li><MapPin aria-hidden="true" />{t.location}</li>
          <li><LinkedinMark size={14} /><a className="ltr" href={CONTACT.linkedin}>linkedin.com/in/faycal-rafa-89a366249</a></li>
        </ul>

        <section><h2>{t.summaryTitle}</h2><p data-read>{t.summary}</p></section>

        <section>
          <h2>{t.skillsTitle}</h2>
          <ul className="cv-skills">{t.skills.map((s, i) => <li key={s}><span>{s}</span><Dots level={SKILL_LEVELS[i]} label={t.outOf} /></li>)}</ul>
          <p className="cv-languages"><b>{t.languagesLabel}</b> {t.languages.map((l, i) => <span key={l.name}>{i > 0 && ' · '}<strong>{l.name}</strong> ({l.level})</span>)}</p>
        </section>

        <section>
          <h2>{t.experienceTitle}</h2>
          {JOBS.map((job) => {
            const copy = t.jobs[job.id];
            return (
              <article className="cv-job" key={job.id}>
                <h3>{copy.role} — <span>{copy.company}{lang === 'ar' ? '، ' : ', '}{copy.place}</span></h3>
                <time>{jobPeriod(job, lang, common.present)}</time>
                <ul>{copy.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            );
          })}
        </section>
      </article>
    </div>
  );
}
