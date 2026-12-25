import { useState } from 'react';
import type { Dict } from '@/lib/i18n';
import { ProjectRow } from './ProjectRow';

export interface Row { name: string; logo: string; line: string; years: string; url: string; kind: 'own' | 'work' }

export default function ProjectList({ rows, t }: { rows: Row[]; t: Pick<Dict['projects'], 'filters' | 'filterLabel'> }) {
  const [filter, setFilter] = useState<'all' | Row['kind']>('all');
  const shown = rows.filter((r) => filter === 'all' || r.kind === filter);
  return (
    <>
      <div className="segment" role="group" aria-label={t.filterLabel}>
        {(['all', 'own', 'work'] as const).map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{t.filters[f]}</button>
        ))}
      </div>
      <div className="card mt-5 divide-y divide-line overflow-hidden">{shown.map((r) => <ProjectRow key={r.url} {...r} />)}</div>
    </>
  );
}
