import { Download } from 'lucide-react';
import { GHOSTDESK } from '@/data/releases';
import type { Dict } from '@/lib/i18n';
import { useRelease } from '@/lib/release';

const ORDER = ['linux', 'headless', 'windows', 'android'] as const;

export default function Downloads({ t }: { t: Dict['ghostdesk']['downloads'] }) {
  const latest = useRelease(GHOSTDESK.api);
  return (
    <>
      <div className="card divide-y divide-line overflow-hidden">
        {ORDER.map((id) => {
          const asset = GHOSTDESK.assets[id];
          return (
            <a key={id} href={latest?.assets.find((a) => asset.match.test(a.name))?.url ?? asset.url} className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-active">
              <span className="flex-1 sm:flex sm:items-baseline sm:gap-5"><span className="block font-semibold text-bright sm:w-40">{t.items[id].name}</span><span className="text-muted">{t.items[id].body}</span></span>
              <Download size={18} className="shrink-0 text-label group-hover:text-bright" />
            </a>
          );
        })}
      </div>
      <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
        <span>{t.version} <span className="chip">{latest?.version ?? GHOSTDESK.version}</span></span>
        <a className="link" href={GHOSTDESK.releases}>{t.rest}</a>
      </p>
    </>
  );
}
