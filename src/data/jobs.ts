/** Newest first. `end: null` means the current job. */
export const JOBS = [
  { id: 'sabil-pm', logo: 'sabil', start: '2026-11', end: null },
  { id: 'autoqual', logo: 'autoqual', start: '2026-04', end: '2026-10' },
  { id: 'sabil', logo: 'sabil', start: '2025-04', end: '2026-02' },
  { id: 'finnetude', logo: 'finnetude', start: '2024-08', end: '2025-04' },
  { id: 'consultant', logo: 'instaclean', start: '2024-01', end: '2024-07' },
  { id: 'piassa', logo: 'piassa', start: '2022-10', end: '2023-12' },
  { id: 'bfln', logo: 'bfln', start: '2019-07', end: '2022-09' },
] as const;
export type JobId = (typeof JOBS)[number]['id'];

const LOCALE = { en: 'en-US', fr: 'fr-FR', ar: 'ar-DZ-u-nu-latn' } as const;

export function jobPeriod(job: (typeof JOBS)[number], lang: keyof typeof LOCALE, present: string) {
  const format = new Intl.DateTimeFormat(LOCALE[lang], { month: 'short', year: 'numeric', timeZone: 'UTC' });
  const show = (ym: string) => format.format(new Date(`${ym}-01T00:00:00Z`));
  return `${show(job.start)} – ${job.end ? show(job.end) : present}`;
}
